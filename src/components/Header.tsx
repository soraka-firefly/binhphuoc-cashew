import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/cashewData';
import type { Language, PageId, RfqPreset } from '../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  lang: Language;
  activePage: PageId;
  onNavigate: (page: PageId, preset?: RfqPreset) => void;
  onToggleLang: (nextLang: Language) => void;
}

export function Header({ lang, activePage, onNavigate, onToggleLang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId, preset?: RfqPreset) => {
    setMobileMenuOpen(false);
    onNavigate(page, preset);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-gutter-md flex items-center justify-between gap-8">
        {/* Zone 1: Custom BinhPhuoc Cashew emblem & wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group inline-flex items-center text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
        >
          <BrandLogo variant="light" />
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Main navigation'} className="hidden md:flex items-center gap-6 lg:gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm ${
                  isActive
                    ? 'text-primary border-b border-primary pb-1'
                    : 'text-on-surface-variant hover:text-primary pb-1 border-b border-transparent'
                }`}
              >
                {item.label[lang]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Desktop language toggle + Primary CTA; Mobile language toggle + menu trigger */}
        <div className="flex items-center gap-gutter-sm md:gap-gutter-md shrink-0">
          <div
            className="hidden md:inline-flex items-center border border-outline-variant rounded-sm overflow-hidden"
            role="group"
            aria-label={lang === 'vi' ? 'Chọn ngôn ngữ' : 'Language switcher'}
          >
            <button
              type="button"
              onClick={() => onToggleLang('vi')}
              aria-pressed={lang === 'vi'}
              className={`px-2.5 py-1.5 font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                lang === 'vi'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-primary bg-transparent'
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1.5 font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-primary bg-transparent'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden md:inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 bg-primary text-on-primary rounded-sm border border-primary hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="font-label text-label-lg">
              {lang === 'vi' ? 'Yêu cầu báo giá B2B' : 'Request B2B Quote'}
            </span>
          </button>

          {/* Mobile Controls */}
          <button
            type="button"
            onClick={() => onToggleLang(lang === 'vi' ? 'en' : 'vi')}
            aria-label={lang === 'vi' ? 'Chuyển sang tiếng Anh' : 'Switch to Vietnamese'}
            className="md:hidden px-2.5 py-1.5 rounded-sm border border-outline-variant font-label text-label-md text-on-surface-variant hover:border-primary hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'vi' ? 'VI · EN' : 'EN · VI'}
          </button>

          <button
            type="button"
            aria-label={
              mobileMenuOpen
                ? lang === 'vi'
                  ? 'Đóng menu điều hướng'
                  : 'Close navigation menu'
                : lang === 'vi'
                  ? 'Mở menu điều hướng'
                  : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'vi' ? 'Điều hướng di động' : 'Mobile navigation'}
          className="md:hidden border-t border-outline-variant bg-surface-container-low px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-left font-label text-label-lg py-1 transition-colors cursor-pointer ${
                  isActive ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.mobileLabel[lang]}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="inline-flex items-center justify-center px-5 py-2.5 bg-primary text-on-primary rounded-sm border border-primary font-label text-label-lg cursor-pointer"
          >
            {lang === 'vi' ? 'Yêu cầu báo giá B2B' : 'Request B2B Quote'}
          </button>
        </nav>
      )}
    </header>
  );
}
