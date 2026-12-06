import { IMAGES, PROCESSING_STEPS } from '../data/cashewData';
import type { Language } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface OriginProcessPageProps {
  lang: Language;
}

export function OriginProcessPage({ lang }: OriginProcessPageProps) {
  const isVi = lang === 'vi';

  return (
    <div className="flex-1 flex flex-col">
      {/* Asymmetric Story Intro */}
      <section className="max-w-7xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-xl lg:py-section-lg">
        <div className="grid grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-gold-text">
              {isVi ? 'DI SẢN ĐẤT ĐỎ BAZAN' : 'RED BASALT HERITAGE'}
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              {isVi ? 'Từ nông trại Bình Phước đến bàn ăn toàn cầu' : 'From Binh Phuoc orchards to global tables'}
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
              {isVi
                ? 'Mỗi mùa thu hoạch tháng Hai đến tháng Năm, chúng tôi tuyển chọn hạt điều thô chín rụng tự nhiên tại Bù Đăng, Phước Long và Đồng Phú—nơi có độ ngọt béo đậm đà nhất Việt Nam.'
                : 'Each harvest season from February to May, we hand-select naturally fallen raw cashews across Bu Dang, Phuoc Long, and Dong Phu—celebrated for Vietnam’s richest natural sweetness.'}
            </p>
            <div className="grid grid-cols-2 gap-gutter-lg pt-gutter-md border-t border-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-primary tabular-nums">420+</span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {isVi ? 'Hộ nông dân liên kết bền vững' : 'Contracted smallholder farms'}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-primary tabular-nums">100%</span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {isVi ? 'Truy xuất nguồn gốc theo mã lô' : 'Lot-level origin traceability'}
                </span>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="aspect-[16/9] rounded-sm overflow-hidden border border-outline-variant bg-surface-container-low">
              <ResilientImage
                src={IMAGES.harvestOrchard}
                eager
                alt={isVi ? 'Vườn điều Bình Phước' : 'Binh Phuoc cashew orchard'}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6-Step Processing Craft (Asymmetric 5/7 with sticky photo) */}
      <section className="bg-surface-container-low border-y border-outline-variant py-gutter-xl lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-gutter-md">
            <div className="aspect-[3/4] rounded-sm overflow-hidden border border-outline-variant bg-surface-container">
              <ResilientImage
                src={IMAGES.processingSorting}
                alt={
                  isVi
                    ? 'Dây chuyền phân loại quang học và kiểm định chất lượng hạt điều'
                    : 'Modern cashew quality lab and sorting line'
                }
              />
            </div>
            <span className="font-body text-body-sm text-on-surface-variant">
              {isVi
                ? 'Phòng kiểm định chất lượng & phân loại quang học tại KCN Bắc Đồng Phú'
                : 'Quality laboratory & optical sorting facility at Bac Dong Phu IP'}
            </span>
          </div>

          <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-gold-text">
                {isVi ? 'QUY TRÌNH CHẾ BIẾN KHÉP KÍN' : 'CLOSED-LOOP PROCESSING'}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                {isVi ? 'Sáu công đoạn giữ trọn vị nguyên bản' : 'Six stages preserving natural flavor'}
              </h2>
            </div>

            <div className="divide-y divide-outline-variant border-y border-outline-variant">
              {PROCESSING_STEPS.map((step) => (
                <div key={step.stepNumber} className="py-gutter-md lg:py-gutter-lg flex flex-col gap-gutter-xs">
                  <div className="flex items-baseline gap-gutter-sm">
                    <span className="font-label text-label-md text-gold-text tabular-nums">{step.stepNumber}.</span>
                    <h3 className="font-headline text-headline-sm text-on-surface">{step.title[lang]}</h3>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {step.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
