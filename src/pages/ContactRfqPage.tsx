import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { IMAGES } from '../data/cashewData';
import type { Language, RfqPreset } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface ContactRfqPageProps {
  lang: Language;
  preset?: RfqPreset;
}

interface SubmittedRfq {
  refCode: string;
  companyName: string;
  email: string;
  grade: string;
  volume: string;
  incoterm: string;
  includeSample: boolean;
}

export function ContactRfqPage({ lang, preset }: ContactRfqPageProps) {
  const isVi = lang === 'vi';

  const gradeOptions = isVi
    ? [
        'W180 (King of Cashew)',
        'W240 (Nhân trắng lớn)',
        'W320 (Tiêu chuẩn xuất khẩu)',
        'WS / LP (Tách đôi / Mảnh)',
        'Điều rang muối vỏ lụa (OEM)',
      ]
    : [
        'W180 (King of Cashew)',
        'W240 (Large White Whole)',
        'W320 (Standard Export)',
        'WS / LP (Splits / Pieces)',
        'Wood-Roasted Skin-On (OEM)',
      ];

  const volumeOptions = isVi
    ? [
        '1 – 5 Tấn (LCL / Mẫu lớn)',
        '1x20ft Cont (~15.87 Tấn)',
        '1x40ft Cont (~25 Tấn)',
        'Hợp đồng năm (100+ Tấn)',
      ]
    : [
        '1 – 5 MT (LCL / Trial)',
        '1x20ft FCL (~15.87 MT)',
        '1x40ft FCL (~25 MT)',
        'Annual Contract (100+ MT)',
      ];

  const incotermOptions = isVi
    ? ['FOB Cảng Cát Lái / Cái Mép', 'CIF Cảng đích', 'DDP Kho người mua']
    : ['FOB Cat Lai / Cai Mep', 'CIF Destination Port', 'DDP Buyer Warehouse'];

  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [grade, setGrade] = useState(preset?.grade || gradeOptions[2]);
  const [volume, setVolume] = useState(volumeOptions[1]);
  const [incoterm, setIncoterm] = useState(incotermOptions[0]);
  const [notes, setNotes] = useState(preset?.note || '');
  const [includeSample, setIncludeSample] = useState(preset?.includeSample ?? true);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedRfq | null>(null);

  useEffect(() => {
    setGrade(preset?.grade && gradeOptions.includes(preset.grade) ? preset.grade : gradeOptions[2]);
    setVolume(volumeOptions[1]);
    setIncoterm(incotermOptions[0]);
    if (typeof preset?.includeSample === 'boolean') {
      setIncludeSample(preset.includeSample);
    }
    if (preset?.note) {
      setNotes(preset.note);
    }
  }, [lang, preset]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedCompany = companyName.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedCompany) {
      setFormError(
        isVi ? 'Vui lòng nhập tên doanh nghiệp hoặc đối tác nhập khẩu.' : 'Please enter your company or importer name.',
      );
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setFormError(
        isVi ? 'Vui lòng nhập địa chỉ email doanh nghiệp hợp lệ.' : 'Please enter a valid corporate email address.',
      );
      return;
    }

    setFormError(null);
    const refCode = `BPC-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmitted({
      refCode,
      companyName: trimmedCompany,
      email: trimmedEmail,
      grade,
      volume,
      incoterm,
      includeSample,
    });
  };

  return (
    <div className="flex-1 flex flex-col">
      <section className="max-w-7xl mx-auto w-full px-gutter-lg lg:px-page-margin py-gutter-xl lg:py-section-lg">
        <div className="grid grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          {/* Left Column (5 cols): Editorial Contact Info & Sample Kit */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
              <span className="font-label text-label-md uppercase text-gold-text">
                {isVi ? 'KẾT NỐI ĐỐI TÁC & ĐẶT MẪU' : 'TRADE INQUIRIES & SAMPLES'}
              </span>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                {isVi ? 'Yêu cầu báo giá xuất khẩu FOB / CIF' : 'Request an FOB / CIF Export Quotation'}
              </h1>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {isVi
                  ? 'Đội ngũ thương mại quốc tế của BinhPhuoc Cashew phản hồi báo giá Proforma Invoice và lịch tàu dự kiến trong vòng 24 giờ làm việc.'
                  : 'Our international trade team responds with a formal Proforma Invoice and vessel schedule within 24 business hours.'}
              </p>
            </div>

            <div className="border-t border-outline-variant pt-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-gold-text">
                  {isVi ? 'Nhà máy chế biến Bình Phước' : 'Binh Phuoc Processing Plant'}
                </span>
                <p className="font-body text-body-md text-on-surface">
                  {isVi
                    ? 'Lô B4, KCN Bắc Đồng Phú, Thị trấn Tân Phú, Huyện Đồng Phú, Tỉnh Bình Phước'
                    : 'Lot B4, Bac Dong Phu IP, Dong Phu District, Binh Phuoc Province, Vietnam'}
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-gold-text">
                  {isVi ? 'Văn phòng Thương mại Quốc tế' : 'Ho Chi Minh City Export Office'}
                </span>
                <p className="font-body text-body-md text-on-surface">
                  {isVi
                    ? 'Tầng 12, Tòa nhà Lim Tower 3, 29A Nguyễn Đình Chiểu, Quận 1, TP. Hồ Chí Minh'
                    : '12F Lim Tower 3, 29A Nguyen Dinh Chieu, District 1, Ho Chi Minh City'}
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-gold-text">
                  {isVi ? 'Kênh liên hệ trực tiếp' : 'Direct Trade Desk'}
                </span>
                <p className="font-body text-body-md text-on-surface">
                  export@binhphuoccashew.vn · <span className="tabular-nums">+84 271 388 9420</span>
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low border border-outline-variant rounded-sm p-gutter-md lg:p-gutter-lg flex items-center gap-gutter-md">
              <div className="w-20 h-20 lg:w-24 lg:h-24 shrink-0 rounded-sm overflow-hidden border border-outline-variant">
                <ResilientImage
                  src={IMAGES.giftPackaging}
                  alt={isVi ? 'Bộ mẫu thử 5 phẩm cấp hạt điều' : '5-grade DHL sample kit'}
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-sm text-on-surface">
                  {isVi ? 'Bộ mẫu kiểm định DHL' : 'DHL Sample Evaluation Kit'}
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {isVi
                    ? 'Miễn phí 500g mẫu W180, W240 & điều rang muối kèm COA cho đối tác nhập khẩu doanh nghiệp.'
                    : 'Complimentary 500g sample box of W180, W240 & roasted kernels with COA for qualified B2B buyers.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): B2B RFQ Form */}
          <div className="col-span-12 lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-sm p-gutter-lg lg:p-gutter-xl">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
              <div className="border-b border-outline-variant pb-gutter-md flex items-center justify-between gap-gutter-md">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {isVi ? 'Biểu mẫu Yêu cầu Báo giá (RFQ)' : 'Request for Quotation (RFQ)'}
                </h2>
                <span className="font-label text-label-md text-gold-text shrink-0">B2B & OEM</span>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-gutter-md bg-error/10 border border-error rounded-sm text-error font-body text-body-sm"
                >
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">
                    {isVi ? 'Tên doanh nghiệp / Đối tác' : 'Company / Importer Name'}
                  </span>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder={isVi ? 'Ví dụ: EuroNut Imports GmbH' : 'e.g., EuroNut Imports GmbH'}
                    className="w-full px-gutter-md py-3 bg-surface border border-outline-variant rounded-sm text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">
                    {isVi ? 'Email doanh nghiệp' : 'Corporate Email'}
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      aria-hidden="true"
                      className="w-4 h-4 absolute left-gutter-md text-on-surface-variant pointer-events-none"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="procurement@company.com"
                      inputMode="email"
                      className="w-full pl-11 pr-gutter-md py-3 bg-surface border border-outline-variant rounded-sm text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change"
                    />
                  </div>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">
                    {isVi ? 'Phẩm cấp quan tâm' : 'Cashew Grade'}
                  </span>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full px-gutter-md py-3 bg-surface border border-outline-variant rounded-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {gradeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">
                    {isVi ? 'Sản lượng dự kiến' : 'Order Volume'}
                  </span>
                  <select
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-full px-gutter-md py-3 bg-surface border border-outline-variant rounded-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {volumeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">
                    {isVi ? 'Điều kiện Incoterms' : 'Incoterms'}
                  </span>
                  <select
                    value={incoterm}
                    onChange={(e) => setIncoterm(e.target.value)}
                    className="w-full px-gutter-md py-3 bg-surface border border-outline-variant rounded-sm text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {incotermOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  {isVi ? 'Cảng đích & Yêu cầu đóng gói chi tiết' : 'Destination Port & Packaging Notes'}
                </span>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    isVi
                      ? 'Ví dụ: Cảng Rotterdam, đóng gói hút chân không 22.68 kg/thùng carton, cần kèm chứng nhận BRCGS và C/O EVFTA...'
                      : 'e.g., Port of Rotterdam, 22.68 kg vacuum cartons, require BRCGS certificate and EVFTA EUR.1...'
                  }
                  className="w-full px-gutter-md py-3 bg-surface border border-outline-variant rounded-sm text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm">
                <label className="inline-flex items-center gap-gutter-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSample}
                    onChange={(e) => setIncludeSample(e.target.checked)}
                    className="w-4 h-4 rounded-sm border-outline-variant text-primary accent-primary focus:ring-primary"
                  />
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {isVi
                      ? 'Đăng ký nhận kèm bộ mẫu kiểm định 500g'
                      : 'Include complimentary 500g evaluation sample kit'}
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 bg-primary text-on-primary rounded-sm border border-primary hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-lg">
                    {isVi ? 'Gửi yêu cầu báo giá' : 'Submit RFQ'}
                  </span>
                </button>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="p-gutter-md bg-secondary-container border border-secondary rounded-sm text-on-secondary-container flex flex-col gap-gutter-xs"
                >
                  <div className="flex items-center gap-gutter-sm font-label text-label-lg">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span>
                      {isVi
                        ? `Đã tiếp nhận yêu cầu (${submitted.refCode})`
                        : `Quotation request logged (${submitted.refCode})`}
                    </span>
                  </div>
                  <p className="font-body text-body-md">
                    {isVi
                      ? `Cảm ơn ${submitted.companyName}. Yêu cầu báo giá (${submitted.grade} · ${submitted.volume} · ${submitted.incoterm}) đã được chuyển tới Phòng Kinh doanh Quốc tế BinhPhuoc Cashew — chúng tôi sẽ phản hồi tới ${submitted.email} trong vòng 24 giờ.`
                      : `Thank you, ${submitted.companyName}. Your RFQ (${submitted.grade} · ${submitted.volume} · ${submitted.incoterm}) has been routed to BinhPhuoc Cashew’s International Trade Desk—we will reply to ${submitted.email} within 24 hours.`}
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
