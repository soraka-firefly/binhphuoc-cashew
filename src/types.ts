export type Language = 'vi' | 'en';

export type PageId = 'home' | 'products' | 'process' | 'export' | 'contact';

export type ProductTab = 'b2b' | 'b2c';

export type RfqPreset = {
  grade?: string;
  includeSample?: boolean;
  note?: string;
};

export interface AfiGradeRow {
  gradeCode: string;
  gradeLabel: { vi: string; en: string };
  profile: { vi: string; en: string };
  countPerLb: { vi: string; en: string };
  maxMoisture: string;
  maxBroken: string;
  packaging: { vi: string; en: string };
  mobileSummary: { vi: string; en: string };
  mobileMetric: { vi: string; en: string };
  rfqOptionValue: { vi: string; en: string };
}

export interface ShippingCorridor {
  region: { vi: string; en: string };
  ports: string;
  incoterms: string;
  transitTime: { vi: string; en: string };
  tariffOrCompliance: { vi: string; en: string };
  tariffHighlight: boolean;
  mobileCompliance: { vi: string; en: string };
  mobileSummary: { vi: string; en: string };
}

export interface CertificationDetail {
  id: string;
  title: string;
  badge: { vi: string; en: string };
  description: { vi: string; en: string };
  shortMobile: { vi: string; en: string };
}

export interface ProcessingStep {
  stepNumber: string;
  title: { vi: string; en: string };
  description: { vi: string; en: string };
  mobileTitle: { vi: string; en: string };
  mobileDescription: { vi: string; en: string };
}
