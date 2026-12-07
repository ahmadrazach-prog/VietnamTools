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
import { CALCULATORS_META_EN, type CalculatorMetaEnPatch } from './calculatorsMetaEn';
import { CALCULATORS_META_EN_PART_2 } from './calculatorsMetaEnPart2';
import { CALCULATORS_META_EN_PART_3 } from './calculatorsMetaEnPart3';

const ALL_CALCULATORS_META_EN: Record<string, CalculatorMetaEnPatch> = {
  ...CALCULATORS_META_EN,
  ...CALCULATORS_META_EN_PART_2,
  ...CALCULATORS_META_EN_PART_3,
};

export interface UiDictionary {
  brandName: string;
  navQuickSearch: string;
  headerSearchLabel: string;
  headerSearchPlaceholder: string;
  headerSearchPopular: string;
  headerSearchResultsCount: (count: number) => string;
  headerSearchNoResults: (query: string) => string;
  navOpenMenu: string;
  navCloseMenu: string;
  navQuick11Tools: string;
  footerCopyright: string;
  footerDisclaimer: string;
  footerLanguageLabel: string;
  themeLabel: string;
  themeLight: string;
  themeDark: string;
  themeSwitchToDark: string;
  themeSwitchToLight: string;
  breadcrumbHome: string;
  homeHeroEyebrow: string;
  homeHeroTitle: string;
  homeHeroSubtitle: string;
  homeSearchLabel: string;
  homeSearchPlaceholder: string;
  homeSearchClear: string;
  homeRecentTitle: string;
  homeRecentSubtitle: string;
  homeRecentClear: string;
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
  shareHeading: string;
  shareSubtitle: string;
  shareCopyUrlBtn: string;
  shareUrlCopiedBtn: string;
  shareNativeBtn: string;
  shareZaloLabel: string;
  shareFacebookLabel: string;
  shareThreadsLabel: string;
  shareToastUrlCopied: string;
  shareToastShared: string;
}

export const UI_TRANSLATIONS: Record<AppLanguage, UiDictionary> = {
  vi: {
    brandName: 'Tính Nhanh VN',
    navQuickSearch: 'Tra cứu nhanh',
    headerSearchLabel: 'Tìm nhanh công cụ tính toán',
    headerSearchPlaceholder: 'Tìm công cụ: lương, thuế, ô tô, điện...',
    headerSearchPopular: 'Công cụ phổ biến nhất',
    headerSearchResultsCount: (count) => `${count} công cụ phù hợp`,
    headerSearchNoResults: (q) => `Không tìm thấy công cụ cho "${q}"`,
    navOpenMenu: 'Mở menu điều hướng',
    navCloseMenu: 'Đóng menu',
    navQuick11Tools: 'Truy cập nhanh 27 công cụ',
    footerCopyright:
      '© 2026 Tính Nhanh VN (swiftcalcvn.com) · Cổng 27 công cụ tính toán Tài chính, Thuế, BĐS, Ô tô, VietQR & Tiện ích chuẩn Việt Nam.',
    footerDisclaimer: 'Số liệu mang tính tham khảo nhanh theo văn bản quy định cập nhật năm 2026.',
    footerLanguageLabel: 'Ngôn ngữ hiển thị',
    themeLabel: 'Giao diện',
    themeLight: 'Sáng',
    themeDark: 'Tối',
    themeSwitchToDark: 'Chuyển sang chế độ tối',
    themeSwitchToLight: 'Chuyển sang chế độ sáng',
    breadcrumbHome: 'Trang chủ',
    homeHeroEyebrow: 'Hệ thống 27 công cụ tính toán online chuẩn Việt Nam 2026',
    homeHeroTitle: 'Công Cụ Tính Online Miễn Phí – Lương, Thuế, Tài Chính & Tiện Ích',
    homeHeroSubtitle:
      'Tính nhanh lương Gross–Net, thuế thu nhập cá nhân, bảo hiểm, khoản vay, tiền điện, bất động sản và nhiều công cụ hữu ích khác. Miễn phí, dễ sử dụng, kết quả nhanh chóng và chính xác.',
    homeSearchLabel: 'Tìm kiếm công cụ tính toán',
    homeSearchPlaceholder:
      'Tìm công cụ: lương gross net, tạo mã qr vietqr, ô tô lăn bánh, thuế nhà đất, taobao 1688, đọc số, tiết kiệm...',
    homeSearchClear: 'Xóa từ khóa tìm kiếm',
    homeRecentTitle: 'Công cụ vừa sử dụng',
    homeRecentSubtitle: 'Truy cập nhanh 3 công cụ bạn vừa mở gần nhất',
    homeRecentClear: 'Xóa lịch sử',
    homeBannerTitle: 'Quy định Thuế, Điện, Ô Tô, BĐS & Sàn TMĐT mới nhất 2026',
    homeBannerUpdated: 'Đã đồng bộ vào toàn bộ 27 công cụ tính toán · Cập nhật tháng 12/2026',
    homeFilterAll: 'Tất cả (20)',
    homeShowingCount: (shown, total) => `Hiển thị ${shown} / ${total} công cụ`,
    homeEmptyTitle: (q) => `Không tìm thấy công cụ phù hợp với từ khóa "${q}".`,
    homeEmptySubtitle:
      'Hãy thử tìm theo chủ đề như "lương", "vietqr", "ô tô", "nhà đất", "taobao", "tiết kiệm", "đọc số" hoặc "gpa".',
    homeEmptyResetBtn: 'Xem toàn bộ 27 công cụ',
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
    shareHeading: 'Chia sẻ kết quả & đường dẫn công cụ',
    shareSubtitle: 'Sao chép liên kết hoặc gửi nhanh qua Zalo, Facebook, Threads.',
    shareCopyUrlBtn: 'Sao chép liên kết',
    shareUrlCopiedBtn: 'Đã sao chép URL',
    shareNativeBtn: 'Chia sẻ nhanh',
    shareZaloLabel: 'Chia sẻ qua Zalo',
    shareFacebookLabel: 'Chia sẻ lên Facebook',
    shareThreadsLabel: 'Chia sẻ lên Threads',
    shareToastUrlCopied: 'Đã sao chép đường dẫn công cụ vào bộ nhớ tạm',
    shareToastShared: 'Đã mở hộp thoại chia sẻ',
  },
  en: {
    brandName: 'Tính Nhanh VN',
    navQuickSearch: 'Quick Search',
    headerSearchLabel: 'Search all calculators',
    headerSearchPlaceholder: 'Search tools: salary, tax, car, shopee...',
    headerSearchPopular: 'Popular calculators',
    headerSearchResultsCount: (count) =>
      `${count} matching ${count === 1 ? 'calculator' : 'calculators'}`,
    headerSearchNoResults: (q) => `No calculators found for "${q}"`,
    navOpenMenu: 'Open navigation menu',
    navCloseMenu: 'Close menu',
    navQuick11Tools: 'Quick access to all 27 tools',
    footerCopyright:
      '© 2026 Tính Nhanh VN (swiftcalcvn.com) · 20 Vietnam Finance, Tax, Real Estate, E-Commerce, VietQR & Daily Tools.',
    footerDisclaimer: 'Estimates follow updated 2026 Vietnamese statutory rules and platform fee schedules.',
    footerLanguageLabel: 'Display language',
    themeLabel: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSwitchToDark: 'Switch to dark mode',
    themeSwitchToLight: 'Switch to light mode',
    breadcrumbHome: 'Home',
    homeHeroEyebrow: '20 Fast Calculators & Utilities Updated for Vietnam 2026',
    homeHeroTitle: 'Vietnam Salary, Tax, Real Estate, Cars, E-Commerce & VietQR',
    homeHeroSubtitle:
      'Accurate to the last VND with transparent step-by-step breakdowns, zero sign-up required, and instant results on desktop and mobile.',
    homeSearchLabel: 'Search calculators',
    homeSearchPlaceholder:
      'Search: salary, vietqr bank qr, car price, real estate tax, taobao 1688, savings, gpa, number to words...',
    homeSearchClear: 'Clear search query',
    homeRecentTitle: 'Recent Calculators',
    homeRecentSubtitle: 'Quickly jump back to your last 3 visited calculators',
    homeRecentClear: 'Clear history',
    homeBannerTitle: 'Latest 2026 Vietnam Tax, Electricity, Auto, Property & E-Commerce Rules',
    homeBannerUpdated: 'Synced across all 27 calculators · Updated December 2026',
    homeFilterAll: 'All (20)',
    homeShowingCount: (shown, total) => `Showing ${shown} / ${total} tools`,
    homeEmptyTitle: (q) => `No tools matched "${q}".`,
    homeEmptySubtitle:
      'Try searching by topic such as "salary", "vietqr", "car", "real estate", "taobao", "savings", or "gpa".',
    homeEmptyResetBtn: 'View all 27 tools',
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
    shareHeading: 'Share Calculator & Result Link',
    shareSubtitle: 'Copy the result URL or share directly to Zalo, Facebook, and Threads.',
    shareCopyUrlBtn: 'Copy Result URL',
    shareUrlCopiedBtn: 'URL Copied',
    shareNativeBtn: 'Share',
    shareZaloLabel: 'Share on Zalo',
    shareFacebookLabel: 'Share on Facebook',
    shareThreadsLabel: 'Share on Threads',
    shareToastUrlCopied: 'Result URL copied to clipboard',
    shareToastShared: 'Share sheet opened',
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
    name: 'E-Commerce, Imports & Pricing',
    shortNavLabel: 'E-Commerce',
    description:
      'Calculate 2026 Shopee & TikTok Shop fees (1.5% tax, Affiliate, ROAS), Taobao/1688 China import landed costs, and stacked voucher discounts.',
    regulationTag: '2026 Marketplace Fees & China Imports',
  },
  'tai-chinh-ca-nhan': {
    name: 'Finance, Cars & Real Estate',
    shortNavLabel: 'Finance & Property',
    description:
      'Estimate bank loans, savings deposit interest, compound growth, 2026 Vietnam car on-the-road prices, and real estate transfer taxes & notary fees.',
    regulationTag: 'Banking · 2026 Cars & Property Tax',
  },
  'doi-song-hoc-tap': {
    name: 'Daily Utilities, Office & Education',
    shortNavLabel: 'Daily & Study',
    description:
      'EVN 5-tier electricity bills, Solar-to-Lunar UTC+7 converter, Vietnamese invoice words, pregnancy weeks, THPT & 4.0 University GPA, and Asia-Pacific BMI.',
    regulationTag: 'EVN 5-Tier · Circular 22 & Daily Tools',
  },
  'van-phong-tien-ich-so': {
    name: 'Office & Digital Utilities',
    shortNavLabel: 'Digital Tools',
    description:
      'Free EMVCo / NAPAS 247 VietQR bank transfer QR code generator with printable PNG payment cards, running 100% locally in your browser.',
    regulationTag: 'VietQR NAPAS 247 · Free Browser Tools',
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
      label: 'Ô Tô & Nhà Đất 2026',
      detail: 'Giá lăn bánh ô tô 12%/10%/0% EV · Thuế sang tên nhà đất 2% + 0,5%',
      slug: '/tinh-gia-lan-banh-o-to/',
    },
    {
      label: 'TMĐT & Nhập Hàng TQ',
      detail: 'Phí Shopee/TikTok 2026 · Giá vốn order Taobao/1688 về Việt Nam',
      slug: '/tinh-gia-nhap-hang-trung-quoc/',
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
      label: '2026 Cars & Real Estate',
      detail: 'Car on-the-road (12%/10%/0% EV) · Property transfer 2% + 0.5% + Notary',
      slug: '/tinh-gia-lan-banh-o-to/',
    },
    {
      label: 'E-Commerce & China Imports',
      detail: '2026 Shopee/TikTok fees · Taobao/1688 landed cost to Vietnam',
      slug: '/tinh-gia-nhap-hang-trung-quoc/',
    },
  ],
};

export const HOME_FAQS_EN: FaqItem[] = [
  {
    question: 'Are all 27 tools on Tính Nhanh VN updated for Vietnam 2026 rules?',
    answer:
      'Yes. Every calculation engine reflects 2026 Vietnamese statutory rules: 15.5M / 6.2M VND PIT deductions and 5-bracket tax schedule, EVN’s 5-tier electricity tariff effective 01/11/2026 (Decision 2892/QĐ-BCT), 2026 Shopee/TikTok Shop fees & 1.5% tax withholding, EMVCo/NAPAS 247 VietQR standard, Vietnam auto registration & property transfer taxes, and the 2024 Social Insurance Law.',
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
  const patch = ALL_CALCULATORS_META_EN[slug];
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
