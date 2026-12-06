import type {
  AfiGradeRow,
  CertificationDetail,
  Language,
  PageId,
  ProcessingStep,
  ShippingCorridor,
} from '../types';

export const IMAGES = {
  heroCashewMacro: '/src/assets/images/hero_cashew_macro_1796591062897.jpg',
  harvestOrchard: '/src/assets/images/cashew_harvest_orchard_1796591061187.jpg',
  rawW180Kernels: '/src/assets/images/raw_w180_kernels_1796591062651.jpg',
  roastedSkinOn: '/src/assets/images/roasted_skin_on_cashew_1796591063080.jpg',
  giftPackaging: '/src/assets/images/gift_packaging_premium_1796591063158.jpg',
  processingSorting: '/src/assets/images/processing_sorting_craft_1796591065103.jpg',
} as const;

export const PAGE_TITLES: Record<PageId, Record<Language, string>> = {
  home: {
    vi: 'BinhPhuoc Cashew — Tinh hoa Hạt điều Xuất khẩu',
    en: 'BinhPhuoc Cashew — Single-Origin Vietnamese Cashew Exporter',
  },
  products: {
    vi: 'Sản phẩm & Tiêu chuẩn AFI — BinhPhuoc Cashew',
    en: 'Products & AFI Grades — BinhPhuoc Cashew',
  },
  process: {
    vi: 'Vùng nguyên liệu & Quy trình chế biến — BinhPhuoc Cashew',
    en: 'Origin & Processing Craft — BinhPhuoc Cashew',
  },
  export: {
    vi: 'Năng lực xuất khẩu & Chứng nhận — BinhPhuoc Cashew',
    en: 'Export Capacity & Certifications — BinhPhuoc Cashew',
  },
  contact: {
    vi: 'Liên hệ & Yêu cầu báo giá B2B — BinhPhuoc Cashew',
    en: 'Contact & B2B RFQ — BinhPhuoc Cashew',
  },
};

export const NAV_ITEMS: { id: PageId; label: Record<Language, string>; mobileLabel: Record<Language, string> }[] = [
  {
    id: 'home',
    label: { vi: 'Trang chủ', en: 'Home' },
    mobileLabel: { vi: 'Trang chủ', en: 'Home' },
  },
  {
    id: 'products',
    label: { vi: 'Sản phẩm & AFI', en: 'Products & AFI' },
    mobileLabel: { vi: 'Sản phẩm & Tiêu chuẩn AFI', en: 'Products & AFI Grades' },
  },
  {
    id: 'process',
    label: { vi: 'Vùng nguyên liệu', en: 'Origin & Craft' },
    mobileLabel: { vi: 'Vùng nguyên liệu & Chế biến', en: 'Origin & Processing' },
  },
  {
    id: 'export',
    label: { vi: 'Năng lực xuất khẩu', en: 'Export Capacity' },
    mobileLabel: { vi: 'Năng lực xuất khẩu', en: 'Export Capacity' },
  },
  {
    id: 'contact',
    label: { vi: 'Liên hệ B2B', en: 'Contact B2B' },
    mobileLabel: { vi: 'Liên hệ & Báo giá B2B', en: 'Contact & B2B RFQ' },
  },
];

export const AFI_GRADES: AfiGradeRow[] = [
  {
    gradeCode: 'W180',
    gradeLabel: { vi: 'W180', en: 'W180' },
    profile: { vi: 'Nguyên hạt trắng đại', en: 'Jumbo White Whole' },
    countPerLb: { vi: '170 – 180', en: '170 – 180' },
    maxMoisture: '≤ 5.0%',
    maxBroken: '≤ 3.0%',
    packaging: { vi: '22.68 kg Túi hút chân không', en: '22.68 kg Vacuum Pouch' },
    mobileSummary: { vi: 'Độ ẩm ≤ 5.0% · Vỡ ≤ 3.0%', en: 'Moisture ≤ 5.0% · Broken ≤ 3.0%' },
    mobileMetric: { vi: '170–180/lb', en: '170–180/lb' },
    rfqOptionValue: { vi: 'W180 (King of Cashew)', en: 'W180 (King of Cashew)' },
  },
  {
    gradeCode: 'W240',
    gradeLabel: { vi: 'W240', en: 'W240' },
    profile: { vi: 'Nguyên hạt trắng lớn', en: 'Large White Whole' },
    countPerLb: { vi: '220 – 240', en: '220 – 240' },
    maxMoisture: '≤ 5.0%',
    maxBroken: '≤ 5.0%',
    packaging: { vi: '22.68 kg Flexi / Hộp thiếc', en: '22.68 kg Flexi / Tin' },
    mobileSummary: { vi: 'Độ ẩm ≤ 5.0% · Vỡ ≤ 5.0%', en: 'Moisture ≤ 5.0% · Broken ≤ 5.0%' },
    mobileMetric: { vi: '220–240/lb', en: '220–240/lb' },
    rfqOptionValue: { vi: 'W240 (Nhân trắng lớn)', en: 'W240 (Large White Whole)' },
  },
  {
    gradeCode: 'W320',
    gradeLabel: { vi: 'W320', en: 'W320' },
    profile: { vi: 'Nguyên hạt trắng tiêu chuẩn', en: 'Standard White Whole' },
    countPerLb: { vi: '300 – 320', en: '300 – 320' },
    maxMoisture: '≤ 5.0%',
    maxBroken: '≤ 5.0%',
    packaging: { vi: '22.68 kg Túi hút chân không', en: '22.68 kg Vacuum Pouch' },
    mobileSummary: { vi: 'Độ ẩm ≤ 5.0% · Vỡ ≤ 5.0%', en: 'Moisture ≤ 5.0% · Broken ≤ 5.0%' },
    mobileMetric: { vi: '300–320/lb', en: '300–320/lb' },
    rfqOptionValue: { vi: 'W320 (Tiêu chuẩn xuất khẩu)', en: 'W320 (Standard Export)' },
  },
  {
    gradeCode: 'WS',
    gradeLabel: { vi: 'WS (Splits)', en: 'WS (Splits)' },
    profile: { vi: 'Nhân trắng tách đôi', en: 'White Splits' },
    countPerLb: { vi: 'Tách đôi tự nhiên', en: 'Natural Halves' },
    maxMoisture: '≤ 5.0%',
    maxBroken: '≤ 5.0%',
    packaging: { vi: '22.68 kg Ngành bánh & sữa hạt', en: '22.68 kg Bakery & Dairy' },
    mobileSummary: { vi: 'Nhân tách đôi · Ngành bánh', en: 'White Splits · Bakery & Dairy' },
    mobileMetric: { vi: 'Độ ẩm ≤ 5%', en: 'Moisture ≤ 5%' },
    rfqOptionValue: { vi: 'WS / LP (Tách đôi / Mảnh)', en: 'WS / LP (Splits / Pieces)' },
  },
  {
    gradeCode: 'LP',
    gradeLabel: { vi: 'LP (Large Pieces)', en: 'LP (Pieces)' },
    profile: { vi: 'Mảnh lớn trắng ngà', en: 'Large White Pieces' },
    countPerLb: { vi: '> 4.75 mm sàng', en: '> 4.75 mm mesh' },
    maxMoisture: '≤ 5.0%',
    maxBroken: '≤ 5.0%',
    packaging: { vi: '22.68 kg Công nghiệp thực phẩm', en: '22.68 kg Foodservice' },
    mobileSummary: { vi: 'Mảnh lớn > 4.75 mm · Thực phẩm', en: 'Large Pieces > 4.75 mm · Foodservice' },
    mobileMetric: { vi: 'Độ ẩm ≤ 5%', en: 'Moisture ≤ 5%' },
    rfqOptionValue: { vi: 'WS / LP (Tách đôi / Mảnh)', en: 'WS / LP (Splits / Pieces)' },
  },
];

export const PROCESSING_STEPS: ProcessingStep[] = [
  {
    stepNumber: '01',
    title: {
      vi: 'Phân cỡ & Hấp thủy nhiệt áp suất thấp',
      en: 'Calibrated Sizing & Low-Pressure Steaming',
    },
    description: {
      vi: 'Hạt điều thô được làm sạch tạp chất, phân cỡ theo đường kính và hấp hơi nước giúp tách dầu vỏ cứng tự nhiên mà không làm chín nhân bên trong.',
      en: 'Raw nuts are cleaned, calibrated by diameter, and gently steamed to soften the outer shell without cooking the inner kernel.',
    },
    mobileTitle: {
      vi: 'Phân cỡ & Hấp thủy nhiệt',
      en: 'Calibrated Sizing & Steaming',
    },
    mobileDescription: {
      vi: 'Hấp hơi nước áp suất thấp giúp tách dầu vỏ cứng mà không làm chín nhân.',
      en: 'Low-pressure steaming softens outer shells without cooking the kernel.',
    },
  },
  {
    stepNumber: '02',
    title: {
      vi: 'Cắt tách vỏ tự động độ chính xác cao',
      en: 'Precision Automated Shelling',
    },
    description: {
      vi: 'Hệ thống dao cắt tự động hiệu chỉnh theo từng cỡ hạt giúp đạt tỷ lệ nguyên hạt trên 92%, giảm tối đa vết xước cơ học.',
      en: 'Size-matched blades achieve over 92% whole-kernel recovery while minimizing mechanical bruising.',
    },
    mobileTitle: {
      vi: 'Cắt tách vỏ tự động',
      en: 'Automated Shelling',
    },
    mobileDescription: {
      vi: 'Hệ thống dao cắt hiệu chỉnh theo cỡ hạt, đạt tỷ lệ nguyên hạt trên 92%.',
      en: 'Size-matched blades achieve over 92% whole-kernel recovery.',
    },
  },
  {
    stepNumber: '03',
    title: {
      vi: 'Sấy hồi ẩm & Bóc vỏ lụa bằng khí nén',
      en: 'Controlled Drying & Pneumatic Peeling',
    },
    description: {
      vi: 'Sấy đối lưu nhiệt độ thấp giữ độ ẩm nhân ở mức 4.5%–5.0%, sau đó thổi khí nén tách vỏ lụa sạch mà không dùng hóa chất tẩy trắng.',
      en: 'Low-temperature convection drying stabilizes moisture at 4.5%–5.0%, followed by chemical-free compressed-air testa peeling.',
    },
    mobileTitle: {
      vi: 'Sấy hồi ẩm & Bóc vỏ lụa khí nén',
      en: 'Drying & Pneumatic Peeling',
    },
    mobileDescription: {
      vi: 'Giữ độ ẩm nhân 4.5%–5.0%, không dùng hóa chất tẩy trắng.',
      en: 'Stabilizes moisture at 4.5%–5.0% without chemical bleaches.',
    },
  },
  {
    stepNumber: '04',
    title: {
      vi: 'Tách màu quang học & Dò kim loại X-Ray',
      en: 'Multispectral Optical Sorting & X-Ray',
    },
    description: {
      vi: 'Camera đa phổ loại bỏ hạt sậm màu, vết đốm và đi qua máy dò kim loại, X-Ray đảm bảo an toàn thực phẩm tuyệt đối.',
      en: 'High-speed optical cameras remove discolored kernels before X-Ray and metal detection guarantee food safety.',
    },
    mobileTitle: {
      vi: 'Tách màu quang học & X-Ray',
      en: 'Optical Sorting & X-Ray',
    },
    mobileDescription: {
      vi: 'Camera đa phổ và máy dò kim loại X-Ray đảm bảo an toàn thực phẩm.',
      en: 'Optical cameras and X-Ray inspection guarantee food safety.',
    },
  },
  {
    stepNumber: '05',
    title: {
      vi: 'Rang thủ công hoặc đóng gói nhân sống',
      en: 'Dedicated Raw Export & Artisanal Roasting Lines',
    },
    description: {
      vi: 'Tùy đơn hàng B2B nhân sống hay B2C điều rang củi vỏ lụa, sản phẩm được xử lý theo quy trình riêng biệt chống nhiễm chéo.',
      en: 'Segregated lines prevent cross-contamination between bulk raw white kernels and wood-roasted gourmet retail batches.',
    },
    mobileTitle: {
      vi: 'Rang thủ công hoặc đóng nhân sống',
      en: 'Raw Export & Artisanal Roasting',
    },
    mobileDescription: {
      vi: 'Dây chuyền riêng biệt chống nhiễm chéo cho đơn hàng B2B và B2C.',
      en: 'Segregated lines for B2B bulk raw kernels and B2C gourmet batches.',
    },
  },
  {
    stepNumber: '06',
    title: {
      vi: 'Hút chân không nạp khí Nitơ bảo quản',
      en: 'Nitrogen-Flushed Vacuum Packaging',
    },
    description: {
      vi: 'Đóng gói túi PE/PA 22.68 kg hút chân không và bơm khí Nitơ thực phẩm giúp bảo quản độ giòn tươi lên đến 18 tháng.',
      en: 'Sealed in 22.68 kg barrier pouches with food-grade nitrogen to preserve crispness and freshness for up to 18 months.',
    },
    mobileTitle: {
      vi: 'Hút chân không nạp khí Nitơ',
      en: 'Nitrogen-Flushed Vacuum Packing',
    },
    mobileDescription: {
      vi: 'Bảo quản độ giòn tươi lên đến 18 tháng trong túi 22.68 kg.',
      en: 'Preserves crispness for up to 18 months in 22.68 kg barrier pouches.',
    },
  },
];

export const SHIPPING_CORRIDORS: ShippingCorridor[] = [
  {
    region: { vi: 'Châu Âu (EU)', en: 'Europe (EU)' },
    ports: 'Rotterdam · Hamburg · Antwerp',
    incoterms: 'FOB / CIF / DDP',
    transitTime: { vi: '28 – 34 ngày', en: '28 – 34 days' },
    tariffOrCompliance: { vi: '0% thuế (EVFTA EUR.1)', en: '0% duty (EVFTA EUR.1)' },
    tariffHighlight: true,
    mobileCompliance: { vi: '0% thuế EVFTA', en: '0% duty EVFTA' },
    mobileSummary: {
      vi: 'Rotterdam · Hamburg · FOB/CIF/DDP · 28–34 ngày',
      en: 'Rotterdam · Hamburg · FOB/CIF/DDP · 28–34 days',
    },
  },
  {
    region: { vi: 'Hoa Kỳ & Canada', en: 'North America' },
    ports: 'Los Angeles · New York · Vancouver',
    incoterms: 'FOB / CIF',
    transitTime: { vi: '20 – 29 ngày', en: '20 – 29 days' },
    tariffOrCompliance: { vi: 'FDA Registered · FSMA', en: 'FDA Registered · FSMA' },
    tariffHighlight: false,
    mobileCompliance: { vi: 'FDA · FSMA', en: 'FDA · FSMA' },
    mobileSummary: {
      vi: 'Los Angeles · New York · FOB/CIF · 20–29 ngày',
      en: 'Los Angeles · New York · FOB/CIF · 20–29 days',
    },
  },
  {
    region: { vi: 'Nhật Bản & Hàn Quốc', en: 'Japan & Korea' },
    ports: 'Tokyo · Yokohama · Busan',
    incoterms: 'FOB / CIF',
    transitTime: { vi: '7 – 10 ngày', en: '7 – 10 days' },
    tariffOrCompliance: { vi: '0% thuế (VJEPA / VKFTA)', en: '0% duty (VJEPA / VKFTA)' },
    tariffHighlight: true,
    mobileCompliance: { vi: '0% thuế VJEPA', en: '0% duty VJEPA' },
    mobileSummary: {
      vi: 'Tokyo · Busan · FOB/CIF · 7–10 ngày',
      en: 'Tokyo · Busan · FOB/CIF · 7–10 days',
    },
  },
  {
    region: { vi: 'Trung Đông (UAE)', en: 'Middle East (UAE)' },
    ports: 'Jebel Ali · Jeddah',
    incoterms: 'FOB / CIF',
    transitTime: { vi: '14 – 18 ngày', en: '14 – 18 days' },
    tariffOrCompliance: { vi: 'Chứng nhận Halal chuẩn GCC', en: 'GCC Halal Certified' },
    tariffHighlight: false,
    mobileCompliance: { vi: 'Halal GCC', en: 'GCC Halal' },
    mobileSummary: {
      vi: 'Jebel Ali · Jeddah · FOB/CIF · 14–18 ngày',
      en: 'Jebel Ali · Jeddah · FOB/CIF · 14–18 days',
    },
  },
];

export const CERTIFICATIONS: CertificationDetail[] = [
  {
    id: 'brcgs',
    title: 'BRCGS Food Safety',
    badge: { vi: 'Hạng AA', en: 'Grade AA' },
    description: {
      vi: 'Tiêu chuẩn toàn cầu về an toàn thực phẩm của Hiệp hội Bán lẻ Anh Quốc, đáp ứng chuỗi siêu thị Châu Âu.',
      en: 'Global Food Safety Initiative benchmark required by leading European and UK supermarket groups.',
    },
    shortMobile: { vi: 'Chuẩn bán lẻ Châu Âu', en: 'EU & UK retail standard' },
  },
  {
    id: 'haccp',
    title: 'HACCP & ISO 22000',
    badge: { vi: '2018', en: '2018' },
    description: {
      vi: 'Kiểm soát mối nguy và điểm tới hạn xuyên suốt từ tiếp nhận điều thô đến đóng gói hút chân không.',
      en: 'Continuous critical control point monitoring from raw nut intake through nitrogen-flushed packing.',
    },
    shortMobile: { vi: 'Kiểm soát điểm tới hạn', en: 'Critical control monitoring' },
  },
  {
    id: 'organic',
    title: 'USDA & EU Organic',
    badge: { vi: 'Hữu cơ', en: 'Organic' },
    description: {
      vi: 'Vùng trồng điều hữu cơ tách biệt tại Bù Đăng, không thuốc bảo vệ thực vật tổng hợp.',
      en: 'Dedicated organic buffer zones in Bu Dang cultivated without synthetic pesticides or chemical bleaches.',
    },
    shortMobile: { vi: 'Vùng trồng hữu cơ Bù Đăng', en: 'Bu Dang organic zones' },
  },
];
