import { NAV_ITEMS } from '../data/cashewData';
import type { Language, PageId } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const isVi = lang === 'vi';

  return (
    <footer className="bg-primary text-on-primary">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-gutter-xl lg:py-section-md flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="grid grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm lg:gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
            >
              <BrandLogo variant="dark" size="sm" />
            </button>
            <p className="font-body text-body-md text-primary-container max-w-prose text-pretty">
              {isVi
                ? 'Đơn vị chế biến và xuất khẩu hạt điều Bình Phước hàng đầu, kết nối tinh hoa nông sản Việt với các nhà nhập khẩu quốc tế và người tiêu dùng tinh tế.'
                : 'Premier Vietnamese cashew processor and exporter, connecting Binh Phuoc’s finest single-origin harvests with international importers and gourmet retailers.'}
            </p>
            <div className="font-body text-body-sm text-primary-container flex flex-col gap-gutter-xs">
              <span>
                {isVi
                  ? 'Nhà máy: KCN Bắc Đồng Phú, Tỉnh Bình Phước, Việt Nam'
                  : 'Processing Plant: Bac Dong Phu IP, Binh Phuoc Province, Vietnam'}
              </span>
              <span>
                {isVi
                  ? 'Văn phòng Xuất khẩu: Quận 1, TP. Hồ Chí Minh'
                  : 'Export Office: District 1, Ho Chi Minh City'}
              </span>
            </div>
          </div>

          <div className="col-span-6 lg:col-span-3 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-secondary-container">
              {isVi ? 'Cấu trúc Website' : 'Navigation'}
            </span>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-primary-container">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-left hover:text-secondary-container transition-colors cursor-pointer"
                  >
                    {item.mobileLabel[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 lg:col-span-4 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-secondary-container">
              {isVi ? 'Phòng Kinh doanh Quốc tế' : 'International Trade Desk'}
            </span>
            <div className="flex flex-col gap-gutter-sm font-body text-body-md text-primary-container">
              <a href="mailto:export@binhphuoccashew.vn" className="hover:text-secondary-container transition-colors">
                Email: export@binhphuoccashew.vn
              </a>
              <span className="tabular-nums">
                {isVi ? 'Hotline B2B: +84 271 388 9420' : 'B2B Hotline: +84 271 388 9420'}
              </span>
              <span>
                {isVi
                  ? 'Cảng xuất: Cát Lái / Cái Mép (FOB · CIF · DDP)'
                  : 'Loading Ports: Cat Lai / Cai Mep (FOB · CIF · DDP)'}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-outline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md font-body text-body-sm text-primary-container">
          <span>
            {isVi
              ? '© 2026 BinhPhuoc Cashew JSC. Bảo lưu mọi quyền.'
              : '© 2026 BinhPhuoc Cashew JSC. All rights reserved.'}
          </span>
          <span>BRCGS AA · HACCP · ISO 22000 · USDA Organic</span>
        </div>
      </div>
    </footer>
  );
}
