import type { AppLanguage } from '../context/LanguageContext';
import {
  ALL_CALCULATORS,
  CALCULATOR_BY_SLUG,
  HOME_META,
  SILOS,
  type CalculatorMeta,
  type SiloId,
} from '../data/calculatorsRegistry';
import type { FaqItem, SiloDefinition } from '../data/silos';
import { CALCULATORS_META_EN } from './calculatorsMetaEn';

export interface UiDictionary {
  brandName: string;
  navQuickSearch: string;
  navOpenMenu: string;
  navCloseMenu: string;
  navQuick11Tools: string;
  footerCopyright: string;
  footerDisclaimer: string;
  footerLanguageLabel: string;
  breadcrumbHome: string;
  homeHeroEyebrow: string;
  homeHeroTitle: string;
  homeHeroSubtitle: string;
  homeSearchLabel: string;
  homeSearchPlaceholder: string;
  homeSearchClear: string;
  homeBannerTitle: string;
  homeBannerUpdated: string;
  homeFilterAll: string;
  homeShowingCount: (shown: number, total: number) => string;
  homeEmptyTitle: (query: string) => string;
  homeEmptySubtitle: string;
  homeEmptyResetBtn: string;
  homeCardCta: string;
  homeFaqHeading: string;
  toolbarSampleData: string;
  toolbarReset: string;
  toolbarCopyResult: string;
  toolbarCopied: string;
  toolbarToastSample: string;
  toolbarToastReset: string;
  toolbarToastCopied: string;
  toolbarToastCopyFail: string;
  breakdownDefaultTitle: string;
  breakdownColStep: string;
  breakdownColItem: string;
  breakdownColFormula: string;
  breakdownColValue: string;
  sectionFormula2026: string;
  sectionPracticalNotes: string;
  sectionWorkedExamples: string;
  sectionFaq: string;
  sectionRelatedTools: string;
  openToolCta: string;
}

export const UI_TRANSLATIONS: Record<AppLanguage, UiDictionary> = {
  vi: {
    brandName: 'Tính Nhanh VN',
    navQuickSearch: 'Tra cứu nhanh',
    navOpenMenu: 'Mở menu điều hướng',
    navCloseMenu: 'Đóng menu',
    navQuick11Tools: 'Truy cập nhanh 11 công cụ',
    footerCopyright: '© 2026 Tính Nhanh VN · Cổng công cụ tính toán Tài chính, Thuế & Tiện ích chuẩn Việt Nam.',
    footerDisclaimer: 'Số liệu mang tính tham khảo nhanh theo văn bản quy định cập nhật năm 2026.',
    footerLanguageLabel: 'Ngôn ngữ hiển thị',
    breadcrumbHome: 'Trang chủ',
    homeHeroEyebrow: 'Hệ thống 11 công cụ tính toán chuẩn quy định Việt Nam 2026',
    homeHeroTitle: 'Tính nhanh Lương, Thuế, Phí sàn TMĐT & Tiện ích đời sống',
    homeHeroSubtitle:
      'Chính xác từng đồng theo định dạng Việt Nam, diễn giải công thức từng bước rõ ràng, không cần đăng nhập và hoạt động tức thì trên mọi thiết bị.',
    homeSearchLabel: 'Tìm kiếm công cụ tính toán',
    homeSearchPlaceholder:
      'Tìm kiếm công cụ: lương gross net, thuế tncn, shopee, tiktok, điện 5 bậc, âm lịch, bmi...',
    homeSearchClear: 'Xóa từ khóa tìm kiếm',
    homeBannerTitle: 'Quy định Thuế, Điện & Sàn TMĐT mới nhất 2026',
    homeBannerUpdated: 'Đã đồng bộ vào toàn bộ công cụ tính toán · Cập nhật tháng 11/2026',
    homeFilterAll: 'Tất cả (11)',
    homeShowingCount: (shown, total) => `Hiển thị ${shown} / ${total} công cụ`,
    homeEmptyTitle: (q) => `Không tìm thấy công cụ phù hợp với từ khóa "${q}".`,
    homeEmptySubtitle:
      'Hãy thử tìm theo chủ đề như "lương", "thuế", "shopee", "vay", "tiền điện" hoặc "âm lịch".',
    homeEmptyResetBtn: 'Xem toàn bộ 11 công cụ',
    homeCardCta: 'Tính ngay',
    homeFaqHeading: 'Câu hỏi thường gặp về Tính Nhanh VN',
    toolbarSampleData: 'Dữ liệu mẫu',
    toolbarReset: 'Đặt lại',
    toolbarCopyResult: 'Sao chép kết quả',
    toolbarCopied: 'Đã sao chép',
    toolbarToastSample: 'Đã điền dữ liệu mẫu thực tế',
    toolbarToastReset: 'Đã đặt lại các thông số',
    toolbarToastCopied: 'Đã sao chép kết quả vào bộ nhớ tạm',
    toolbarToastCopyFail: 'Không thể tự động sao chép, vui lòng thử lại',
    breakdownDefaultTitle: 'Bảng diễn giải chi tiết từng bước',
    breakdownColStep: 'Bước',
    breakdownColItem: 'Khoản mục',
    breakdownColFormula: 'Cách tính / Diễn giải',
    breakdownColValue: 'Giá trị',
    sectionFormula2026: 'Công thức & Quy định áp dụng năm 2026',
    sectionPracticalNotes: 'Lưu ý áp dụng thực tế',
    sectionWorkedExamples: '3 Ví dụ tính toán thực tế',
    sectionFaq: 'Câu hỏi thường gặp',
    sectionRelatedTools: 'Công cụ liên quan',
    openToolCta: 'Mở công cụ',
  },
  en: {
    brandName: 'Tính Nhanh VN',
    navQuickSearch: 'Quick Search',
    navOpenMenu: 'Open navigation menu',
    navCloseMenu: 'Close menu',
    navQuick11Tools: 'Quick access to all 11 calculators',
    footerCopyright: '© 2026 Tính Nhanh VN · Vietnam Finance, Tax, E-Commerce & Everyday Utility Portal.',
    footerDisclaimer: 'Estimates follow updated 2026 Vietnamese statutory rules and platform fee schedules.',
    footerLanguageLabel: 'Display language',
    breadcrumbHome: 'Home',
    homeHeroEyebrow: '11 Fast Calculators Updated for Vietnam 2026 Rules',
    homeHeroTitle: 'Vietnam Salary, Tax, E-Commerce Fees & Everyday Calculators',
    homeHeroSubtitle:
      'Accurate to the last VND with transparent step-by-step breakdowns, zero sign-up required, and instant results on desktop and mobile.',
    homeSearchLabel: 'Search calculators',
    homeSearchPlaceholder:
      'Search calculators: salary gross net, pit tax, shopee, tiktok, evn electricity, lunar date, bmi...',
    homeSearchClear: 'Clear search query',
    homeBannerTitle: 'Latest 2026 Vietnam Tax, Electricity & E-Commerce Rules',
    homeBannerUpdated: 'Synced across all 11 calculators · Updated November 2026',
    homeFilterAll: 'All (11)',
    homeShowingCount: (shown, total) => `Showing ${shown} / ${total} calculators`,
    homeEmptyTitle: (q) => `No calculators matched "${q}".`,
    homeEmptySubtitle:
      'Try searching by topic such as "salary", "tax", "shopee", "loan", "electricity", or "lunar".',
    homeEmptyResetBtn: 'View all 11 calculators',
    homeCardCta: 'Calculate',
    homeFaqHeading: 'Frequently Asked Questions about Tính Nhanh VN',
    toolbarSampleData: 'Sample Data',
    toolbarReset: 'Reset',
    toolbarCopyResult: 'Copy Result',
    toolbarCopied: 'Copied!',
    toolbarToastSample: 'Loaded realistic sample data',
    toolbarToastReset: 'Reset all inputs',
    toolbarToastCopied: 'Copied!',
    toolbarToastCopyFail: 'Could not copy automatically — please try again',
    breakdownDefaultTitle: 'Step-by-Step Breakdown',
    breakdownColStep: 'Step',
    breakdownColItem: 'Line Item',
    breakdownColFormula: 'Formula / Notes',
    breakdownColValue: 'Value',
    sectionFormula2026: '2026 Formula & Statutory Rules',
    sectionPracticalNotes: 'Practical Notes',
    sectionWorkedExamples: '3 Real-World Worked Examples',
    sectionFaq: 'Frequently Asked Questions',
    sectionRelatedTools: 'Related Calculators',
    openToolCta: 'Open calculator',
  },
};

export const SILOS_EN: Record<SiloId, Omit<SiloDefinition, 'id'>> = {
  'luong-thue-bhxh': {
    name: 'Salary, Tax & Social Insurance',
    shortNavLabel: 'Salary & Tax',
    description:
      'Convert Gross to Net salary, break down 2026 5-bracket PIT (15.5M / 6.2M deductions), and estimate lump-sum BHXH under the 2024 Social Insurance Law.',
    regulationTag: '2026 Tax Rules & 2024 BHXH Law',
  },
  'san-tmdt': {
    name: 'Shopee & TikTok Shop Fees',
    shortNavLabel: 'E-Commerce',
    description:
      'Calculate fixed category fees, 6% payment/transaction fees, 3,000 VND order fees, 1.5% tax withholding, Creator Affiliate %, and Break-even ROAS.',
    regulationTag: '2026 Marketplace Fees & 1.5% Tax',
  },
  'tai-chinh-ca-nhan': {
    name: 'Personal Finance & Loans',
    shortNavLabel: 'Finance',
    description:
      'Compare reducing balance vs. flat-rate bank loans with monthly amortization schedules and plan long-term savings with compound interest.',
    regulationTag: 'Amortization & Yearly Growth',
  },
  'doi-song-hoc-tap': {
    name: 'Daily Utilities, Exams & Health',
    shortNavLabel: 'Daily Tools',
    description:
      'Estimate EVN 5-tier electricity bills (effective 01/11/2026), convert Gregorian to Vietnamese Lunar dates (UTC+7), calculate THPT scores, and check Asia-Pacific BMI.',
    regulationTag: 'EVN 5-Tier (QĐ 2892) & MOET Rules',
  },
};

export const HOME_HIGHLIGHTS_2026: Record<
  AppLanguage,
  { label: string; detail: string; slug: string }[]
> = {
  vi: [
    {
      label: 'Thuế TNCN 2026',
      detail: 'Giảm trừ 15,5 triệu / 6,2 triệu · Biểu lũy tiến 5 bậc (5%–35%)',
      slug: '/tinh-thue-thu-nhap-ca-nhan/',
    },
    {
      label: 'Tiền điện EVN 5 bậc',
      detail: 'QĐ 2892/QĐ-BCT từ 01/11/2026 · Bậc 1 mở rộng 0–100 kWh (1.901 đ)',
      slug: '/tinh-tien-dien-sinh-hoat/',
    },
    {
      label: 'Sàn Shopee & TikTok',
      detail: 'Phí thanh toán 6% · Hạ tầng 3.000 ₫/đơn · Khấu trừ thuế 1,5%',
      slug: '/tinh-phi-ban-hang-shopee/',
    },
    {
      label: 'Luật BHXH 2024',
      detail: 'Tính BHXH 1 lần đa giai đoạn · Quy tắc làm tròn tháng lẻ chuẩn',
      slug: '/tinh-bao-hiem-xa-hoi-1-lan/',
    },
  ],
  en: [
    {
      label: '2026 Personal Income Tax',
      detail: '15.5M / 6.2M VND deductions · 5 progressive brackets (5%–35%)',
      slug: '/tinh-thue-thu-nhap-ca-nhan/',
    },
    {
      label: 'EVN 5-Tier Electricity',
      detail: 'Decision 2892/QĐ-BCT from 01/11/2026 · Tier 1 expanded 0–100 kWh',
      slug: '/tinh-tien-dien-sinh-hoat/',
    },
    {
      label: 'Shopee & TikTok Shop',
      detail: '6% payment fee · 3,000 VND order fee · 1.5% tax withholding',
      slug: '/tinh-phi-ban-hang-shopee/',
    },
    {
      label: '2024 Social Insurance Law',
      detail: 'Multi-period BHXH 1-time estimator · Statutory odd-month rounding',
      slug: '/tinh-bao-hiem-xa-hoi-1-lan/',
    },
  ],
};

export const HOME_FAQS_EN: FaqItem[] = [
  {
    question: 'Are all calculators on Tính Nhanh VN updated for Vietnam 2026 rules?',
    answer:
      'Yes. Every calculation engine reflects 2026 Vietnamese statutory rules: 15.5M / 6.2M VND PIT deductions and the 5-bracket tax schedule, EVN’s new 5-tier electricity tariff effective 01/11/2026 (Decision 2892/QĐ-BCT), 2026 Shopee/TikTok Shop fee & 1.5% tax withholding structures, and the 2024 Social Insurance Law.',
  },
  {
    question: 'Is any salary, store, or personal data I enter uploaded to a server?',
    answer:
      'No. All calculations run 100% locally in your browser with instant updates, ensuring complete privacy for your income, store revenue, and personal metrics.',
  },
  {
    question: 'Can I copy calculation summaries to share or save for reference?',
    answer:
      'Yes. Every calculator includes a "Copy Result" button that copies a clean summary of key outputs alongside the full step-by-step breakdown.',
  },
];

export function getLocalizedSilos(lang: AppLanguage): SiloDefinition[] {
  if (lang === 'vi') return SILOS;
  return SILOS.map((s) => ({
    id: s.id,
    ...SILOS_EN[s.id],
  }));
}

export function getLocalizedSiloById(id: SiloId, lang: AppLanguage): SiloDefinition {
  const base = SILOS.find((s) => s.id === id) ?? SILOS[0];
  if (lang === 'vi') return base;
  return { id: base.id, ...SILOS_EN[base.id] };
}

export function getLocalizedCalculatorMeta(slug: string, lang: AppLanguage): CalculatorMeta {
  const base = CALCULATOR_BY_SLUG[slug];
  if (!base || lang === 'vi') return base;
  const patch = CALCULATORS_META_EN[slug];
  if (!patch) return base;
  return {
    ...base,
    ...patch,
  };
}

export function getLocalizedAllCalculators(lang: AppLanguage): CalculatorMeta[] {
  if (lang === 'vi') return ALL_CALCULATORS;
  return ALL_CALCULATORS.map((calc) => getLocalizedCalculatorMeta(calc.slug, 'en'));
}

export function getLocalizedHomeFaqs(lang: AppLanguage): FaqItem[] {
  return lang === 'en' ? HOME_FAQS_EN : HOME_META.faqs;
}
