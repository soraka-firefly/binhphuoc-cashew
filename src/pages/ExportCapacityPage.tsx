import { CERTIFICATIONS, IMAGES, SHIPPING_CORRIDORS } from '../data/cashewData';
import type { Language } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface ExportCapacityPageProps {
  lang: Language;
}

export function ExportCapacityPage({ lang }: ExportCapacityPageProps) {
  const isVi = lang === 'vi';

  const kpis = [
    {
      value: isVi ? '12.000' : '12,000',
      label: isVi ? 'Tấn / Năm' : 'MT / Year',
      sub: isVi ? 'Công suất nhân điều thành phẩm' : 'Finished kernel output capacity',
    },
    {
      value: '750+',
      label: isVi ? 'Container / Năm' : 'FCL / Year',
      sub: isVi ? 'Xuất khẩu qua cảng Cát Lái & Cái Mép' : 'Shipped via Cat Lai & Cai Mep',
    },
    {
      value: isVi ? '14 ngày' : '14 days',
      label: 'Lead Time',
      sub: isVi ? 'Thời gian giao hàng FOB sau xác nhận' : 'Standard FOB dispatch window',
    },
    {
      value: '100%',
      label: isVi ? 'Kiểm định Lab' : 'Lab Tested',
      sub: isVi ? 'Xét nghiệm Aflatoxin & vi sinh trước xuất' : 'Aflatoxin & micro-screened lots',
    },
  ];

  return (
    <div className="flex-1 flex flex-col">
      {/* Full-Width Background Header & Key Capacity Figures */}
      <section className="relative w-full overflow-hidden border-b border-outline-variant bg-on-primary-container">
        {/* Layer 1: Full-Bleed Orchard Media & Warm Contrast Scrims */}
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.harvestOrchard}
            eager
            className="w-full h-full object-cover object-center"
            alt={
              isVi
                ? 'Vườn điều Bình Phước trên nền đất đỏ bazan dưới ánh bình minh'
                : 'Binh Phuoc cashew orchard on red basalt soil at sunrise'
            }
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1E1E1E]/92 via-[#2F1502]/78 to-[#1E1E1E]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E]/75 via-transparent to-transparent"
          />
        </div>

        {/* Layer 2: Foreground Editorial Copy & 2x2 KPI Grid */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-lg lg:px-page-margin py-14 lg:py-32 min-h-[520px] lg:min-h-[620px] flex items-center">
          <div className="w-full grid grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase text-secondary">
                {isVi ? 'HẠ TẦNG XUẤT NHẬP KHẨU' : 'EXPORT INFRASTRUCTURE'}
              </span>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-primary text-balance">
                {isVi
                  ? 'Năng lực cung ứng ổn định & Chuẩn mực kiểm định quốc tế'
                  : 'Reliable Annual Supply & Global Quality Assurance'}
              </h1>
              <p className="font-body text-body-md lg:text-body-lg text-primary-container max-w-prose text-pretty">
                {isVi
                  ? 'Nhà máy chế biến diện tích 28.000 m² tại Bình Phước vận hành liên tục quanh năm, đáp ứng hợp đồng dài hạn theo quý và năm cho các nhà nhập khẩu tại Châu Âu, Bắc Mỹ, Nhật Bản và Trung Đông.'
                  : 'Our 28,000 m² processing facility in Binh Phuoc operates year-round, fulfilling quarterly and annual contracts for importers across Europe, North America, Japan, and the Middle East.'}
              </p>
            </div>

            <div className="col-span-12 lg:col-span-5 grid grid-cols-2 gap-gutter-md">
              {kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="bg-[#1E1E1E]/65 backdrop-blur-sm border border-on-primary/20 rounded-sm p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-xs"
                >
                  <span className="font-headline text-headline-md lg:text-headline-lg text-on-primary tabular-nums">
                    {kpi.value}
                  </span>
                  <span className="font-label text-label-md uppercase text-secondary">{kpi.label}</span>
                  <span className="font-body text-body-sm text-primary-container">{kpi.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Export Routes & Logistics Table */}
      <section className="max-w-7xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-xl lg:py-section-md flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-12 gap-gutter-md lg:gap-gutter-lg items-end">
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-gold-text">
              {isVi ? 'THỊ TRƯỜNG & LOGISTICS' : 'MARKETS & LOGISTICS'}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {isVi ? 'Tuyến vận chuyển & Điều kiện Incoterms' : 'Shipping Corridors & Incoterms'}
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:text-right">
            <span className="font-body text-body-sm text-on-surface-variant">
              {isVi
                ? 'Hỗ trợ đầy đủ C/O Form EUR.1 (EVFTA), Form B, Phytosanitary & SGS'
                : 'Full documentation: EUR.1 (EVFTA), Phytosanitary, COA & SGS'}
            </span>
          </div>
        </div>

        {/* Desktop / Tablet Table */}
        <div className="hidden md:block w-full border border-outline-variant bg-surface-container-lowest rounded-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low border-b border-outline-variant">
              <tr>
                <th scope="col" className="px-gutter-md py-gutter-md">
                  <span className="font-label text-label-md uppercase text-on-surface-variant">
                    {isVi ? 'Khu vực' : 'Region'}
                  </span>
                </th>
                <th scope="col" className="px-gutter-md py-gutter-md">
                  <span className="font-label text-label-md uppercase text-on-surface-variant">
                    {isVi ? 'Cảng đích tiêu biểu' : 'Key Destination Ports'}
                  </span>
                </th>
                <th scope="col" className="px-gutter-md py-gutter-md">
                  <span className="font-label text-label-md uppercase text-on-surface-variant">Incoterms</span>
                </th>
                <th scope="col" className="px-gutter-md py-gutter-md">
                  <span className="font-label text-label-md uppercase text-on-surface-variant">
                    {isVi ? 'Thời gian tàu' : 'Transit Time'}
                  </span>
                </th>
                <th scope="col" className="px-gutter-md py-gutter-md">
                  <span className="font-label text-label-md uppercase text-on-surface-variant">
                    {isVi ? 'Ưu đãi thuế quan' : 'Trade & Tariff'}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {SHIPPING_CORRIDORS.map((corridor) => (
                <tr key={corridor.region.en} className="hover:bg-surface-container-low transition-colors duration-state-change">
                  <td className="px-gutter-md py-gutter-md">
                    <span className="font-body text-title-md text-primary">{corridor.region[lang]}</span>
                  </td>
                  <td className="px-gutter-md py-gutter-md">
                    <span className="font-body text-body-md text-on-surface">{corridor.ports}</span>
                  </td>
                  <td className="px-gutter-md py-gutter-md">
                    <span className="font-body text-body-md text-on-surface">{corridor.incoterms}</span>
                  </td>
                  <td className="px-gutter-md py-gutter-md tabular-nums">
                    <span className="font-body text-body-md text-on-surface">{corridor.transitTime[lang]}</span>
                  </td>
                  <td className="px-gutter-md py-gutter-md">
                    <span
                      className={`font-body text-body-md ${
                        corridor.tariffHighlight ? 'text-success font-medium' : 'text-on-surface-variant'
                      }`}
                    >
                      {corridor.tariffOrCompliance[lang]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Compact Export Routes List */}
        <div className="md:hidden border border-outline-variant bg-surface-container-lowest rounded-sm divide-y divide-outline-variant">
          {SHIPPING_CORRIDORS.map((corridor) => (
            <div key={corridor.region.en} className="p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-title-md text-primary">{corridor.region[lang]}</span>
                <span
                  className={`font-body text-body-sm ${
                    corridor.tariffHighlight ? 'text-success font-medium' : 'text-on-surface-variant'
                  }`}
                >
                  {corridor.mobileCompliance[lang]}
                </span>
              </div>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {corridor.mobileSummary[lang]}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="bg-surface-container-low border-t border-outline-variant py-gutter-xl lg:py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-gold-text">
              {isVi ? 'HỆ THỐNG CHỨNG NHẬN' : 'CERTIFICATIONS'}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {isVi ? 'Minh bạch hồ sơ kiểm định chất lượng' : 'Audited Food Safety & Sustainability'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-sm p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-headline text-headline-sm text-primary">{cert.title}</span>
                  <span className="font-label text-label-md text-gold-text shrink-0">{cert.badge[lang]}</span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {cert.description[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
