import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../data/cashewData';
import type { Language, PageId, ProductTab, RfqPreset } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId, preset?: RfqPreset) => void;
  onOpenProductsTab: (tab: ProductTab) => void;
}

export function HomePage({ lang, onNavigate, onOpenProductsTab }: HomePageProps) {
  const isVi = lang === 'vi';

  return (
    <div className="flex-1 flex flex-col">
      {/* Full-Width Background Editorial Hero */}
      <section className="relative w-full overflow-hidden min-h-[560px] lg:min-h-[660px] flex items-center bg-on-primary-container">
        {/* Layer 1: Full-Bleed Background Media & Contrast Scrims */}
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.heroCashewMacro}
            eager
            className="w-full h-full object-cover object-center"
            alt={
              isVi
                ? 'Ảnh chụp cận cảnh hạt điều rang Bình Phước W180 trên nền đá tự nhiên'
                : 'Macro editorial photograph of roasted Binh Phuoc W180 cashew nuts on travertine stone'
            }
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1E1E1E]/92 via-[#2F1502]/78 to-[#1E1E1E]/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E]/75 via-transparent to-transparent"
          />
        </div>

        {/* Layer 2: Left-Aligned Foreground Editorial Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-xl lg:py-section-lg flex flex-col gap-gutter-xl lg:gap-section-md">
          <div className="max-w-2xl flex flex-col gap-gutter-md lg:gap-gutter-lg">
            <span className="font-label text-label-md uppercase text-secondary">
              {isVi
                ? 'CHỈ DẪN ĐỊA LÝ BÌNH PHƯỚC · NIÊN VỤ 2026'
                : 'BINH PHUOC GEOGRAPHICAL INDICATION · 2026 HARVEST'}
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg leading-[44px] lg:leading-[80px] text-on-primary text-balance">
              {isVi ? (
                <>
                  Tinh hoa hạt điều <em className="italic font-normal text-secondary">đất đỏ bazan</em> vươn tầm thế giới
                </>
              ) : (
                <>
                  Single-origin <em className="italic font-normal text-secondary">red basalt</em> cashews for global trade
                </>
              )}
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-primary-container max-w-prose text-pretty">
              {isVi
                ? 'Từ những vườn điều cổ thụ tại Bình Phước đến dây chuyền chế biến đạt chuẩn BRCGS, BinhPhuoc Cashew cung ứng nhân điều trắng chuẩn AFI cho đối tác nhập khẩu toàn cầu và dòng sản phẩm rang thủ công cho khách hàng sành vị.'
                : 'From heritage orchards in Binh Phuoc to BRCGS AA-certified processing lines, BinhPhuoc Cashew supplies AFI-grade white kernels to global importers and wood-roasted gourmet tins for discerning consumers.'}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => onOpenProductsTab('b2b')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 bg-secondary text-on-secondary rounded-sm border border-secondary hover:bg-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">
                  {isVi ? 'Khám phá phẩm cấp W180 – W320' : 'Explore W180 – W320 Grades'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact', { includeSample: true })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-6 py-2.5 bg-transparent text-on-primary rounded-sm border border-on-primary/70 hover:bg-on-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">
                  {isVi ? 'Đặt mẫu thử xuất khẩu' : 'Order Export Samples'}
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Anchor Row: Metrics Strip & Grade Caption */}
          <div className="pt-gutter-lg lg:pt-gutter-xl border-t border-on-primary/20 flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="grid grid-cols-3 gap-gutter-md lg:gap-gutter-xl max-w-2xl flex-1">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-sm lg:text-headline-md text-on-primary tabular-nums">
                  {isVi ? '12.000+' : '12,000+'}
                </span>
                <span className="font-body text-body-sm text-primary-container">
                  {isVi ? 'Tấn nhân điều xuất khẩu / năm' : 'Metric tons exported / year'}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-sm lg:text-headline-md text-on-primary tabular-nums">28</span>
                <span className="font-body text-body-sm text-primary-container">
                  {isVi ? 'Quốc gia tại EU, Mỹ, Nhật Bản' : 'Markets in EU, US & Japan'}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-sm lg:text-headline-md text-on-primary tabular-nums">
                  ≤ 5.0%
                </span>
                <span className="font-body text-body-sm text-primary-container">
                  {isVi ? 'Độ ẩm tiêu chuẩn AFI quốc tế' : 'AFI standard moisture level'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between lg:flex-col lg:items-end gap-gutter-xs shrink-0">
              <span className="font-label text-label-md text-secondary">
                {isVi ? 'Phẩm cấp W180 · King of Cashew' : 'Grade W180 · King of Cashew'}
              </span>
              <span className="font-body text-body-sm tabular-nums text-primary-container">
                {isVi ? '170–180 hạt / lb' : '170–180 kernels / lb'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Story Band: Provenance */}
      <section className="bg-surface-container-low border-y border-outline-variant py-gutter-xl lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="col-span-12 lg:col-span-7">
            <div className="aspect-[16/9] rounded-sm overflow-hidden border border-outline-variant bg-surface-container">
              <ResilientImage
                src={IMAGES.harvestOrchard}
                alt={
                  isVi
                    ? 'Vườn điều Bình Phước trên nền đất đỏ bazan dưới nắng sớm'
                    : 'Binh Phuoc cashew orchard on red basalt soil at sunrise'
                }
              />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-gold-text">
              {isVi ? 'NGUỒN GỐC ĐỘC BẢN' : 'DISTINCTIVE TERROIR'}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {isVi ? 'Hạt điều đặc sản từ thủ phủ Bình Phước' : 'Grown in Vietnam’s premier cashew capital'}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {isVi
                ? 'Khí hậu nhiệt đới hai mùa rõ rệt cùng thổ nhưỡng đất đỏ bazan giàu khoáng chất tạo nên hạt điều Bình Phước có nhân đặc, chắc thịt và hàm lượng dầu tự nhiên cao vượt trội so với điều nhập khẩu.'
                : 'Binh Phuoc’s two-season tropical climate and mineral-rich red basalt soil yield dense, naturally sweet kernels with higher natural oil content and unmistakable crunch.'}
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {isVi
                ? 'Chúng tôi liên kết trực tiếp với 420 hộ nông dân tại Bù Đăng và Phước Long, đảm bảo truy xuất nguồn gốc từng lô hàng từ vườn trồng đến cảng Cát Lái.'
                : 'We partner directly with 420 smallholder farms across Bu Dang and Phuoc Long, ensuring lot-by-lot traceability from orchard harvest to Cat Lai Port.'}
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('process')}
                className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary hover:text-gold-text transition-colors duration-state-change cursor-pointer"
              >
                <span>{isVi ? 'Tìm hiểu quy trình 6 bước khép kín' : 'Discover our 6-step process'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Curated Showcase: B2B Bulk & B2C Gourmet */}
      <section className="max-w-7xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-xl lg:py-section-lg flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="grid grid-cols-12 gap-gutter-lg items-end">
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-gold-text">
              {isVi ? 'DANH MỤC CHỦ LỰC' : 'CORE PORTFOLIO'}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {isVi
                ? 'Hai dòng sản phẩm song hành: Xuất khẩu B2B & Quà tặng Thượng hạng'
                : 'Two dedicated lines: Bulk B2B Export & Gourmet Retail'}
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onOpenProductsTab('b2b')}
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary border-b border-primary pb-1 hover:text-gold-text hover:border-secondary transition-colors duration-state-change cursor-pointer"
            >
              <span>{isVi ? 'Xem toàn bộ bảng tiêu chuẩn AFI' : 'View full AFI specifications'}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Asymmetric 7/5 Split Showcase */}
        <div className="grid grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-stretch">
          {/* Featured Left: Raw White Kernels (B2B Export) */}
          <article className="col-span-12 lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-sm overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-surface-container-low overflow-hidden">
              <ResilientImage
                src={IMAGES.rawW180Kernels}
                alt={
                  isVi
                    ? 'Hạt điều nhân trắng nguyên hạt W180 đạt chuẩn xuất khẩu'
                    : 'Raw white whole W180 cashew kernels'
                }
              />
            </div>
            <div className="p-gutter-lg lg:p-gutter-xl flex flex-col justify-between flex-1 gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-md uppercase text-gold-text">
                    {isVi ? 'KHỐI DOANH NGHIỆP & NHẬP KHẨU (B2B)' : 'WHOLESALE & IMPORTERS (B2B)'}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {isVi ? 'MOQ: 16 MT / Cont 20ft' : 'MOQ: 16 MT / 20ft FCL'}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-surface">
                  {isVi ? 'Nhân điều trắng W180, W240 & W320' : 'White Whole Kernels W180, W240 & W320'}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {isVi
                    ? 'Đóng gói hút chân không 22.68 kg (50 lbs) hoặc bao Flexi-bag chống ẩm, đáp ứng tiêu chuẩn kiểm dịch thực vật và chứng nhận COA cho từng container xuất khẩu FOB/CIF.'
                    : 'Nitrogen-flushed vacuum packs (22.68 kg / 50 lbs) or moisture-barrier flexi-bags, shipped with phytosanitary certificates and lot-specific COA under FOB or CIF terms.'}
                </p>
              </div>
              <div className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-md">
                <button
                  type="button"
                  onClick={() => onOpenProductsTab('b2b')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-gold-text transition-colors cursor-pointer"
                >
                  <span>{isVi ? 'Xem thông số kỹ thuật' : 'Inspect technical specs'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-label text-label-md text-on-surface-variant">
                  {isVi ? 'FOB Cát Lái · CIF' : 'FOB Ho Chi Minh · CIF'}
                </span>
              </div>
            </div>
          </article>

          {/* Right Column: Stacked B2C Gourmet & Packaging */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
            <article className="bg-surface-container-lowest border border-outline-variant rounded-sm overflow-hidden flex flex-col flex-1">
              <div className="aspect-[4/3] bg-surface-container-low overflow-hidden">
                <ResilientImage
                  src={IMAGES.roastedSkinOn}
                  alt={
                    isVi
                      ? 'Hạt điều rang muối vỏ lụa truyền thống Bình Phước'
                      : 'Wood-roasted skin-on salted cashew nuts'
                  }
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md uppercase text-gold-text">
                    {isVi ? 'BÁN LẺ CAO CẤP (B2C)' : 'GOURMET RETAIL (B2C)'}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {isVi ? 'Điều rang muối vỏ lụa thủ công' : 'Artisanal Wood-Roasted Skin-On'}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {isVi
                      ? 'Rang củi điều truyền thống ở nhiệt độ kiểm soát, giữ lớp vỏ lụa mỏng giòn tan và hậu vị ngọt thanh tự nhiên.'
                      : 'Slow-roasted over cashew wood without frying oils, preserving the delicate testa skin and rich, nutty sweetness.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProductsTab('b2c')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:text-gold-text pt-gutter-xs transition-colors cursor-pointer self-start"
                >
                  <span>{isVi ? 'Khám phá bộ sưu tập' : 'Explore gourmet line'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg flex items-center gap-gutter-lg">
              <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-sm overflow-hidden border border-outline-variant">
                <ResilientImage
                  src={IMAGES.giftPackaging}
                  alt={
                    isVi
                      ? 'Hộp quà tặng hạt điều cao cấp BinhPhuoc Cashew'
                      : 'Luxury matte cream and brown cashew gift tins'
                  }
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {isVi ? 'Bộ sưu tập Quà tặng & OEM' : 'Private Label & Gift Tins'}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {isVi
                    ? 'Gia công nhãn riêng (Private Label) hộp thiếc và lọ thủy tinh cao cấp cho thị trường bán lẻ.'
                    : 'Bespoke OEM tin and glass-jar packaging for international specialty grocers and corporate gifting.'}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      grade: isVi ? 'Điều rang muối vỏ lụa (OEM)' : 'Wood-Roasted Skin-On (OEM)',
                    })
                  }
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:text-gold-text pt-gutter-xs transition-colors cursor-pointer self-start"
                >
                  <span>{isVi ? 'Tư vấn OEM / Quà doanh nghiệp' : 'Inquire OEM packaging'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Certifications & Export Readiness Strip */}
      <section className="border-t border-outline-variant bg-surface-container-lowest py-gutter-xl lg:py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-gold-text">
              {isVi ? 'TIÊU CHUẨN TOÀN CẦU' : 'GLOBAL COMPLIANCE'}
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              {isVi ? 'Kiểm định nghiêm ngặt từng lô xuất khẩu' : 'Certified for strict import markets'}
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
            {[
              {
                name: 'BRCGS Food',
                sub: isVi ? 'Hạng AA toàn cầu' : 'AA Grade Certified',
              },
              {
                name: 'HACCP & ISO',
                sub: 'ISO 22000:2018',
              },
              {
                name: 'USDA Organic',
                sub: isVi ? 'Chứng nhận hữu cơ' : 'NOP & EU Organic',
              },
              {
                name: 'Halal & Kosher',
                sub: isVi ? 'Chuẩn Trung Đông' : 'GCC & Global Ready',
              },
            ].map((cert) => (
              <button
                key={cert.name}
                type="button"
                onClick={() => onNavigate('export')}
                className="text-left border border-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-xs bg-surface hover:border-primary transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg text-primary">{cert.name}</span>
                <span className="font-body text-body-sm text-on-surface-variant">{cert.sub}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
