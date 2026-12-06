import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PAGE_TITLES } from './data/cashewData';
import { ContactRfqPage } from './pages/ContactRfqPage';
import { ExportCapacityPage } from './pages/ExportCapacityPage';
import { HomePage } from './pages/HomePage';
import { OriginProcessPage } from './pages/OriginProcessPage';
import { ProductsPage } from './pages/ProductsPage';
import type { Language, PageId, ProductTab, RfqPreset } from './types';

function parseHashState(): { page: PageId; lang: Language } {
  const hash = window.location.hash.replace(/^#/, '');
  const parts = hash.split('/').filter(Boolean);
  let lang: Language = 'vi';
  let pagePart = parts[0] || 'home';

  if (parts[0] === 'en' || parts[0] === 'vi') {
    lang = parts[0];
    pagePart = parts[1] || 'home';
  }

  const validPages: PageId[] = ['home', 'products', 'process', 'export', 'contact'];
  const page = validPages.includes(pagePart as PageId) ? (pagePart as PageId) : 'home';
  return { page, lang };
}

export default function App() {
  const initial = parseHashState();
  const [lang, setLang] = useState<Language>(initial.lang);
  const [activePage, setActivePage] = useState<PageId>(initial.page);
  const [productTab, setProductTab] = useState<ProductTab>('b2b');
  const [rfqPreset, setRfqPreset] = useState<RfqPreset | undefined>(undefined);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = PAGE_TITLES[activePage][lang];
    const targetHash = `#${lang}/${activePage}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [activePage, lang]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashState();
      setLang(next.lang);
      setActivePage(next.page);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageId, preset?: RfqPreset) => {
    if (page === 'contact') {
      setRfqPreset(preset);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductsTab = (tab: ProductTab) => {
    setProductTab(tab);
    setActivePage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header lang={lang} activePage={activePage} onNavigate={navigate} onToggleLang={setLang} />

      <main className="flex-1 flex flex-col">
        {activePage === 'home' && (
          <HomePage lang={lang} onNavigate={navigate} onOpenProductsTab={openProductsTab} />
        )}
        {activePage === 'products' && (
          <ProductsPage
            lang={lang}
            activeTab={productTab}
            onTabChange={setProductTab}
            onNavigate={navigate}
          />
        )}
        {activePage === 'process' && <OriginProcessPage lang={lang} />}
        {activePage === 'export' && <ExportCapacityPage lang={lang} />}
        {activePage === 'contact' && <ContactRfqPage lang={lang} preset={rfqPreset} />}
      </main>

      <Footer lang={lang} onNavigate={(page) => navigate(page)} />
    </div>
  );
}
