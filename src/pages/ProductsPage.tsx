import { AFI_GRADES, IMAGES } from '../data/cashewData';
import type { Language, PageId, ProductTab, RfqPreset } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface ProductsPageProps {
  lang: Language;
  activeTab: ProductTab;
  onTabChange: (tab: ProductTab) => void;
  onNavigate: (page: PageId, preset?: RfqPreset) => void;
}

export function ProductsPage({ lang, activeTab, onTabChange, onNavigate }: ProductsPageProps) {
  const isVi = lang === 'vi';

  return (
    <div className="flex-1 flex flex-col">
      {/* Page Header: Asymmetric Editorial Intro */}
      <section className="max-w-7xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-xl lg:py-section-md border-b border-outline-variant">
        <div className="grid grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-end">
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-gold-text">
              {isVi ? 'DANH MỤC SẢN PHẨM & PHÂN HẠNG AFI' : 'PRODUCT CATALOG & AFI GRADES'}
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              {isVi
                ? 'Phẩm cấp hạt điều xuất khẩu & Bộ sưu tập Rang thủ công'
                : 'Export Kernel Grades & Artisanal Roasted Collection'}
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-gutter-sm">
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {isVi
                ? 'Toàn bộ nhân điều được phân loại bằng máy tách màu quang học Bucher và kiểm định theo tiêu chuẩn Hiệp hội Công nghiệp Thực phẩm Hoa Kỳ (AFI).'
                : 'Every kernel lot is optically sorted with Bucher color sorters and graded strictly to Association of Food Industries (AFI) standards.'}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Audience Filter Tabs */}
      <section className="max-w-7xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-lg lg:py-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
          <div
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-gutter-sm w-full sm:w-auto"
            role="tablist"
            aria-label={isVi ? 'Phân loại sản phẩm' : 'Product categories'}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'b2b'}
              onClick={() => onTabChange('b2b')}
              className={`px-4 sm:px-5 py-2.5 rounded-sm font-label text-label-md sm:text-label-lg border transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'b2b'
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-transparent text-on-surface-variant border-outline-variant hover:border-primary hover:text-primary'
              }`}
            >
              {isVi ? 'Nhân điều xuất khẩu (B2B)' : 'Export Kernels (B2B)'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'b2c'}
              onClick={() => onTabChange('b2c')}
              className={`px-4 sm:px-5 py-2.5 rounded-sm font-label text-label-md sm:text-label-lg border transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'b2c'
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-transparent text-on-surface-variant border-outline-variant hover:border-primary hover:text-primary'
              }`}
            >
              {isVi ? 'Dòng Gourmet & Quà tặng (B2C)' : 'Gourmet & Gifting (B2C)'}
            </button>
          </div>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {isVi
              ? 'Đóng gói chuẩn: Hút chân không 22.68 kg / Hộp thiếc 250g–500g'
              : 'Packaging: 22.68 kg Vacuum / 250g–500g Tins'}
          </span>
        </div>

        {/* Tab 1: B2B Kernel Grades */}
        {activeTab === 'b2b' && (
          <div className="pt-gutter-lg lg:pt-gutter-xl flex flex-col gap-gutter-xl lg:gap-section-md">
            <div className="grid grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
              <article className="col-span-12 lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-sm overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-surface-container-low overflow-hidden">
                  <ResilientImage
                    src={IMAGES.rawW180Kernels}
                    alt={isVi ? 'Nhân điều trắng W180 King of Cashew' : 'White Whole W180 King of Cashew kernels'}
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-md uppercase text-gold-text">W180 · KING OF CASHEW</span>
                      <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        {isVi ? '170–180 hạt / lb' : '170–180 kernels / lb'}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {isVi ? 'Nhân điều trắng đại W180' : 'White Whole W180'}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {isVi
                        ? 'Kích thước lớn nhất thị trường, màu trắng ngà đồng nhất, tỷ lệ vỡ dưới 3%. Phù hợp cho thị trường quà biếu cao cấp tại Nhật Bản, Châu Âu và Trung Đông.'
                        : 'Our largest jumbo kernel grade with uniform ivory color and under 3% breakage—preferred by luxury confectioners and specialty markets in Japan, Europe, and the Middle East.'}
                    </p>
                  </div>
                  <div className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {isVi ? 'Độ ẩm ≤ 5.0% · Tạp chất ≤ 0.05%' : 'Moisture ≤ 5.0% · Foreign matter ≤ 0.05%'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', {
                          grade: isVi ? 'W180 (King of Cashew)' : 'W180 (King of Cashew)',
                        })
                      }
                      className="font-label text-label-lg text-primary hover:text-gold-text transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isVi ? 'Yêu cầu báo giá →' : 'Request Quote →'}
                    </button>
                  </div>
                </div>
              </article>

              <article className="col-span-12 lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-sm overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-surface-container-low overflow-hidden">
                  <ResilientImage
                    src={IMAGES.heroCashewMacro}
                    alt={isVi ? 'Nhân điều W240 và W320 xuất khẩu' : 'W240 and W320 export cashew kernels'}
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-md uppercase text-gold-text">
                        {isVi ? 'W240 & W320 · CHỦ LỰC XUẤT KHẨU' : 'W240 & W320 · GLOBAL BENCHMARK'}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        {isVi ? '220–320 hạt / lb' : '220–320 kernels / lb'}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {isVi ? 'Nhân điều trắng W240 & W320' : 'White Whole W240 & W320'}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {isVi
                        ? 'Hai phẩm cấp phổ biến nhất toàn cầu với độ đồng đều cao, cân đối tối ưu giữa kích thước hạt và giá thành FOB cho các nhà rang xay công nghiệp tại Mỹ và EU.'
                        : 'High-consistency commercial grades balancing kernel size and competitive FOB pricing for industrial roasters and private-label packers across North America and the EU.'}
                    </p>
                  </div>
                  <div className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {isVi ? 'Cont 20ft: 700 thùng (15.876 kg)' : '20ft FCL: 700 cartons (15,876 kg)'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', {
                          grade: isVi ? 'W320 (Tiêu chuẩn xuất khẩu)' : 'W320 (Standard Export)',
                        })
                      }
                      className="font-label text-label-lg text-primary hover:text-gold-text transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isVi ? 'Yêu cầu báo giá →' : 'Request Quote →'}
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* AFI Specification Table (Desktop & Tablet) + Compact Spec Cards (Mobile) */}
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface">
                  {isVi ? 'Bảng thông số kỹ thuật chuẩn AFI' : 'AFI Export Specification Table'}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  {isVi
                    ? 'Áp dụng cho toàn bộ lô hàng nhân điều sống xuất khẩu từ nhà máy Bình Phước.'
                    : 'Standard quality tolerances for all raw cashew kernel shipments from Binh Phuoc.'}
                </p>
              </div>

              {/* Desktop / Tablet Table */}
              <div className="hidden md:block w-full border border-outline-variant bg-surface-container-lowest rounded-sm overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-surface-container-low border-b border-outline-variant">
                    <tr>
                      <th scope="col" className="px-gutter-md lg:px-gutter-lg py-gutter-md">
                        <span className="font-label text-label-md uppercase text-on-surface-variant">
                          {isVi ? 'Phẩm cấp' : 'Grade'}
                        </span>
                      </th>
                      <th scope="col" className="px-gutter-md lg:px-gutter-lg py-gutter-md">
                        <span className="font-label text-label-md uppercase text-on-surface-variant">
                          {isVi ? 'Mô tả hạt' : 'Kernel Profile'}
                        </span>
                      </th>
                      <th scope="col" className="px-gutter-md lg:px-gutter-lg py-gutter-md">
                        <span className="font-label text-label-md uppercase text-on-surface-variant">
                          {isVi ? 'Số hạt / lb' : 'Count / lb'}
                        </span>
                      </th>
                      <th scope="col" className="px-gutter-md lg:px-gutter-lg py-gutter-md">
                        <span className="font-label text-label-md uppercase text-on-surface-variant">
                          {isVi ? 'Độ ẩm tối đa' : 'Max Moisture'}
                        </span>
                      </th>
                      <th scope="col" className="px-gutter-md lg:px-gutter-lg py-gutter-md">
                        <span className="font-label text-label-md uppercase text-on-surface-variant">
                          {isVi ? 'Tỷ lệ vỡ tối đa' : 'Max Broken'}
                        </span>
                      </th>
                      <th scope="col" className="px-gutter-md lg:px-gutter-lg py-gutter-md">
                        <span className="font-label text-label-md uppercase text-on-surface-variant">
                          {isVi ? 'Quy cách đóng gói' : 'Export Packaging'}
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {AFI_GRADES.map((row) => (
                      <tr
                        key={row.gradeCode}
                        onClick={() =>
                          onNavigate('contact', {
                            grade: row.rfqOptionValue[lang],
                          })
                        }
                        className="hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer"
                      >
                        <td className="px-gutter-md lg:px-gutter-lg py-gutter-md">
                          <span className="font-body text-title-md text-primary">{row.gradeLabel[lang]}</span>
                        </td>
                        <td className="px-gutter-md lg:px-gutter-lg py-gutter-md">
                          <span className="font-body text-body-md text-on-surface">{row.profile[lang]}</span>
                        </td>
                        <td className="px-gutter-md lg:px-gutter-lg py-gutter-md tabular-nums">
                          <span className="font-body text-body-md text-on-surface">{row.countPerLb[lang]}</span>
                        </td>
                        <td className="px-gutter-md lg:px-gutter-lg py-gutter-md tabular-nums">
                          <span className="font-body text-body-md text-on-surface">{row.maxMoisture}</span>
                        </td>
                        <td className="px-gutter-md lg:px-gutter-lg py-gutter-md tabular-nums">
                          <span className="font-body text-body-md text-on-surface">{row.maxBroken}</span>
                        </td>
                        <td className="px-gutter-md lg:px-gutter-lg py-gutter-md">
                          <span className="font-body text-body-md text-on-surface-variant">
                            {row.packaging[lang]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Compact Mobile Spec Cards */}
              <div className="md:hidden border border-outline-variant bg-surface-container-lowest rounded-sm divide-y divide-outline-variant">
                {AFI_GRADES.map((row) => (
                  <button
                    key={row.gradeCode}
                    type="button"
                    onClick={() =>
                      onNavigate('contact', {
                        grade: row.rfqOptionValue[lang],
                      })
                    }
                    className="w-full text-left p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="font-body text-title-md text-primary">{row.gradeLabel[lang]}</div>
                      <div className="font-body text-body-sm text-on-surface-variant">{row.mobileSummary[lang]}</div>
                    </div>
                    <span className="font-body text-body-sm text-on-surface tabular-nums shrink-0">
                      {row.mobileMetric[lang]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: B2C Gourmet & Gift Collection */}
        {activeTab === 'b2c' && (
          <div className="pt-gutter-lg lg:pt-gutter-xl flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
              <article className="col-span-12 lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-sm overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-surface-container-low overflow-hidden">
                  <ResilientImage
                    src={IMAGES.roastedSkinOn}
                    alt={isVi ? 'Hạt điều rang muối vỏ lụa Bình Phước' : 'Wood-roasted skin-on salted cashews'}
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-md uppercase text-gold-text">
                      {isVi ? 'BÁN LẺ ĐẶC SẢN · 250G & 500G' : 'RETAIL GOURMET · 250G & 500G'}
                    </span>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {isVi ? 'Điều rang muối vỏ lụa A+' : 'Wood-Roasted Skin-On A+'}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {isVi
                        ? 'Rang củi điều trong chảo gang truyền thống cùng muối biển tinh khiết, không dầu chiên, giữ nguyên độ giòn bùi và hương thơm đặc trưng.'
                        : 'Dry-roasted in cast-iron drums with pure sea salt—zero frying oil, preserving natural crispness and rich aroma.'}
                    </p>
                  </div>
                  <div className="pt-gutter-md border-t border-outline-variant flex items-center justify-between">
                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {isVi ? '250g · 500g · Đóng gói hút chân không' : '250g · 500g · Vacuum Sealed'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', {
                          grade: isVi ? 'Điều rang muối vỏ lụa (OEM)' : 'Wood-Roasted Skin-On (OEM)',
                        })
                      }
                      className="font-label text-label-lg text-primary hover:text-gold-text transition-colors cursor-pointer"
                    >
                      {isVi ? 'Đặt hàng sỉ / OEM →' : 'Inquire Wholesale →'}
                    </button>
                  </div>
                </div>
              </article>

              <article className="col-span-12 lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-sm overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-surface-container-low overflow-hidden">
                  <ResilientImage
                    src={IMAGES.giftPackaging}
                    alt={isVi ? 'Hộp quà tặng hạt điều sang trọng' : 'Luxury matte cream and brown cashew gift tins'}
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-md uppercase text-gold-text">
                      {isVi ? 'BỘ QUÀ TẶNG DOANH NGHIỆP' : 'CORPORATE & PRIVATE LABEL'}
                    </span>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {isVi ? 'Hộp thiếc Vàng Đồng & Kem Ấm' : 'Antique Brass & Cream Gift Tins'}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {isVi
                        ? 'Thiết kế hộp thiếc hai lớp kín khí kèm nắp đồng xước sang trọng, hỗ trợ khắc logo doanh nghiệp cho dịp lễ Tết và hội nghị đối tác.'
                        : 'Airtight double-lid matte tins with brushed brass accents, available for custom OEM branding and international holiday gifting.'}
                    </p>
                  </div>
                  <div className="pt-gutter-md border-t border-outline-variant flex items-center justify-between">
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {isVi ? 'Hỗ trợ khắc logo & Private Label' : 'Custom Logo & Private Label'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', {
                          grade: isVi ? 'Điều rang muối vỏ lụa (OEM)' : 'Wood-Roasted Skin-On (OEM)',
                        })
                      }
                      className="font-label text-label-lg text-primary hover:text-gold-text transition-colors cursor-pointer"
                    >
                      {isVi ? 'Tư vấn quà tặng →' : 'Request OEM Quote →'}
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
