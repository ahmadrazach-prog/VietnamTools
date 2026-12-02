import { BRAND_NAME, CONTACT_EMAIL, SITE_URL } from '../config/siteConfig';
import type { SiloId } from '../data/silos';

export type SeoRouteKind = 'home' | 'tool' | 'trust';

export type SchemaApplicationCategory =
  | 'FinanceApplication'
  | 'BusinessApplication'
  | 'UtilitiesApplication'
  | 'EducationalApplication'
  | 'HealthApplication';

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoHowToStep {
  name: string;
  text: string;
}

export interface SeoBreadcrumbItem {
  name: string;
  nameEn: string;
  path: string;
  hash?: string;
}

export interface RouteSeoConfig {
  path: string;
  kind: SeoRouteKind;
  siloId?: SiloId;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  keywords: string[];
  h1: string;
  h1En: string;
  ogType: 'website' | 'article';
  applicationCategory?: SchemaApplicationCategory;
  schemaPageType?: 'WebPage' | 'AboutPage' | 'ContactPage';
  howToName?: string;
  howToDescription?: string;
  howToTotalTime?: string;
  steps: SeoHowToStep[];
  faqs: SeoFaqItem[];
  breadcrumbs: SeoBreadcrumbItem[];
  priority: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
}

export const SEO_SITE_NAME = BRAND_NAME;
export const SEO_DEFAULT_DOMAIN = SITE_URL;
export const SEO_LOCALE = 'vi_VN';

const SILO_BREADCRUMB: Record<SiloId, { name: string; nameEn: string }> = {
  'luong-thue-bhxh': {
    name: 'Lương, Thuế & BHXH',
    nameEn: 'Salary, Tax & Social Insurance',
  },
  'san-tmdt': {
    name: 'Sàn TMĐT & Nhập Hàng',
    nameEn: 'E-Commerce & Imports',
  },
  'tai-chinh-ca-nhan': {
    name: 'Tài Chính & Bất Động Sản',
    nameEn: 'Finance & Real Estate',
  },
  'doi-song-hoc-tap': {
    name: 'Đời Sống & Học Tập',
    nameEn: 'Daily & Education',
  },
  'van-phong-tien-ich-so': {
    name: 'Văn Phòng & Tiện Ích Số',
    nameEn: 'Office & Digital Utilities',
  },
};

function toolBreadcrumbs(
  siloId: SiloId,
  shortVi: string,
  shortEn: string,
  path: string
): SeoBreadcrumbItem[] {
  const silo = SILO_BREADCRUMB[siloId];
  return [
    { name: 'Trang chủ', nameEn: 'Home', path: '/' },
    { name: silo.name, nameEn: silo.nameEn, path: '/', hash: `silo-${siloId}` },
    { name: shortVi, nameEn: shortEn, path },
  ];
}

function trustBreadcrumbs(shortVi: string, shortEn: string, path: string): SeoBreadcrumbItem[] {
  return [
    { name: 'Trang chủ', nameEn: 'Home', path: '/' },
    { name: shortVi, nameEn: shortEn, path },
  ];
}

/**
 * Centralized SEO configuration for all 32 routes of Tính Nhanh VN:
 * - 1 Homepage ('/')
 * - 27 Calculator & Utility Tools
 * - 4 Trust / Legal Pages ('/gioi-thieu/', '/chinh-sach-bao-mat/', '/dieu-khoan-su-dung/', '/lien-he/')
 */
export const SEO_CONFIG: Record<string, RouteSeoConfig> = {
  // ===========================================================================
  // 1. HOMEPAGE (1 route)
  // ===========================================================================
  '/': {
    path: '/',
    kind: 'home',
    title: 'Công Cụ Tính Online – Lương, Thuế, Tài Chính & Tiện Ích | Tính Nhanh VN',
    titleEn: 'Free Online Calculators – Salary, Tax & Finance | SwiftCalc VN',
    description:
      'Tính nhanh lương Gross–Net, thuế TNCN, bảo hiểm, vay ngân hàng, điện, giá ô tô và nhiều tiện ích online miễn phí. Kết quả nhanh, chính xác, dễ sử dụng.',
    descriptionEn:
      'Calculate salaries, income tax, loans, electricity costs, car expenses, and more with free online calculators. Fast, simple, and easy-to-use tools from SwiftCalc VN.',
    keywords: [
      'tinh nhanh vn',
      'cong cu tinh toan online',
      'tinh luong gross net 2026',
      'tinh thue tncn 2026',
      'tinh phi shopee tiktok shop',
      'tinh tien dien evn 5 bac',
      'tao ma qr vietqr',
      'tinh gia lan banh o to 2026',
      'vietnam calculators',
    ],
    h1: 'Công Cụ Tính Online Miễn Phí – Lương, Thuế, Tài Chính & Tiện Ích',
    h1En: 'Tính Nhanh VN – Vietnam 2026 Calculators & Digital Utilities Hub',
    ogType: 'website',
    applicationCategory: 'FinanceApplication',
    steps: [
      {
        name: 'Tìm hoặc chọn nhóm công cụ cần tính',
        text: 'Dùng thanh tìm kiếm nhanh trên đầu trang hoặc chọn 1 trong 5 nhóm danh mục (Lương & Thuế, Sàn TMĐT, Tài Chính & BĐS, Đời Sống & Học Tập, Tiện Ích Số).',
      },
      {
        name: 'Nhập số liệu thực tế của bạn',
        text: 'Điền mức lương, doanh thu, diện tích, ngày sinh hoặc số tài khoản vào biểu mẫu theo định dạng chuẩn Việt Nam.',
      },
      {
        name: 'Xem bảng diễn giải từng bước và sao chép kết quả',
        text: 'Kiểm tra ngay kết quả chi tiết từng bậc, công thức pháp lý áp dụng năm 2026 và bấm Sao chép hoặc Chia sẻ liên kết.',
      },
    ],
    faqs: [
      {
        question: 'Các công cụ trên Tính Nhanh VN có cập nhật theo quy định Việt Nam năm 2026 không?',
        answer:
          'Có. Toàn bộ 27 công cụ được cập nhật theo mốc áp dụng năm 2026: giảm trừ gia cảnh 15,5 triệu/6,2 triệu và biểu thuế TNCN 5 bậc mới, biểu giá điện EVN 5 bậc theo QĐ 2892/QĐ-BCT, biểu phí sàn Shopee/TikTok Shop kèm thuế 1,5%, lệ phí trước bạ & biển số ô tô theo TT 155/2025/TT-BTC và Luật BHXH 2024.',
      },
      {
        question: 'Dữ liệu tôi nhập vào các bảng tính có bị lưu trên máy chủ không?',
        answer:
          'Không. Mọi phép tính, chuyển đổi văn bản, tạo mã VietQR và sinh mật khẩu đều chạy 100% trực tiếp trên trình duyệt của bạn để đảm bảo tốc độ tức thì và quyền riêng tư tuyệt đối.',
      },
      {
        question: 'Tôi có cần đăng ký tài khoản hay trả phí khi sử dụng Tính Nhanh VN không?',
        answer:
          'Hoàn toàn miễn phí và không cần đăng nhập. Bạn có thể sử dụng không giới hạn tất cả 27 công cụ trên điện thoại và máy tính.',
      },
    ],
    breadcrumbs: [{ name: 'Trang chủ', nameEn: 'Home', path: '/' }],
    priority: '1.0',
    changefreq: 'weekly',
  },

  // ===========================================================================
  // 2. SILO 1: LƯƠNG, THUẾ & BHXH (3 tools)
  // ===========================================================================
  '/tinh-luong-gross-sang-net/': {
    path: '/tinh-luong-gross-sang-net/',
    kind: 'tool',
    siloId: 'luong-thue-bhxh',
    title: 'Tính Lương Gross Sang Net 2026 – Giảm Trừ 15,5Tr & 5 Bậc Thuế',
    titleEn: 'Vietnam Gross to Net Salary Calculator 2026 – Tính Nhanh VN',
    description:
      'Quy đổi lương Gross sang Net và Net sang Gross chuẩn 2026 với giảm trừ 15,5 triệu/6,2 triệu, biểu thuế TNCN 5 bậc, BHXH 10,5% và chi phí doanh nghiệp.',
    descriptionEn:
      'Convert Gross to Net and Net to Gross salary in Vietnam for 2026 with 15.5M/6.2M deductions, 5-bracket PIT, 10.5% insurance, and employer cost breakdown.',
    keywords: [
      'tinh luong gross sang net',
      'tinh luong net sang gross',
      'luong gross net 2026',
      'giam tru gia canh 15.5 trieu',
      'bieu thue 5 bac 2026',
      'bhxh 10.5%',
      'gross to net vietnam',
    ],
    h1: 'Công Cụ Tính Lương Gross Sang Net & Net Sang Gross 2026',
    h1En: 'Vietnam 2026 Gross to Net & Net to Gross Salary Calculator',
    ogType: 'website',
    applicationCategory: 'FinanceApplication',
    howToName: 'Cách tính lương Gross sang Net chuẩn Việt Nam 2026',
    howToDescription:
      'Hướng dẫn quy đổi lương Gross sang Net chính xác từng đồng theo mức giảm trừ gia cảnh 15,5 triệu và biểu thuế 5 bậc mới 2026.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Chọn chiều quy đổi Gross → Net hoặc Net → Gross',
        text: 'Nhấn chọn chế độ chuyển đổi phù hợp với mức lương ghi trên hợp đồng hoặc thư mời nhận việc.',
      },
      {
        name: 'Nhập mức thu nhập tháng và mức lương đóng bảo hiểm',
        text: 'Điền tổng thu nhập VNĐ, chọn đóng bảo hiểm trên lương chính thức hoặc mức cố định và chọn Vùng lương tối thiểu (I–IV).',
      },
      {
        name: 'Nhập số người phụ thuộc để tính giảm trừ gia cảnh',
        text: 'Hệ thống tự động trừ 15,5 triệu/tháng cho bản thân và 6,2 triệu/tháng cho mỗi người phụ thuộc.',
      },
      {
        name: 'Kiểm tra lương thực nhận và bảng chi phí doanh nghiệp',
        text: 'Xem chi tiết khấu trừ BHXH (8%), BHYT (1,5%), BHTN (1%), thuế TNCN 5 bậc và tổng chi phí người sử dụng lao động trả.',
      },
    ],
    faqs: [
      {
        question: 'Mức giảm trừ gia cảnh khi tính lương Gross sang Net năm 2026 là bao nhiêu?',
        answer:
          'Từ năm 2026, mức giảm trừ gia cảnh áp dụng là 15.500.000 ₫/tháng cho bản thân người nộp thuế và 6.200.000 ₫/tháng cho mỗi người phụ thuộc đăng ký hợp lệ.',
      },
      {
        question: 'Người lao động phải trích đóng bao nhiêu phần trăm bảo hiểm bắt buộc?',
        answer:
          'Người lao động trích đóng tổng cộng 10,5% trên tiền lương đóng bảo hiểm (gồm 8% BHXH, 1,5% BHYT và 1% BHTN), áp trần đóng BHXH/BHYT theo 20 lần mức tham chiếu và BHTN theo 20 lần lương tối thiểu vùng.',
      },
      {
        question: 'Lương Gross hay lương Net có lợi hơn khi đàm phán việc làm?',
        answer:
          'Nếu doanh nghiệp đóng bảo hiểm đúng trên toàn bộ thu nhập thực tế thì hai mức tương đương nhau. Tuy nhiên thỏa thuận theo lương Gross thường minh bạch hơn về quyền lợi BHXH, thai sản, thưởng tháng 13 và quyết toán thuế cuối năm.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'luong-thue-bhxh',
      'Tính Lương Gross – Net 2026',
      'Gross – Net Salary 2026',
      '/tinh-luong-gross-sang-net/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-thue-thu-nhap-ca-nhan/': {
    path: '/tinh-thue-thu-nhap-ca-nhan/',
    kind: 'tool',
    siloId: 'luong-thue-bhxh',
    title: 'Tính Thuế Thu Nhập Cá Nhân 2026 – Biểu Lũy Tiến 5 Bậc Mới',
    titleEn: 'Vietnam Personal Income Tax (PIT) Calculator 2026 – 5 Brackets',
    description:
      'Tính thuế TNCN theo tháng và năm chuẩn 2026: giảm trừ bản thân 15,5 triệu, người phụ thuộc 6,2 triệu, tự động tách chi tiết từng bậc thuế lũy tiến 5%–35%.',
    descriptionEn:
      'Calculate monthly & annual Vietnam Personal Income Tax (PIT) for 2026 with 15.5M/6.2M deductions and 5 progressive tax brackets (5%–35%).',
    keywords: [
      'tinh thue thu nhap ca nhan',
      'tinh thue tncn 2026',
      'bieu thue luy tien 5 bac',
      'giam tru nguoi phu thuoc 6.2 trieu',
      'quyet toan thue tncn',
      'vietnam pit calculator 2026',
    ],
    h1: 'Công Cụ Tính Thuế Thu Nhập Cá Nhân (TNCN) 2026 Biểu 5 Bậc',
    h1En: 'Vietnam 2026 Personal Income Tax (PIT) 5-Bracket Calculator',
    ogType: 'website',
    applicationCategory: 'FinanceApplication',
    howToName: 'Cách tính thuế thu nhập cá nhân biểu 5 bậc năm 2026',
    howToDescription:
      'Xác định thu nhập tính thuế và số thuế TNCN phải nộp từng bậc theo biểu lũy tiến 5 bậc mới nhất 2026.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập tổng thu nhập chịu thuế tháng',
        text: 'Điền tổng lương, thưởng chịu thuế và các khoản phụ cấp không được miễn thuế trong tháng.',
      },
      {
        name: 'Nhập bảo hiểm bắt buộc và số người phụ thuộc',
        text: 'Điền tiền đóng BHXH/BHYT/BHTN (hoặc để máy tự tính 10,5%) cùng số lượng người phụ thuộc và đóng góp từ thiện nếu có.',
      },
      {
        name: 'Xem bảng phân tách 5 bậc thuế lũy tiến',
        text: 'Hệ thống hiển thị thu nhập tính thuế, tiền thuế ở từng bậc (5%, 10%, 20%, 30%, 35%) và thuế suất hiệu dụng thực tế.',
      },
    ],
    faqs: [
      {
        question: 'Thu nhập bao nhiêu một tháng thì bắt đầu phải đóng thuế TNCN năm 2026?',
        answer:
          'Với người không có người phụ thuộc, sau khi trừ bảo hiểm bắt buộc 10,5%, thu nhập từ khoảng 17,32 triệu ₫/tháng (tương đương thu nhập sau bảo hiểm vượt 15,5 triệu ₫) mới bắt đầu phát sinh thuế TNCN ở bậc 1 (5%).',
      },
      {
        question: 'Biểu thuế TNCN 5 bậc mới năm 2026 gồm những mức thuế suất nào?',
        answer:
          'Biểu thuế rút gọn còn 5 bậc với các thuế suất 5% (đến 10 triệu), 10% (10–30 triệu), 20% (30–60 triệu), 30% (60–100 triệu) và 35% (trên 100 triệu đồng thu nhập tính thuế/tháng).',
      },
      {
        question: 'Những khoản phụ cấp nào thường được miễn khi tính thuế TNCN?',
        answer:
          'Các khoản phổ biến được miễn (trong hạn mức quy định) gồm tiền ăn giữa ca, phụ cấp điện thoại/trang phục theo quy chế công ty, tiền làm thêm giờ phần chênh lệch cao hơn ngày thường và các khoản trợ cấp BHXH.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'luong-thue-bhxh',
      'Tính Thuế TNCN 2026',
      'Personal Income Tax 2026',
      '/tinh-thue-thu-nhap-ca-nhan/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-bao-hiem-xa-hoi-1-lan/': {
    path: '/tinh-bao-hiem-xa-hoi-1-lan/',
    kind: 'tool',
    siloId: 'luong-thue-bhxh',
    title: 'Tính Bảo Hiểm Xã Hội (BHXH) 1 Lần 2026 – Hệ Số Trượt Giá Mới',
    titleEn: 'Vietnam Lump-Sum Social Insurance (BHXH 1-Time) Calculator 2026',
    description:
      'Tính tiền rút BHXH 1 lần chuẩn Luật BHXH 2024: tự động nhân hệ số trượt giá từng năm, tách giai đoạn trước/từ 2014 (1,5 và 2 tháng) và làm tròn tháng lẻ.',
    descriptionEn:
      'Estimate Vietnam lump-sum social insurance (BHXH) payout under the 2024 Law with CPI adjustment factors, pre/post-2014 multipliers, and month rounding.',
    keywords: [
      'tinh bhxh 1 lan',
      'tinh bao hiem xa hoi 1 lan 2026',
      'he so truot gia bhxh 2026',
      'luat bhxh 2024 rut 1 lan',
      'cach tinh tien bhxh 1 lan',
      'vietnam bhxh lump sum',
    ],
    h1: 'Công Cụ Tính Tiền Bảo Hiểm Xã Hội (BHXH) 1 Lần Chuẩn 2026',
    h1En: 'Vietnam Lump-Sum Social Insurance (BHXH) Calculator 2026',
    ogType: 'website',
    applicationCategory: 'FinanceApplication',
    howToName: 'Cách tính tiền rút BHXH 1 lần có hệ số trượt giá 2026',
    howToDescription:
      'Nhập các giai đoạn đóng BHXH theo sổ hoặc ứng dụng VssID để tính mức bình quân tiền lương (Mbqtl) và tổng tiền nhận 1 lần.',
    howToTotalTime: 'PT2M',
    steps: [
      {
        name: 'Thêm các giai đoạn đóng BHXH từ ứng dụng VssID',
        text: 'Nhập tháng/năm bắt đầu, tháng/năm kết thúc và mức lương đóng BHXH của từng giai đoạn tham gia.',
      },
      {
        name: 'Hệ thống áp dụng hệ số trượt giá từng năm',
        text: 'Mỗi giai đoạn được nhân tự động với hệ số điều chỉnh tiền lương (trượt giá) tương ứng để tính mức bình quân Mbqtl.',
      },
      {
        name: 'Xem số năm quy đổi trước 2014 và từ 2014 trở đi',
        text: 'Số năm trước 2014 nhân 1,5 tháng Mbqtl, từ 2014 trở đi nhân 2 tháng Mbqtl (tháng lẻ 1–6 tính 0,5 năm; 7–11 tính 1 năm).',
      },
    ],
    faqs: [
      {
        question: 'Theo Luật BHXH 2024, ai vẫn được rút BHXH 1 lần từ năm 2026?',
        answer:
          'Người lao động đã tham gia BHXH trước ngày 01/07/2025, sau 12 tháng không thuộc diện đóng BHXH bắt buộc/tự nguyện và chưa đủ 20 năm đóng vẫn được quyền đề nghị hưởng BHXH 1 lần.',
      },
      {
        question: 'Tháng lẻ khi đóng BHXH được làm tròn như thế nào?',
        answer:
          'Giai đoạn đóng có tháng lẻ từ 1 đến 6 tháng được tính tròn là 0,5 năm; từ 7 đến 11 tháng được tính tròn là 1 năm. Nếu chỉ có tháng lẻ trước 2014 thì chuyển sang cộng gộp vào giai đoạn từ 2014 trở đi.',
      },
      {
        question: 'Tiền rút BHXH 1 lần có phải đóng thuế thu nhập cá nhân không?',
        answer:
          'Không. Khoản trợ cấp BHXH 1 lần thuộc diện thu nhập được miễn thuế thu nhập cá nhân theo quy định pháp luật Việt Nam.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'luong-thue-bhxh',
      'Tính BHXH 1 Lần 2026',
      'Lump-Sum BHXH 2026',
      '/tinh-bao-hiem-xa-hoi-1-lan/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  // ===========================================================================
  // 3. SILO 2: SÀN TMĐT & NHẬP HÀNG (4 tools)
  // ===========================================================================
  '/tinh-phi-ban-hang-shopee/': {
    path: '/tinh-phi-ban-hang-shopee/',
    kind: 'tool',
    siloId: 'san-tmdt',
    title: 'Tính Phí Bán Hàng Shopee 2026 – Phí Cố Định, Thuế 1,5% & Lãi',
    titleEn: 'Shopee Vietnam Seller Fee & Profit Calculator 2026',
    description:
      'Tính chi tiết phí sàn Shopee 2026 cho Shop Thường và Shopee Mall: phí cố định ngành hàng, phí thanh toán, gói Freeship/Voucher Xtra, khấu trừ thuế 1,5% & ROAS.',
    descriptionEn:
      'Calculate 2026 Shopee Vietnam seller fees for Regular & Mall shops: category commission, payment fee, Xtra programs, 1.5% tax withholding, net profit & ROAS.',
    keywords: [
      'tinh phi ban hang shopee',
      'phi san shopee 2026',
      'phi co dinh shopee',
      'thue 1.5% shopee',
      'tinh loi nhuan ban hang shopee',
      'shopee seller fee calculator',
    ],
    h1: 'Công Cụ Tính Phí Bán Hàng Shopee & Lợi Nhuận Thực Nhận 2026',
    h1En: 'Shopee Vietnam Seller Fee & Net Margin Calculator 2026',
    ogType: 'website',
    applicationCategory: 'BusinessApplication',
    howToName: 'Cách tính phí sàn Shopee và giá bán hòa vốn năm 2026',
    howToDescription:
      'Tính toàn bộ chi phí sàn Shopee, thuế 1,5% và lãi ròng trên từng đơn hàng để định giá bán có lời.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Chọn loại gian hàng (Shop Thường / Mall) và ngành hàng',
        text: 'Hệ thống tự áp tỷ lệ phí cố định tương ứng từng ngành hàng theo biểu phí Shopee 2026.',
      },
      {
        name: 'Nhập giá bán, giá vốn, voucher shop và chi phí đóng gói',
        text: 'Điền đầy đủ giá niêm yết, giá nhập hàng và bật các gói Freeship Xtra, Voucher Xtra, PiShip hoặc hoa hồng Affiliate.',
      },
      {
        name: 'Xem lợi nhuận ròng và điểm hòa vốn ROAS',
        text: 'Đối chiếu từng khoản phí sàn, thuế GTGT + TNCN 1,5%, tiền thực nhận về ví Shopee và tỷ lệ ROAS hòa vốn khi chạy quảng cáo.',
      },
    ],
    faqs: [
      {
        question: 'Bán hàng trên Shopee năm 2026 chịu những loại phí cố định và thuế nào?',
        answer:
          'Người bán thường chịu phí thanh toán (khoảng 4,91% gồm VAT), phí cố định theo ngành hàng (thường 4%–12%), phí hạ tầng/dịch vụ (Freeship Xtra, Voucher Xtra nếu đăng ký) và khoản khấu trừ thuế TMĐT 1,5% (1% GTGT + 0,5% TNCN) đối với cá nhân kinh doanh.',
      },
      {
        question: 'ROAS hòa vốn khi chạy Shopee Ads được tính như thế nào?',
        answer:
          'ROAS hòa vốn = Giá bán / Lợi nhuận gộp trước chi phí quảng cáo. Nếu ROAS chạy quảng cáo thực tế thấp hơn ROAS hòa vốn thì đơn hàng quảng cáo đang bị lỗ.',
      },
      {
        question: 'Voucher của Shop có làm giảm số tiền tính phí sàn Shopee không?',
        answer:
          'Có. Phí cố định và phí thanh toán Shopee tính trên giá trị thanh toán thực tế sau khi đã trừ mã giảm giá do Shop tự tài trợ.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'san-tmdt',
      'Tính Phí Sàn Shopee 2026',
      'Shopee Fees 2026',
      '/tinh-phi-ban-hang-shopee/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-phi-san-tiktok-shop/': {
    path: '/tinh-phi-san-tiktok-shop/',
    kind: 'tool',
    siloId: 'san-tmdt',
    title: 'Tính Phí Sàn TikTok Shop 2026 – Phí Hoa Hồng, Affiliate & Thuế',
    titleEn: 'TikTok Shop Vietnam Seller Fee & Profit Calculator 2026',
    description:
      'Tính chính xác phí bán hàng TikTok Shop 2026: phí giao dịch, phí hoa hồng ngành hàng, gói SFP Freeship, hoa hồng Affiliate KOC/KOL, thuế 1,5% và lãi ròng.',
    descriptionEn:
      'Calculate 2026 TikTok Shop Vietnam fees including transaction fee, category commission, SFP shipping fee, creator affiliate commission, 1.5% tax, and net profit.',
    keywords: [
      'tinh phi san tiktok shop',
      'phi ban hang tiktok shop 2026',
      'phi giao dich tiktok shop',
      'tinh hoa hong affiliate tiktok',
      'phi sfp tiktok shop',
      'tiktok shop fee calculator vietnam',
    ],
    h1: 'Công Cụ Tính Phí Bán Hàng TikTok Shop & Hoa Hồng Affiliate 2026',
    h1En: 'TikTok Shop Vietnam Seller Fee & Affiliate Calculator 2026',
    ogType: 'website',
    applicationCategory: 'BusinessApplication',
    howToName: 'Cách tính phí sàn TikTok Shop và biên lợi nhuận 2026',
    howToDescription:
      'Tính đủ phí giao dịch, phí hoa hồng ngành hàng, phí SFP, hoa hồng Affiliate và thuế 1,5% cho nhà bán hàng TikTok Shop.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Chọn loại Shop (Thường / Mall) và ngành hàng TikTok Shop',
        text: 'Xác định mức phí hoa hồng nền tảng và phí giao dịch đang áp dụng cho sản phẩm của bạn.',
      },
      {
        name: 'Nhập giá bán, giá vốn và phần trăm hoa hồng Affiliate',
        text: 'Điền mức hoa hồng chi trả cho KOC/KOL (thường 5%–15%), phí gói Freeship SFP và chi phí đóng gói/hoàn hàng.',
      },
      {
        name: 'Kiểm tra tiền thực nhận và tỷ suất lợi nhuận',
        text: 'Xem chi tiết tổng phí sàn, thuế 1,5%, lãi ròng mỗi đơn và ROAS hòa vốn để tối ưu chiến dịch TikTok Ads.',
      },
    ],
    faqs: [
      {
        question: 'Các loại phí bắt buộc khi bán hàng trên TikTok Shop năm 2026 gồm gì?',
        answer:
          'Gồm phí giao dịch (khoảng 5%), phí hoa hồng nền tảng theo ngành hàng (thường 3%–10%), thuế khấu trừ 1,5% với cá nhân kinh doanh, cộng thêm phí gói Shipping Fee Program (SFP) và hoa hồng Affiliate nếu có.',
      },
      {
        question: 'Hoa hồng Affiliate TikTok Shop được tính trên mức giá nào?',
        answer:
          'Hoa hồng trả cho nhà sáng tạo nội dung (KOC/KOL) được tính theo tỷ lệ % trên giá bán sản phẩm sau khi trừ khuyến mãi của nhà bán hàng (không tính phí vận chuyển).',
      },
      {
        question: 'Cần dự phòng bao nhiêu phần trăm chi phí cho đơn hoàn / bom hàng trên TikTok Shop?',
        answer:
          'Tùy ngành hàng (thời trang thường 5%–10%, mỹ phẩm/gia dụng 2%–5%), bạn nên cộng thêm chi phí đóng gói, vật tư và tỷ lệ hoàn vào giá vốn để giữ biên lãi ròng thực tế an toàn.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'san-tmdt',
      'Tính Phí TikTok Shop 2026',
      'TikTok Shop Fees 2026',
      '/tinh-phi-san-tiktok-shop/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-gia-nhap-hang-trung-quoc/': {
    path: '/tinh-gia-nhap-hang-trung-quoc/',
    kind: 'tool',
    siloId: 'san-tmdt',
    title: 'Tính Giá Nhập Hàng Trung Quốc Taobao, 1688 Về VN Mới Nhất 2026',
    titleEn: 'China Import Landed Cost Calculator (Taobao / 1688 to Vietnam)',
    description:
      'Tính giá vốn nhập hàng Taobao, 1688, Tmall, Pinduoduo về Việt Nam: tỷ giá Tệ (CNY), phí mua hộ 1–3%, cước vận chuyển theo kg, phí đóng gỗ và giá bán lẻ gợi ý.',
    descriptionEn:
      'Calculate landed unit cost importing from Taobao, 1688 & China to Vietnam: CNY exchange rate, sourcing service fee, kg freight lines, packaging & suggested retail price.',
    keywords: [
      'tinh gia nhap hang trung quoc',
      'tinh gia order taobao 1688',
      'ty gia nhan dan te cny',
      'cuoc van chuyen trung quoc viet nam',
      'tinh gia von hang trung quoc',
      'china import cost calculator',
    ],
    h1: 'Công Cụ Tính Giá Vốn Nhập Hàng Trung Quốc (Taobao / 1688) Về Việt Nam',
    h1En: 'China Import Landed Cost Calculator (Taobao / 1688 to Vietnam)',
    ogType: 'website',
    applicationCategory: 'BusinessApplication',
    howToName: 'Cách tính giá vốn nhập hàng Taobao / 1688 về tận kho Việt Nam',
    howToDescription:
      'Quy đổi đầy đủ tiền hàng Nhân dân tệ, ship nội địa, phí mua hộ và cước vận chuyển Trung – Việt ra giá vốn trên từng sản phẩm.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập đơn giá Tệ (CNY), số lượng và ship nội địa Trung Quốc',
        text: 'Điền giá bán trên 1688/Taobao bằng Nhân dân tệ (¥) và kiểm tra tỷ giá quy đổi VNĐ/CNY thực tế.',
      },
      {
        name: 'Chọn tuyến vận chuyển và nhập cân nặng quy đổi (kg)',
        text: 'Chọn tuyến TMĐT nhanh, tiêu chuẩn hoặc hàng lô nặng cùng đơn giá cước VNĐ/kg và phí mua hộ (%).',
      },
      {
        name: 'Xem giá vốn về tay 1 sản phẩm và giá bán đề xuất',
        text: 'Đặt biên lợi nhuận mục tiêu để công cụ tính ngay giá vốn/sản phẩm và giá bán lẻ gợi ý tại Việt Nam.',
      },
    ],
    faqs: [
      {
        question: 'Giá vốn nhập hàng Trung Quốc về Việt Nam gồm những chi phí nào?',
        answer:
          'Gồm 4 nhóm chính: (1) Tiền hàng + ship nội địa TQ nhân tỷ giá CNY, (2) Phí dịch vụ mua hộ/thanh toán hộ (1%–3%), (3) Cước vận chuyển quốc tế theo kg thực tế hoặc cân nặng quy đổi thể tích, và (4) Phụ phí kiểm đếm/đóng gỗ nếu có.',
      },
      {
        question: 'Cân nặng quy đổi thể tích cho hàng cồng kềnh tính như thế nào?',
        answer:
          'Công thức phổ biến của các tuyến vận chuyển Trung – Việt là (Dài × Rộng × Cao tính theo cm) / 6.000 (hoặc / 5.000 tùy tuyến). Đơn vị vận chuyển sẽ tính cước theo số lớn hơn giữa cân nặng thực và cân nặng quy đổi.',
      },
      {
        question: 'Nên đặt biên lợi nhuận bao nhiêu khi bán lại hàng 1688 trên sàn TMĐT?',
        answer:
          'Do bán trên Shopee/TikTok Shop phát sinh 15%–25% tổng phí sàn, thuế và quảng cáo, chủ shop thường đặt giá bán gấp 1,8–2,5 lần giá vốn nhập về tay để giữ lãi ròng 20%–35%.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'san-tmdt',
      'Tính Giá Nhập Hàng TQ',
      'China Import Landed Cost',
      '/tinh-gia-nhap-hang-trung-quoc/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-chiet-khau-phan-tram/': {
    path: '/tinh-chiet-khau-phan-tram/',
    kind: 'tool',
    siloId: 'san-tmdt',
    title: 'Tính Chiết Khấu Phần Trăm & Giảm Giá Chồng Voucher Nhanh',
    titleEn: 'Percentage Discount & Stacked Voucher Calculator Online',
    description:
      'Tính nhanh giá sau giảm, số tiền tiết kiệm, chiết khấu chồng nhiều lớp (ví dụ giảm 20% + giảm thêm 10% + voucher tiền mặt) và tính ngược % giảm giá chính xác.',
    descriptionEn:
      'Calculate final sale price, total savings, stacked percentage discounts + cash vouchers, and reverse discount percentage in seconds.',
    keywords: [
      'tinh chiet khau phan tram',
      'tinh giam gia phan tram',
      'giam gia chong voucher',
      'cach tinh phan tram giam gia',
      'discount calculator',
    ],
    h1: 'Công Cụ Tính Chiết Khấu Phần Trăm & Giảm Giá Chồng Voucher',
    h1En: 'Percentage Discount & Stacked Voucher Calculator',
    ogType: 'website',
    applicationCategory: 'BusinessApplication',
    howToName: 'Cách tính giá sau chiết khấu và giảm giá chồng nhiều lớp',
    howToDescription:
      'Tính chính xác số tiền thanh toán sau khi áp dụng nhiều lớp giảm giá phần trăm, voucher tiền mặt và thuế VAT.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập giá gốc ban đầu của sản phẩm hoặc đơn hàng',
        text: 'Điền giá niêm yết VNĐ hoặc chọn nhanh các mốc giá gợi ý.',
      },
      {
        name: 'Nhập mức chiết khấu % chính và các lớp giảm chồng',
        text: 'Thêm giảm % lần 2 (ví dụ ưu đãi thành viên/thẻ ngân hàng), voucher trừ tiền mặt và tùy chọn cộng thêm thuế VAT.',
      },
      {
        name: 'Xem giá cuối phải trả và tổng % tiết kiệm thực tế',
        text: 'Kiểm tra số tiền được giảm ở từng bước và tỷ lệ chiết khấu hiệu dụng sau khi cộng dồn.',
      },
    ],
    faqs: [
      {
        question: 'Giảm giá 20% rồi giảm thêm 10% có bằng giảm 30% không?',
        answer:
          'Không. Giảm chồng 20% rồi giảm tiếp 10% trên giá đã giảm tương đương giá cuối còn 80% × 90% = 72%, tức tổng mức giảm thực tế là 28% (thấp hơn 30%).',
      },
      {
        question: 'Làm sao tính ngược tỷ lệ % giảm giá khi chỉ biết giá gốc và giá sale?',
        answer:
          'Công thức tính ngược: % Giảm giá = ((Giá gốc − Giá sale) / Giá gốc) × 100%. Ví dụ giảm từ 500.000 ₫ xuống 375.000 ₫ là giảm 25%.',
      },
      {
        question: 'Khi xuất hóa đơn có chiết khấu thương mại thì VAT tính trên giá nào?',
        answer:
          'Theo quy định hóa đơn hiện hành, thuế GTGT (8% hoặc 10%) được tính trên giá bán sau khi đã trừ khoản chiết khấu thương mại ghi trực tiếp trên hóa đơn.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'san-tmdt',
      'Tính Chiết Khấu Phần Trăm',
      'Discount Calculator',
      '/tinh-chiet-khau-phan-tram/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  // ===========================================================================
  // 4. SILO 3: TÀI CHÍNH & BẤT ĐỘNG SẢN (6 tools)
  // ===========================================================================
  '/tinh-lai-suat-vay-ngan-hang/': {
    path: '/tinh-lai-suat-vay-ngan-hang/',
    kind: 'tool',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Tính Lãi Suất Vay Ngân Hàng 2026 – Dư Nợ Giảm Dần & Lịch Trả Nợ',
    titleEn: 'Vietnam Bank Loan Interest & Amortization Schedule Calculator',
    description:
      'Tính tiền trả góp vay mua nhà, mua xe theo dư nợ giảm dần và trả đều hàng tháng, hỗ trợ tách lãi suất ưu đãi năm đầu và lãi thả nổi kèm lịch trả nợ chi tiết.',
    descriptionEn:
      'Calculate monthly bank loan repayments using reducing balance or fixed annuity methods with introductory vs. floating interest rates and full amortization table.',
    keywords: [
      'tinh lai suat vay ngan hang',
      'tinh tien tra gop hang thang',
      'du no giam dan',
      'vay mua nha tra gop',
      'lich tra no ngan hang',
      'bank loan calculator vietnam',
    ],
    h1: 'Công Cụ Tính Lãi Suất Vay Ngân Hàng & Lịch Trả Nợ Từng Tháng',
    h1En: 'Vietnam Bank Loan Interest & Monthly Amortization Calculator',
    ogType: 'website',
    applicationCategory: 'FinanceApplication',
    howToName: 'Cách tính tiền gốc lãi vay ngân hàng hàng tháng',
    howToDescription:
      'Ước tính chính xác khoản thanh toán hàng tháng, tổng tiền lãi phải trả và bảng lịch trả nợ từng kỳ.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập số tiền cần vay và thời hạn vay',
        text: 'Điền số tiền vay (VNĐ) và chọn kỳ hạn trả góp theo tháng hoặc năm.',
      },
      {
        name: 'Chọn phương thức tính lãi và điền lãi suất ưu đãi / thả nổi',
        text: 'Chọn Trả gốc đều – dư nợ giảm dần hoặc Trả góp cố định (EMI), nhập lãi suất cố định giai đoạn đầu và lãi suất sau ưu đãi.',
      },
      {
        name: 'Xem số tiền trả tháng cao nhất và lịch trả nợ chi tiết',
        text: 'Đối chiếu tổng gốc, tổng lãi phải trả trong suốt kỳ hạn và kiểm tra từng tháng trong bảng lịch trả nợ.',
      },
    ],
    faqs: [
      {
        question: 'Vay theo dư nợ giảm dần khác gì với trả góp cố định hàng tháng (EMI)?',
        answer:
          'Với dư nợ giảm dần gốc đều, tiền gốc mỗi tháng bằng nhau còn tiền lãi giảm dần theo dư nợ nên tháng đầu trả cao nhất và tổng tiền lãi ít hơn. Với trả góp cố định (EMI), tổng tiền trả mỗi tháng bằng nhau giúp dễ cân đối ngân sách.',
      },
      {
        question: 'Tại sao nên nhập cả lãi suất ưu đãi và lãi suất thả nổi sau ưu đãi?',
        answer:
          'Các gói vay mua nhà/ô tô tại Việt Nam thường chỉ ưu đãi 6–24 tháng đầu (6%–8%/năm), sau đó thả nổi khoảng 9,5%–11,5%/năm. Tính cả hai giai đoạn giúp bạn lường trước áp lực trả nợ thực tế.',
      },
      {
        question: 'Khoản trả nợ vay hàng tháng nên chiếm tối đa bao nhiêu % thu nhập?',
        answer:
          'Nguyên tắc tài chính an toàn là tổng tiền trả góp mọi khoản vay không vượt quá 35%–40% thu nhập ròng (Net) của gia đình mỗi tháng.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'tai-chinh-ca-nhan',
      'Tính Lãi Suất Vay Ngân Hàng',
      'Bank Loan Calculator',
      '/tinh-lai-suat-vay-ngan-hang/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-lai-suat-tiet-kiem/': {
    path: '/tinh-lai-suat-tiet-kiem/',
    kind: 'tool',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Tính Lãi Suất Gửi Tiết Kiệm Ngân Hàng 2026 – Có Kỳ Hạn & Tái Tục',
    titleEn: 'Vietnam Bank Savings Deposit Interest Calculator 2026',
    description:
      'Tính chính xác tiền lãi gửi tiết kiệm ngân hàng có kỳ hạn (1–36 tháng), gửi theo ngày thực tế, tự động tái tục nhập gốc và so sánh nhận lãi cuối kỳ vs hàng tháng.',
    descriptionEn:
      'Calculate Vietnam bank term deposit interest by months or exact days, auto-rollover compounding, and compare maturity payout vs. monthly interest.',
    keywords: [
      'tinh lai suat tiet kiem',
      'tinh tien lai gui ngan hang',
      'lai suat gui tiet kiem 2026',
      'cong thuc tinh lai tiet kiem',
      'savings interest calculator vietnam',
    ],
    h1: 'Công Cụ Tính Lãi Suất Gửi Tiết Kiệm Ngân Hàng Chính Xác 2026',
    h1En: 'Vietnam Bank Savings Deposit Interest Calculator 2026',
    ogType: 'website',
    applicationCategory: 'FinanceApplication',
    howToName: 'Cách tính tiền lãi gửi tiết kiệm ngân hàng có kỳ hạn',
    howToDescription:
      'Tính nhanh số tiền lãi nhận được cuối kỳ, hàng tháng hoặc tái tục tự động theo công thức chuẩn ngân hàng Việt Nam.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập số tiền gửi ban đầu và lãi suất (%/năm)',
        text: 'Điền số tiền gửi tiết kiệm VNĐ và mức lãi suất niêm yết của ngân hàng.',
      },
      {
        name: 'Chọn kỳ hạn gửi và phương thức nhận lãi',
        text: 'Chọn kỳ hạn theo tháng (1, 3, 6, 12, 24 tháng) hoặc số ngày thực tế, kèm tùy chọn tự động tái tục gốc + lãi.',
      },
      {
        name: 'Xem tổng lãi thực nhận và số dư đáo hạn',
        text: 'Kiểm tra tiền lãi từng kỳ, tổng tiền gốc + lãi nhận về khi tất toán sổ tiết kiệm.',
      },
    ],
    faqs: [
      {
        question: 'Công thức chuẩn tính tiền lãi gửi tiết kiệm ngân hàng tại Việt Nam là gì?',
        answer:
          'Theo Thông tư 14/2017/TT-NHNN, tiền lãi tính theo số ngày thực tế trên cơ sở 365 ngày/năm: Tiền lãi = Số tiền gửi × Lãi suất (%/năm) × Số ngày thực gửi / 365.',
      },
      {
        question: 'Tiền lãi gửi tiết kiệm ngân hàng có phải đóng thuế TNCN không?',
        answer:
          'Không. Lãi tiền gửi tại các tổ chức tín dụng và chi nhánh ngân hàng nước ngoài tại Việt Nam được miễn thuế thu nhập cá nhân.',
      },
      {
        question: 'Nếu rút tiết kiệm trước hạn thì lãi suất được tính thế nào?',
        answer:
          'Khoản tiền rút trước hạn sẽ hưởng mức lãi suất không kỳ hạn rất thấp (thường 0,1%–0,5%/năm) thay vì lãi suất có kỳ hạn cam kết ban đầu.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'tai-chinh-ca-nhan',
      'Tính Lãi Suất Tiết Kiệm',
      'Savings Interest Calculator',
      '/tinh-lai-suat-tiet-kiem/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-lai-suat-kep-online/': {
    path: '/tinh-lai-suat-kep-online/',
    kind: 'tool',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Tính Lãi Suất Kép Online – Biểu Đồ Tăng Trưởng Tài Sản Từng Năm',
    titleEn: 'Compound Interest Calculator with Interactive Growth Chart',
    description:
      'Tính sức mạnh lãi suất kép theo tháng, quý, năm với khoản đầu tư định kỳ hàng tháng và biểu đồ đường tăng trưởng tài sản trực quan từng năm.',
    descriptionEn:
      'Simulate compound interest growth with recurring monthly contributions, compounding frequencies, and an interactive year-by-year growth line chart.',
    keywords: [
      'tinh lai suat kep online',
      'cong thuc lai suat kep',
      'bieu do lai suat kep',
      'dau tu tich luy hang thang',
      'compound interest calculator',
    ],
    h1: 'Công Cụ Tính Lãi Suất Kép Online & Biểu Đồ Tăng Trưởng Tài Sản',
    h1En: 'Online Compound Interest Calculator & Growth Line Chart',
    ogType: 'website',
    applicationCategory: 'FinanceApplication',
    howToName: 'Cách tính lãi suất kép và lập kế hoạch tích lũy dài hạn',
    howToDescription:
      'Mô phỏng tăng trưởng tài sản với vốn ban đầu, tiền góp đều hàng tháng và chu kỳ ghép lãi để đạt mục tiêu tự do tài chính.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập vốn đầu tư ban đầu và khoản tích lũy định kỳ hàng tháng',
        text: 'Điền số vốn khởi điểm (VNĐ) và số tiền bạn dự kiến góp thêm đều đặn mỗi tháng.',
      },
      {
        name: 'Chọn tỷ suất sinh lời kỳ vọng (%/năm), số năm và kỳ ghép lãi',
        text: 'Điều chỉnh lãi suất mục tiêu, số năm nắm giữ và tần suất ghép lãi (hàng tháng, quý, năm hoặc hàng ngày).',
      },
      {
        name: 'Theo dõi biểu đồ đường tăng trưởng và bảng từng năm',
        text: 'Quan sát điểm bùng nổ khi tiền lãi kép vượt tổng vốn tự góp trên biểu đồ tương tác và bảng chi tiết theo từng năm.',
      },
    ],
    faqs: [
      {
        question: 'Lãi suất kép khác gì so với lãi đơn?',
        answer:
          'Lãi đơn chỉ tính lãi trên số vốn gốc ban đầu. Lãi suất kép nhập toàn bộ tiền lãi sinh ra ở kỳ trước vào vốn gốc để tiếp tục sinh lãi ở kỳ sau, tạo ra đường cong tăng trưởng hàm mũ trong dài hạn.',
      },
      {
        question: 'Quy tắc 72 trong lãi suất kép dùng để làm gì?',
        answer:
          'Quy tắc 72 giúp nhẩm nhanh số năm để tài sản tăng gấp đôi: lấy 72 chia cho lãi suất (%/năm). Ví dụ ở mức 9%/năm, số vốn sẽ tăng gấp đôi sau khoảng 72 / 9 = 8 năm.',
      },
      {
        question: 'Nên bắt đầu tích lũy sớm với số tiền nhỏ hay chờ có vốn lớn?',
        answer:
          'Thời gian là biến số mũ quan trọng nhất của lãi suất kép. Tích lũy đều 3–5 triệu/tháng trong 20 năm thường tạo tổng tài sản lớn hơn nhiều so với dồn vốn lớn nhưng chỉ đầu tư 5–7 năm.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'tai-chinh-ca-nhan',
      'Tính Lãi Suất Kép Online',
      'Compound Interest Calculator',
      '/tinh-lai-suat-kep-online/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-gia-lan-banh-o-to/': {
    path: '/tinh-gia-lan-banh-o-to/',
    kind: 'tool',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Tính Giá Lăn Bánh Ô Tô 2026 – Biển Số TT 155 & Trước Bạ EV 0%',
    titleEn: 'Vietnam Car On-the-Road Price Calculator 2026 (TT 155 & 0% EV)',
    description:
      'Tính giá lăn bánh ô tô mới 2026 chuẩn Thông tư 155/2025/TT-BTC và NĐ 51/2025: trước bạ 12%/10%/0% xe điện EV, biển số 14 triệu KV1, phí đường bộ & bảo hiểm.',
    descriptionEn:
      'Calculate 2026 Vietnam car on-the-road price under Circular 155/2025 & Decree 51/2025: 12%/10%/0% EV registration fee, 14M VND plate fee, road fee & insurance.',
    keywords: [
      'tinh gia lan banh o to',
      'gia lan banh o to 2026',
      'le phi truoc ba o to dien 0%',
      'phi bien so o to 14 trieu',
      'thong tu 155/2025/tt-btc',
      'vietnam car on road price 2026',
    ],
    h1: 'Công Cụ Tính Giá Lăn Bánh Ô Tô Mới Nhất 2026 (Xe Xăng, Bán Tải & EV)',
    h1En: 'Vietnam 2026 Car On-the-Road Price Calculator (ICE, Pickup & EV)',
    ogType: 'website',
    applicationCategory: 'FinanceApplication',
    howToName: 'Cách tính tổng chi phí lăn bánh xe ô tô mới năm 2026',
    howToDescription:
      'Tính đủ 6 khoản thuế phí đăng ký biển số để ra tổng chi phí lăn bánh thực tế tại Hà Nội, TP.HCM và các tỉnh.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập giá niêm yết xe và ưu đãi giảm giá đại lý',
        text: 'Điền giá niêm yết tính lệ phí trước bạ và khoản khuyến mãi giảm tiền mặt từ đại lý nếu có.',
      },
      {
        name: 'Chọn loại xe và khu vực đăng ký biển số',
        text: 'Chọn Xe con dưới 9 chỗ, Xe bán tải/VAN hoặc Ô tô điện chạy pin (0% trước bạ) và khu vực Hà Nội, TP.HCM, tỉnh 12% hoặc tỉnh 10%.',
      },
      {
        name: 'Chọn loại chủ xe và bảo hiểm vật chất tùy chọn',
        text: 'Chọn Cá nhân hoặc Doanh nghiệp (ảnh hưởng phí bảo trì đường bộ) và bật/tắt bảo hiểm thân vỏ (~1,5%) để xem tổng giá lăn bánh.',
      },
    ],
    faqs: [
      {
        question: 'Lệ phí cấp biển số ô tô tại Hà Nội và TP.HCM năm 2026 là bao nhiêu?',
        answer:
          'Theo Thông tư 155/2025/TT-BTC áp dụng từ 2026, lệ phí cấp mới giấy đăng ký kèm biển số ô tô chở người từ 9 chỗ trở xuống tại Khu vực I (Hà Nội và TP.HCM) là 14.000.000 ₫ (giảm 30% so với mức 20 triệu trước đây).',
      },
      {
        question: 'Ô tô điện chạy pin mua mới năm 2026 có được miễn lệ phí trước bạ không?',
        answer:
          'Có. Theo Nghị định 51/2025/NĐ-CP, ô tô điện chạy pin đăng ký lần đầu tiếp tục được hưởng mức thu lệ phí trước bạ 0% đến hết ngày 28/02/2027.',
      },
      {
        question: 'Tiền giảm giá từ đại lý có làm giảm lệ phí trước bạ phải nộp không?',
        answer:
          'Không. Cơ quan thuế tính lệ phí trước bạ theo Bảng giá tính lệ phí trước bạ do Bộ Tài chính ban hành (thường sát giá niêm yết), ưu đãi đại lý chỉ giảm số tiền thanh toán thực tế khi mua xe.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'tai-chinh-ca-nhan',
      'Tính Giá Lăn Bánh Ô Tô 2026',
      'Car On-Road Price 2026',
      '/tinh-gia-lan-banh-o-to/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-thue-chuyen-nhuong-nha-dat/': {
    path: '/tinh-thue-chuyen-nhuong-nha-dat/',
    kind: 'tool',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Tính Thuế Chuyển Nhượng Nhà Đất 2026 – TNCN 2%, Trước Bạ & Công Chứng',
    titleEn: 'Vietnam Real Estate Transfer Tax & Notary Fee Calculator 2026',
    description:
      'Tính đầy đủ thuế phí sang tên sổ đỏ 2026: thuế TNCN 2%, lệ phí trước bạ 0,5% (trần 500 triệu), phí công chứng theo bậc (trần 8 triệu) và phí thẩm định hồ sơ.',
    descriptionEn:
      'Calculate 2026 Vietnam real estate transfer taxes & fees: 2% seller PIT, 0.5% buyer registration fee, tiered notary fee (8M cap), and optional 0.15% appraisal fee.',
    keywords: [
      'tinh thue chuyen nhuong nha dat',
      'phi sang ten so do 2026',
      'thue ban nha 2%',
      'le phi truoc ba nha dat 0.5%',
      'phi cong chung mua ban nha dat',
      'vietnam property transfer tax',
    ],
    h1: 'Công Cụ Tính Thuế Phí Chuyển Nhượng & Sang Tên Nhà Đất 2026',
    h1En: 'Vietnam Real Estate Transfer Tax & Notary Fee Calculator 2026',
    ogType: 'website',
    applicationCategory: 'FinanceApplication',
    howToName: 'Cách tính thuế phí sang tên sổ đỏ khi mua bán nhà đất 2026',
    howToDescription:
      'Tính chính xác phần nghĩa vụ tài chính của bên bán, bên mua và tổng chi phí sang tên bất động sản.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập giá trị hợp đồng chuyển nhượng hoặc khung giá đất',
        text: 'Điền giá trị giao dịch bất động sản làm căn cứ tính thuế TNCN, trước bạ và phí công chứng.',
      },
      {
        name: 'Chọn loại giao dịch (Mua bán thường hay Tặng cho/Thừa kế miễn thuế)',
        text: 'Giao dịch giữa vợ chồng, cha mẹ – con cái, ông bà – cháu, anh chị em ruột được miễn thuế TNCN 2% và lệ phí trước bạ 0,5%.',
      },
      {
        name: 'Bật tùy chọn phí thẩm định hồ sơ 0,15% và xem phân bổ Bên bán / Bên mua',
        text: 'Kiểm tra bảng bóc tách từng khoản thuế phí và tổng tiền dự kiến cần chuẩn bị khi làm thủ tục sang tên.',
      },
    ],
    faqs: [
      {
        question: 'Thuế phí sang tên sổ đỏ khi mua bán nhà đất gồm những khoản chính nào?',
        answer:
          'Gồm 4 khoản chính: Thuế TNCN 2% (thường bên bán nộp), Lệ phí trước bạ 0,5% tối đa 500 triệu (bên mua nộp), Phí công chứng hợp đồng theo giá trị tài sản và Phí thẩm định hồ sơ cấp sổ (~0,15%, tối đa 5 triệu tùy tỉnh/thành).',
      },
      {
        question: 'Trường hợp nào bán nhà duy nhất được miễn thuế TNCN 2%?',
        answer:
          'Cá nhân chỉ có duy nhất một nhà ở, quyền sử dụng đất ở tại Việt Nam, sở hữu tối thiểu 183 ngày tính đến thời điểm chuyển nhượng và chuyển nhượng toàn bộ thì thuộc diện miễn thuế TNCN.',
      },
      {
        question: 'Phí công chứng hợp đồng mua bán nhà đất tính trên giá nào?',
        answer:
          'Phí công chứng được tính lũy tiến theo giá trị quyền sử dụng đất và tài sản gắn liền với đất ghi trên hợp đồng chuyển nhượng, áp mức trần tối đa theo quy định hiện hành.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'tai-chinh-ca-nhan',
      'Tính Thuế Sang Tên Nhà Đất',
      'Real Estate Transfer Tax',
      '/tinh-thue-chuyen-nhuong-nha-dat/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-chi-phi-xay-nha/': {
    path: '/tinh-chi-phi-xay-nha/',
    kind: 'tool',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Tính Chi Phí Xây Nhà Trọn Gói Theo m² Mới Nhất 2026',
    titleEn: 'Vietnam House Construction Cost Estimator per m² (2026)',
    description:
      'Dự toán chi phí xây nhà phố, nhà cấp 4, biệt thự 2026 chuẩn nhà thầu: hệ số móng (30–50%), số tầng (100%), mái (30–70%) và đơn giá xây thô / trọn gói 2026.',
    descriptionEn:
      'Estimate 2026 Vietnam residential construction budgets using standard converted area coefficients (foundation, floors, roof) and editable VND/m² package rates.',
    keywords: [
      'tinh chi phi xay nha',
      'gia xay nha tron goi 2026',
      'don gia xay tho 2026',
      'du toan xay nha theo m2',
      'he so tinh dien tich xay dung',
      'house construction cost vietnam',
    ],
    h1: 'Công Cụ Tính Chi Phí Xây Nhà Trọn Gói Theo m² Mới Nhất 2026',
    h1En: 'Vietnam Home Construction Cost Estimator by m² (2026)',
    ogType: 'website',
    applicationCategory: 'FinanceApplication',
    howToName: 'Cách dự toán chi phí xây nhà theo m² chuẩn nhà thầu 2026',
    howToDescription:
      'Quy đổi diện tích móng, thân, mái và nhân đơn giá xây thô hoặc trọn gói để biết tổng ngân sách xây nhà.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập diện tích sàn mỗi tầng (m²) và số tầng xây dựng',
        text: 'Điền diện tích xây dựng trệt (ví dụ 80 m²) và số tầng (1 tầng = nhà cấp 4, 3 tầng = 1 trệt 2 lầu).',
      },
      {
        name: 'Chọn kết cấu Móng và loại Mái',
        text: 'Chọn Móng đơn (30%), Móng cọc (40%), Móng băng (50%) và Mái tôn (30%), Mái bằng BTCT (50%) hoặc Mái Thái/Nhật (70%).',
      },
      {
        name: 'Chọn gói Xây thô hay Trọn gói và tùy chỉnh đơn giá VNĐ/m²',
        text: 'Xem ngay tổng diện tích quy đổi, bảng phân bổ chi phí từng hạng mục và tổng ngân sách dự kiến.',
      },
    ],
    faqs: [
      {
        question: 'Đơn giá xây nhà trọn gói năm 2026 tại Việt Nam khoảng bao nhiêu tiền/m²?',
        answer:
          'Năm 2026, đơn giá xây thô & nhân công hoàn thiện thường dao động 3,4–4,0 triệu/m²; xây trọn gói chìa khóa trao tay phổ thông khoảng 5,8–6,8 triệu/m² và gói khá–cao cấp từ 7,2–9,0 triệu/m² tùy tỉnh thành và chủng loại vật tư.',
      },
      {
        question: 'Hệ số móng cọc 40% đã bao gồm chi phí mua và ép cọc bê tông chưa?',
        answer:
          'Trong báo giá phổ biến, hệ số 40% của móng cọc tính cho phần đài móng, giằng móng và đào đắp; chi phí mua cọc và nhân công ép cọc thường được bóc tách riêng theo địa chất thực tế.',
      },
      {
        question: 'Xây nhà trọn gói đã bao gồm đồ nội thất rời chưa?',
        answer:
          'Chưa. Gói trọn gói chìa khóa trao tay bao gồm phần thô, nhân công và vật tư hoàn thiện cố định (gạch, sơn, thiết bị vệ sinh, cửa, đèn cơ bản); nội thất rời như sofa, giường, tủ bếp cao cấp thường dự trù riêng.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'tai-chinh-ca-nhan',
      'Tính Chi Phí Xây Nhà 2026',
      'Home Construction Cost 2026',
      '/tinh-chi-phi-xay-nha/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  // ===========================================================================
  // 5. SILO 4: ĐỜI SỐNG & HỌC TẬP (9 tools)
  // ===========================================================================
  '/tinh-tien-dien-sinh-hoat/': {
    path: '/tinh-tien-dien-sinh-hoat/',
    kind: 'tool',
    siloId: 'doi-song-hoc-tap',
    title: 'Tính Tiền Điện Sinh Hoạt EVN 5 Bậc 2026 – QĐ 2892/QĐ-BCT',
    titleEn: 'Vietnam EVN 5-Tier Household Electricity Bill Calculator 2026',
    description:
      'Tính hóa đơn tiền điện sinh hoạt EVN theo biểu giá 5 bậc mới (QĐ 2892/QĐ-BCT từ 01/11/2026), hỗ trợ nhiều hộ dùng chung công tơ, so sánh biểu 6 bậc cũ và thuế VAT 8%.',
    descriptionEn:
      'Calculate Vietnam EVN household electricity bills under the new 5-tier tariff (Decision 2892/QĐ-BCT, effective Nov 1, 2026) with multi-household support and 8% VAT.',
    keywords: [
      'tinh tien dien sinh hoat',
      'bieu gia dien 5 bac 2026',
      'tien dien evn 2026',
      'quyet dinh 2892 qd bct',
      'cach tinh tien dien theo kwh',
      'evn electricity bill calculator',
    ],
    h1: 'Công Cụ Tính Tiền Điện Sinh Hoạt EVN Biểu 5 Bậc Mới 2026',
    h1En: 'EVN 5-Tier Household Electricity Bill Calculator (2026)',
    ogType: 'website',
    applicationCategory: 'UtilitiesApplication',
    howToName: 'Cách tính tiền điện sinh hoạt EVN 5 bậc mới nhất 2026',
    howToDescription:
      'Nhập số kWh tiêu thụ trong tháng để bóc tách chi tiết 5 bậc giá điện EVN, thuế VAT 8% và so sánh với biểu 6 bậc cũ.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập sản lượng điện tiêu thụ trong tháng (kWh)',
        text: 'Điền trực tiếp số kWh hoặc nhập chỉ số công tơ đầu kỳ và cuối kỳ để máy tự tính hiệu số.',
      },
      {
        name: 'Chọn số hộ dùng chung công tơ và thuế suất VAT',
        text: 'Mặc định 1 hộ gia đình và VAT 8%; nếu nhiều hộ dùng chung định mức, tăng số hộ để nhân tương ứng từng bậc.',
      },
      {
        name: 'Xem bảng bóc tách 5 bậc điện và tổng tiền thanh toán',
        text: 'Kiểm tra đơn giá từng bậc (0–100, 101–200, 201–400, 401–700, >700 kWh), đơn giá bình quân và chênh lệch so với biểu 6 bậc cũ.',
      },
    ],
    faqs: [
      {
        question: 'Biểu giá điện sinh hoạt 5 bậc mới của EVN năm 2026 phân chia thế nào?',
        answer:
          'Theo Quyết định 2892/QĐ-BCT (áp dụng từ 01/11/2026), biểu giá điện rút từ 6 bậc xuống 5 bậc: Bậc 1 (0–100 kWh), Bậc 2 (101–200 kWh), Bậc 3 (201–400 kWh), Bậc 4 (401–700 kWh) và Bậc 5 (từ 701 kWh trở lên).',
      },
      {
        question: 'Hóa đơn tiền điện sinh hoạt áp dụng mức thuế VAT bao nhiêu phần trăm?',
        answer:
          'Thuế giá trị gia tăng (VAT) đối với điện sinh hoạt được cộng thêm vào tổng tiền điện trước thuế (hiện áp dụng mức 8% hoặc 10% theo nghị quyết giảm thuế từng thời kỳ).',
      },
      {
        question: 'Nhà trọ nhiều phòng dùng chung 1 công tơ được tính định mức bậc 1 thế nào?',
        answer:
          'Nếu chủ nhà đăng ký định mức theo số người/hộ thuê trọ với điện lực (4 người tính 1 hộ), sản lượng mỗi bậc sẽ được nhân theo số hộ đăng ký giúp giảm đáng kể tiền điện bậc cao.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'doi-song-hoc-tap',
      'Tính Tiền Điện EVN 5 Bậc',
      'EVN Electricity Bill',
      '/tinh-tien-dien-sinh-hoat/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/doi-ngay-duong-sang-am/': {
    path: '/doi-ngay-duong-sang-am/',
    kind: 'tool',
    siloId: 'doi-song-hoc-tap',
    title: 'Đổi Ngày Dương Sang Âm Lịch Việt Nam (UTC+7) – Xem Can Chi',
    titleEn: 'Vietnamese Solar to Lunar Calendar Converter (UTC+7) & Can Chi',
    description:
      'Đổi ngày Dương lịch sang Âm lịch Việt Nam chuẩn múi giờ UTC+7 (1900–2100): tra cứu chính xác tháng nhuận, Can Chi năm/tháng/ngày, Con Giáp, Ngũ Hành & ngày lễ.',
    descriptionEn:
      'Convert Solar to Vietnamese Lunar dates (UTC+7, 1900–2100) with accurate leap months, Can Chi year/month/day, Zodiac animal, Five Elements & holidays.',
    keywords: [
      'doi ngay duong sang am',
      'lich am hom nay',
      'doi lich duong sang lich am',
      'xem can chi ngay thang nam',
      'am lich viet nam utc+7',
      'vietnamese lunar calendar converter',
    ],
    h1: 'Công Cụ Đổi Ngày Dương Lịch Sang Âm Lịch Việt Nam Chuẩn UTC+7',
    h1En: 'Vietnamese Solar to Lunar Calendar Converter (UTC+7)',
    ogType: 'website',
    applicationCategory: 'UtilitiesApplication',
    howToName: 'Cách đổi ngày Dương lịch sang Âm lịch chuẩn Việt Nam',
    howToDescription:
      'Tra cứu chính xác ngày Âm lịch, tháng nhuận và Can Chi theo thuật toán thiên văn múi giờ Hà Nội UTC+7.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Chọn ngày, tháng, năm Dương lịch cần tra cứu',
        text: 'Nhập bất kỳ ngày nào trong giai đoạn từ năm 1900 đến 2100 hoặc bấm chọn nhanh ngày hôm nay/Tết Nguyên Đán.',
      },
      {
        name: 'Xem kết quả ngày Âm lịch và tháng nhuận (nếu có)',
        text: 'Công cụ tính theo múi giờ UTC+7 Việt Nam, hiển thị rõ ngày/tháng/năm Âm lịch và số ngày của tháng âm (29 hay 30 ngày).',
      },
      {
        name: 'Tra cứu Can Chi, Ngũ Hành nạp âm và ngày lễ truyền thống',
        text: 'Xem chi tiết Can Chi của Ngày, Tháng, Năm, Con Giáp, Ngũ Hành và ghi chú các dịp lễ lớn (Rằm, Mùng 1, Tết, Giỗ Tổ...).',
      },
    ],
    faqs: [
      {
        question: 'Tại sao Âm lịch Việt Nam đôi khi lệch 1 ngày so với Âm lịch Trung Quốc?',
        answer:
          'Việt Nam sử dụng múi giờ UTC+7 (Hà Nội) còn Trung Quốc dùng UTC+8 (Bắc Kinh). Khi thời điểm Sóc (trăng mới) rơi vào khoảng 23h00–23h59 giờ Việt Nam, ngày Mùng 1 giữa hai nước có thể chênh nhau 1 ngày.',
      },
      {
        question: 'Công cụ đổi Dương lịch sang Âm lịch có chính xác với các tháng nhuận không?',
        answer:
          'Có. Bộ máy thiên văn dựa trên thuật toán Hồ Ngọc Đức chuẩn múi giờ +7 xác định chính xác toàn bộ các năm nhuận và tháng nhuận Âm lịch từ năm 1900 đến 2100.',
      },
      {
        question: 'Năm 2026 là năm con gì và thuộc mệnh Ngũ Hành nào?',
        answer:
          'Năm Âm lịch 2026 là năm Bính Ngọ (con Ngựa), thuộc mệnh Thủy — nạp âm Thiên Hà Thủy (Nước trên trời).',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'doi-song-hoc-tap',
      'Đổi Ngày Dương Sang Âm',
      'Solar to Lunar Calendar',
      '/doi-ngay-duong-sang-am/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-diem-xet-tot-nghiep-thpt/': {
    path: '/tinh-diem-xet-tot-nghiep-thpt/',
    kind: 'tool',
    siloId: 'doi-song-hoc-tap',
    title: 'Tính Điểm Xét Tốt Nghiệp THPT 2026 – Tỷ Trọng 50% Học Bạ & 4 Môn',
    titleEn: 'Vietnam High School Graduation Exam (THPT) Score Calculator 2026',
    description:
      'Tính điểm xét tốt nghiệp THPT 2026 chuẩn Bộ GD&ĐT (chương trình GDPT 2018): 4 môn thi (Toán, Văn + 2 môn tự chọn), tỷ trọng 50% học bạ lớp 10–11–12 & điểm khuyến khích.',
    descriptionEn:
      'Calculate Vietnam 2026 THPT Graduation Score under the 2018 curriculum: 4 exam subjects, 50% GPA weight across grades 10–12, priority & bonus points.',
    keywords: [
      'tinh diem xet tot nghiep thpt',
      'cach tinh diem tot nghiep thpt 2026',
      'diem tot nghiep 50% hoc ba',
      'tinh diem dau tot nghiep cap 3',
      'thpt graduation score calculator',
    ],
    h1: 'Công Cụ Tính Điểm Xét Tốt Nghiệp THPT 2026 (Chuẩn GDPT 2018)',
    h1En: 'Vietnam 2026 High School Graduation (THPT) Score Calculator',
    ogType: 'website',
    applicationCategory: 'EducationalApplication',
    howToName: 'Cách tính điểm xét tốt nghiệp THPT năm 2026 chính xác',
    howToDescription:
      'Tính tổng điểm xét tốt nghiệp THPT theo công thức mới kết hợp 50% điểm 4 môn thi và 50% điểm trung bình 3 năm THPT.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập điểm 4 môn thi tốt nghiệp THPT',
        text: 'Điền điểm Toán, Ngữ văn và 2 môn tự chọn (kiểm tra tự động ngưỡng điểm liệt ≤ 1,0 điểm).',
      },
      {
        name: 'Nhập điểm trung bình cả năm lớp 10, lớp 11 và lớp 12',
        text: 'Hệ thống tự tính ĐTB 3 năm theo trọng số (Lớp 10 × 1 + Lớp 11 × 2 + Lớp 12 × 3) / 6.',
      },
      {
        name: 'Thêm điểm khuyến khích, ưu tiên và xem kết quả Đạt / Chưa đạt',
        text: 'Hiển thị chính xác ĐXTN làm tròn 2 chữ số thập phân (điều kiện đỗ ≥ 5,00 và không có môn nào bị điểm liệt).',
      },
    ],
    faqs: [
      {
        question: 'Công thức tính điểm xét tốt nghiệp THPT từ năm 2025–2026 có gì mới?',
        answer:
          'Thí sinh thi 4 môn (Toán, Ngữ văn và 2 môn tự chọn). Điểm xét tốt nghiệp lấy tỷ trọng 50% từ điểm thi 4 môn và 50% từ điểm trung bình 3 năm học bạ (trọng số Lớp 10 hệ số 1, Lớp 11 hệ số 2, Lớp 12 hệ số 3), cộng điểm ưu tiên và khuyến khích.',
      },
      {
        question: 'Điểm liệt trong kỳ thi tốt nghiệp THPT là bao nhiêu?',
        answer:
          'Mọi bài thi đều phải đạt trên 1,0 điểm (tức từ 1,25 điểm trở lên). Nếu có bất kỳ môn thi nào từ 1,0 điểm trở xuống thì thí sinh không đủ điều kiện công nhận tốt nghiệp dù ĐXTN ≥ 5,0.',
      },
      {
        question: 'Chứng chỉ IELTS 4.0 có được quy đổi thành điểm 10 xét tốt nghiệp không?',
        answer:
          'Theo quy chế mới từ năm 2025–2026, chứng chỉ ngoại ngữ đạt chuẩn giúp thí sinh được miễn thi môn Ngoại ngữ nhưng không còn quy đổi thành điểm 10 để cộng vào công thức tính ĐXTN như trước.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'doi-song-hoc-tap',
      'Tính Điểm Tốt Nghiệp THPT',
      'THPT Graduation Score',
      '/tinh-diem-xet-tot-nghiep-thpt/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-diem-trung-binh-mon/': {
    path: '/tinh-diem-trung-binh-mon/',
    kind: 'tool',
    siloId: 'doi-song-hoc-tap',
    title: 'Tính Điểm Trung Bình Môn THCS/THPT (TT 22) & GPA Đại Học 4.0',
    titleEn: 'Vietnam High School (Circular 22) & University 4.0 GPA Calculator',
    description:
      'Tính ĐTB môn học kỳ, cả năm & xếp loại học lực THCS/THPT chuẩn Thông tư 22/2021, tích hợp quy đổi điểm chữ (A–F) và GPA hệ 4.0 Đại học chuẩn Thông tư 08/2021.',
    descriptionEn:
      'Calculate Vietnam THCS/THPT subject averages under Circular 22/2021 and convert 10-scale university scores to 4.0 GPA & letter grades under Circular 08/2021.',
    keywords: [
      'tinh diem trung binh mon',
      'tinh diem gpa dai hoc 4.0',
      'thong tu 22 tinh diem trung binh',
      'quy doi diem he 10 sang he 4',
      'xep loai hoc luc thpt',
      'vietnam gpa calculator',
    ],
    h1: 'Công Cụ Tính Điểm Trung Bình Môn (Thông Tư 22) & GPA Đại Học Hệ 4.0',
    h1En: 'High School (Circular 22) & University 4.0 GPA Calculator',
    ogType: 'website',
    applicationCategory: 'EducationalApplication',
    howToName: 'Cách tính điểm trung bình môn THCS/THPT và GPA Đại học hệ 4.0',
    howToDescription:
      'Hỗ trợ đầy đủ 2 chế độ: tính ĐTBmHK/ĐTBmCN chuẩn Thông tư 22 và tính GPA tín chỉ hệ 4.0 cho sinh viên đại học.',
    howToTotalTime: 'PT2M',
    steps: [
      {
        name: 'Chọn chế độ THCS/THPT (Thông tư 22) hoặc Đại học (GPA 4.0)',
        text: 'Chuyển đổi nhanh giữa bảng tính điểm phổ thông và bảng tính GPA tín chỉ đại học.',
      },
      {
        name: 'Nhập danh sách điểm thành phần hoặc môn học + số tín chỉ',
        text: 'Với THCS/THPT nhập ĐĐGtx, giữa kỳ (×2), cuối kỳ (×3); với Đại học nhập điểm hệ 10, số tín chỉ và tùy chọn loại trừ môn không tính GPA (GDTC/GDQP).',
      },
      {
        name: 'Xem điểm trung bình, điểm chữ và xếp loại học lực',
        text: 'Hệ thống tự động làm tròn chuẩn quy chế và trả về xếp loại Xuất sắc, Giỏi/Tốt, Khá hoặc Trung bình.',
      },
    ],
    faqs: [
      {
        question: 'Công thức tính điểm trung bình môn học kỳ theo Thông tư 22/2021 là gì?',
        answer:
          'ĐTBmHK = (Tổng điểm đánh giá thường xuyên + 2 × Điểm giữa kỳ + 3 × Điểm cuối kỳ) / (Số đầu điểm thường xuyên + 5), làm tròn đến 1 chữ số thập phân.',
      },
      {
        question: 'Điểm trung bình cả năm (ĐTBmCN) tính theo tỷ lệ nào giữa HK1 và HK2?',
        answer:
          'ĐTBmCN = (ĐTBmHK1 + 2 × ĐTBmHK2) / 3. Học kỳ 2 có hệ số gấp đôi học kỳ 1.',
      },
      {
        question: 'GPA đại học bao nhiêu thì đạt bằng Giỏi hoặc Xuất sắc theo Thông tư 08/2021?',
        answer:
          'Theo thang 4.0 của Thông tư 08/2021/TT-BGDĐT: Xuất sắc từ 3,60 đến 4,00; Giỏi từ 3,20 đến 3,59; Khá từ 2,50 đến 3,19; Trung bình từ 2,00 đến 2,49.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'doi-song-hoc-tap',
      'Tính ĐTB Môn & GPA 4.0',
      'Subject Average & 4.0 GPA',
      '/tinh-diem-trung-binh-mon/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-chi-so-bmi-online/': {
    path: '/tinh-chi-so-bmi-online/',
    kind: 'tool',
    siloId: 'doi-song-hoc-tap',
    title: 'Tính Chỉ Số BMI Online Chuẩn Người Châu Á (IDI & WPRO) & Cân Nặng Lý Tưởng',
    titleEn: 'Asia-Pacific BMI & Ideal Weight Calculator (IDI & WPRO)',
    description:
      'Tính chỉ số BMI chuẩn cho người Việt Nam theo thang IDI & WPRO Châu Á – Thái Bình Dương (bình thường 18,5–22,9), tính cân nặng lý tưởng và ước tính năng lượng BMR/TDEE.',
    descriptionEn:
      'Calculate BMI using WHO Asia-Pacific (IDI & WPRO) thresholds tailored for Vietnamese adults (normal 18.5–22.9), plus healthy weight range and BMR/TDEE.',
    keywords: [
      'tinh chi so bmi online',
      'bmi chuan nguoi chau a',
      'can nang ly tuong theo chieu cao',
      'tinh calo bmr tdee',
      'asia pacific bmi calculator',
    ],
    h1: 'Công Cụ Tính Chỉ Số BMI Chuẩn Châu Á (IDI & WPRO) & Cân Nặng Lý Tưởng',
    h1En: 'Asia-Pacific BMI, Ideal Weight & TDEE Calculator',
    ogType: 'website',
    applicationCategory: 'HealthApplication',
    howToName: 'Cách tính chỉ số BMI chuẩn người Việt Nam và cân nặng lý tưởng',
    howToDescription:
      'Đo chỉ số khối cơ thể BMI theo ngưỡng Châu Á IDI & WPRO và xác định khoảng cân nặng chuẩn phù hợp chiều cao.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập chiều cao (cm) và cân nặng hiện tại (kg)',
        text: 'Điền số đo chính xác kèm giới tính, độ tuổi và mức vận động nếu muốn xem thêm BMR/TDEE.',
      },
      {
        name: 'Xem chỉ số BMI và phân loại theo thang IDI & WPRO Châu Á',
        text: 'So sánh trực quan ngưỡng gầy (<18,5), bình thường (18,5–22,9), thừa cân (23–24,9) và béo phì (≥25).',
      },
      {
        name: 'Kiểm tra khoảng cân nặng mục tiêu an toàn',
        text: 'Xem số kg cần tăng hoặc giảm để đưa BMI về vùng cân đối lý tưởng cho thể trạng người Việt.',
      },
    ],
    faqs: [
      {
        question: 'Tại sao người Việt Nam nên dùng thang BMI Châu Á (IDI & WPRO) thay vì thang WHO quốc tế?',
        answer:
          'Người Châu Á có tỷ lệ mỡ nội tạng cao hơn ở cùng mức BMI so với người Âu – Mỹ. Do đó ngưỡng bình thường của IDI & WPRO là 18,5–22,9 và thừa cân bắt đầu từ 23,0 (thay vì 25,0).',
      },
      {
        question: 'Công thức tính chỉ số BMI là gì?',
        answer:
          'BMI = Cân nặng (kg) / [Chiều cao (m) × Chiều cao (m)]. Ví dụ cao 1,68 m nặng 60 kg có BMI = 60 / (1,68 × 1,68) ≈ 21,26 (Bình thường).',
      },
      {
        question: 'Chỉ số BMI có áp dụng cho trẻ em, phụ nữ mang thai hoặc vận động viên tập tạ không?',
        answer:
          'Không hoàn toàn chính xác. Trẻ em dưới 18 tuổi đánh giá theo biểu đồ tăng trưởng tuổi/giới tính, phụ nữ mang thai theo chuẩn tăng cân thai kỳ và vận động viên nhiều cơ bắp nên đo thêm tỷ lệ mỡ cơ thể.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'doi-song-hoc-tap',
      'Tính Chỉ Số BMI Chuẩn Châu Á',
      'Asia-Pacific BMI',
      '/tinh-chi-so-bmi-online/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-tuoi-thai-ngay-du-sinh/': {
    path: '/tinh-tuoi-thai-ngay-du-sinh/',
    kind: 'tool',
    siloId: 'doi-song-hoc-tap',
    title: 'Tính Tuổi Thai & Ngày Dự Sinh Chính Xác Theo Kỳ Kinh Cuối / Siêu Âm',
    titleEn: 'Pregnancy Due Date, Gestational Age & Prenatal Milestones Calculator',
    description:
      'Tính nhanh tuổi thai (tuần + ngày), ngày dự sinh chuẩn quy tắc Naegele theo kỳ kinh cuối, ngày thụ thai hoặc siêu âm, kèm lịch các mốc khám thai quan trọng.',
    descriptionEn:
      'Calculate gestational age (weeks + days), estimated due date via LMP, conception date, or ultrasound, plus Vietnamese prenatal checkup milestones.',
    keywords: [
      'tinh tuoi thai ngay du sinh',
      'tinh ngay du sinh theo ky kinh cuoi',
      'cong thuc naegele',
      'lich kham thai quan trong',
      'pregnancy due date calculator',
    ],
    h1: 'Công Cụ Tính Tuổi Thai, Ngày Dự Sinh & Lịch Mốc Khám Thai',
    h1En: 'Pregnancy Due Date & Gestational Age Calculator',
    ogType: 'website',
    applicationCategory: 'HealthApplication',
    howToName: 'Cách tính tuổi thai và ngày dự sinh theo quy tắc Naegele',
    howToDescription:
      'Tính tuổi thai hiện tại (X tuần Y ngày), tam cá nguyệt và lịch các mốc siêu âm 12, 22, 32 tuần quan trọng.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Chọn phương pháp tính (Kỳ kinh cuối, Ngày thụ thai hoặc Siêu âm)',
        text: 'Mặc định tính theo ngày đầu kỳ kinh cuối (LMP) có điều chỉnh độ dài chu kỳ kinh nguyệt (21–35 ngày).',
      },
      {
        name: 'Nhập mốc ngày tương ứng',
        text: 'Chọn ngày đầu kỳ kinh cuối hoặc nhập tuổi thai bác sĩ ghi trên phiếu siêu âm gần nhất.',
      },
      {
        name: 'Xem tuổi thai hiện tại, ngày dự sinh và các mốc khám thai',
        text: 'Theo dõi số tuần + ngày thai, tỷ lệ hoàn thành 40 tuần thai kỳ và thời điểm đo độ mờ da gáy, siêu âm hình thái 4D.',
      },
    ],
    faqs: [
      {
        question: 'Quy tắc Naegele tính ngày dự sinh như thế nào?',
        answer:
          'Với chu kỳ kinh đều 28 ngày, ngày dự sinh = Ngày đầu kỳ kinh cuối + 280 ngày (40 tuần). Nếu chu kỳ dài hơn hoặc ngắn hơn 28 ngày, công cụ sẽ tự động cộng/trừ số ngày chênh lệch.',
      },
      {
        question: 'Tuổi thai theo siêu âm quý 1 khác với kỳ kinh cuối thì lấy theo mốc nào?',
        answer:
          'Nếu kỳ kinh không đều hoặc siêu âm 3 tháng đầu (tuần 8–12 đo chiều dài đầu mông CRL) lệch trên 5–7 ngày so với kỳ kinh cuối, bác sĩ sản khoa thường lấy mốc siêu âm quý 1 làm ngày dự sinh chuẩn.',
      },
      {
        question: 'Ba mốc siêu âm hình thái quan trọng nhất trong thai kỳ là tuần nào?',
        answer:
          'Ba mốc vàng mẹ bầu không nên bỏ lỡ là: tuần 11–13+6 (đo độ mờ da gáy, sàng lọc Double Test/NIPT), tuần 20–24 (siêu âm hình thái học 4D) và tuần 30–32 (đánh giá tăng trưởng, ngôi thai và nước ối).',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'doi-song-hoc-tap',
      'Tính Tuổi Thai & Dự Sinh',
      'Pregnancy Due Date',
      '/tinh-tuoi-thai-ngay-du-sinh/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/doc-so-thanh-chu/': {
    path: '/doc-so-thanh-chu/',
    kind: 'tool',
    siloId: 'doi-song-hoc-tap',
    title: 'Đọc Số Thành Chữ Tiếng Việt Chuẩn Hóa Đơn, Phiếu Thu (VNĐ)',
    titleEn: 'Number to Vietnamese Words Converter (Invoice & Receipt Format)',
    description:
      'Chuyển số tiền thành chữ tiếng Việt chuẩn ngữ pháp kế toán lên tới 18 chữ số (nghìn tỷ): xử lý chuẩn mốt, tư, lăm, lẻ/linh, nghìn/ngàn và sao chép 1 chạm.',
    descriptionEn:
      'Convert numbers & VND currency amounts (up to 18 digits) into proper Vietnamese invoice text with customizable lẻ/linh, nghìn/ngàn, and bốn/tư grammar.',
    keywords: [
      'doc so thanh chu',
      'chuyen so tien thanh chu tieng viet',
      'viet so tien bang chu hoa don',
      'doc so tien vnd',
      'vietnamese number to words',
    ],
    h1: 'Công Cụ Đọc Số Tiền Thành Chữ Tiếng Việt Chuẩn Hóa Đơn & Hợp Đồng',
    h1En: 'Number to Vietnamese Currency Words Converter',
    ogType: 'website',
    applicationCategory: 'UtilitiesApplication',
    howToName: 'Cách chuyển số tiền sang chữ tiếng Việt chuẩn kế toán',
    howToDescription:
      'Đổi nhanh bất kỳ số tiền nào thành văn bản tiếng Việt chuẩn ngữ pháp để điền hóa đơn VAT, phiếu thu chi và hợp đồng.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập số tiền hoặc dãy chữ số cần đọc',
        text: 'Gõ hoặc dán số tiền (hỗ trợ tối đa 18 chữ số nguyên và phần thập phân, tự bỏ qua dấu chấm/phẩy phân tách).',
      },
      {
        name: 'Tùy chỉnh phong cách đọc vùng miền',
        text: 'Chọn "lẻ" hoặc "linh", "nghìn" hoặc "ngàn", "bốn" hoặc "tư" và tùy chọn thêm chữ "chẵn" ở cuối hóa đơn.',
      },
      {
        name: 'Bấm Sao chép 1 chạm để dán vào hóa đơn hoặc hợp đồng',
        text: 'Nhận ngay cả hai phiên bản: có chữ "đồng" chuẩn tài chính và bản đọc số thuần không đơn vị.',
      },
    ],
    faqs: [
      {
        question: 'Khi nào số 1 và số 5 ở hàng đơn vị đọc là "mốt" và "lăm"?',
        answer:
          'Số 1 đọc là "mốt" khi chữ số hàng chục từ 2 trở lên (ví dụ 21 đọc hai mươi mốt, còn 11 đọc mười một). Số 5 đọc là "lăm" khi chữ số hàng chục từ 1 trở lên (15 mười lăm, 25 hai mươi lăm, còn 105 đọc một trăm lẻ năm).',
      },
      {
        question: 'Trên hóa đơn điện tử và phiếu thu nên dùng "lẻ" hay "linh"?',
        answer:
          'Cả hai cách viết "lẻ" và "linh" đều đúng chính tả tiếng Việt và được chấp nhận hợp lệ trên chứng từ kế toán. Miền Bắc thường chuộng "linh" và "nghìn", còn miền Nam hay dùng "lẻ" và "ngàn".',
      },
      {
        question: 'Công cụ hỗ trợ đọc số lớn tối đa đến bao nhiêu?',
        answer:
          'Công cụ hỗ trợ xử lý chính xác tuyệt đối bằng chuỗi/BigInt lên tới 18 chữ số nguyên (hàng trăm triệu tỷ đồng) mà không bị sai số làm tròn của dấu phẩy động.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'doi-song-hoc-tap',
      'Đọc Số Thành Chữ VNĐ',
      'Number to Words (VN)',
      '/doc-so-thanh-chu/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-tuoi-online/': {
    path: '/tinh-tuoi-online/',
    kind: 'tool',
    siloId: 'doi-song-hoc-tap',
    title: 'Tính Tuổi Online Chính Xác – Xem Con Giáp, Ngũ Hành & Cung Mệnh',
    titleEn: 'Exact Age, Vietnamese Zodiac (Con Giáp) & Cung Mệnh Calculator',
    description:
      'Tính chính xác tuổi hiện tại (năm, tháng, ngày sống), tuổi mụ Âm lịch, đếm ngược sinh nhật, cung hoàng đạo, Can Chi – Con Giáp, Ngũ Hành & Cung Mệnh Bát Trạch.',
    descriptionEn:
      'Calculate exact age (years, months, days), total days lived, next birthday countdown, Western zodiac, Lunar Can Chi, Five Elements & Bát Trạch Cung Mệnh.',
    keywords: [
      'tinh tuoi online',
      'tinh tuoi chinh xac theo ngay sinh',
      'xem con giap ngu hanh',
      'tinh cung menh bat trach',
      'tuoi mu la bao nhieu',
      'vietnam age zodiac calculator',
    ],
    h1: 'Công Cụ Tính Tuổi Chính Xác, Con Giáp & Cung Mệnh Theo Ngày Sinh',
    h1En: 'Exact Age, Vietnamese Zodiac & Cung Mệnh Calculator',
    ogType: 'website',
    applicationCategory: 'UtilitiesApplication',
    howToName: 'Cách tính tuổi chính xác, con giáp và cung mệnh theo ngày sinh',
    howToDescription:
      'Quy đổi ngày sinh dương lịch sang tuổi thực, tuổi mụ Âm lịch, Can Chi, Nạp Âm Ngũ Hành và Cung Phi Bát Trạch.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Chọn ngày tháng năm sinh Dương lịch và giới tính (Nam/Nữ)',
        text: 'Giới tính dùng để tính chính xác Cung Mệnh Bát Trạch (Đông Tứ Mệnh / Tây Tứ Mệnh).',
      },
      {
        name: 'Tùy chọn mốc ngày cần tính tuổi (mặc định là hôm nay)',
        text: 'Giữ ngày hiện tại hoặc chọn một ngày bất kỳ trong quá khứ/tương lai để tính tuổi tại mốc đó.',
      },
      {
        name: 'Xem tuổi thực, tuổi mụ, Can Chi và bản mệnh Ngũ Hành',
        text: 'Kiểm tra số ngày đã sống, đếm ngược sinh nhật kế tiếp, năm sinh Âm lịch chuẩn Tết Nguyên Đán và 4 hướng tốt.',
      },
    ],
    faqs: [
      {
        question: 'Tại sao sinh tháng 1 dương lịch đôi khi lại mang con giáp của năm trước?',
        answer:
          'Con giáp và Can Chi Việt Nam tính theo Tết Nguyên Đán Âm lịch (rơi vào cuối tháng 1 hoặc đầu tháng 2). Nếu ngày sinh nằm trước Mùng 1 Tết thì năm sinh Âm lịch thuộc về năm trước đó.',
      },
      {
        question: 'Cung Mệnh (Cung Phi) khác gì với Mệnh Ngũ Hành (Sinh Mệnh)?',
        answer:
          'Mệnh Ngũ Hành Nạp Âm giống nhau cho cả Nam và Nữ sinh cùng năm Âm lịch; còn Cung Mệnh Bát Trạch phụ thuộc cả năm sinh Âm lịch lẫn giới tính, thường dùng xem nhóm Đông/Tây Tứ Mệnh.',
      },
      {
        question: 'Tuổi mụ (tuổi Âm lịch) được tính như thế nào?',
        answer:
          'Tuổi mụ = Năm Âm lịch hiện tại − Năm sinh Âm lịch + 1. Trẻ mới sinh đã tính 1 tuổi mụ và sang mỗi dịp Tết Nguyên Đán tăng thêm 1 tuổi.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'doi-song-hoc-tap',
      'Tính Tuổi & Cung Mệnh',
      'Age & Zodiac Calculator',
      '/tinh-tuoi-online/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-cong-suat-dieu-hoa/': {
    path: '/tinh-cong-suat-dieu-hoa/',
    kind: 'tool',
    siloId: 'doi-song-hoc-tap',
    title: 'Tính Công Suất Điều Hòa (BTU / HP) Theo Diện Tích Phòng 2026',
    titleEn: 'Air Conditioner BTU & HP Sizing Calculator by Room Size',
    description:
      'Tính chính xác công suất điều hòa (BTU/h và HP ngựa) theo diện tích, chiều cao trần, hướng nắng Tây, số người ở và ước tính kWh điện tiêu thụ hàng tháng.',
    descriptionEn:
      'Calculate required air conditioner BTU/h and HP capacity from room area, ceiling height, west sun exposure, occupants, and estimated monthly kWh usage.',
    keywords: [
      'tinh cong suat dieu hoa',
      'tinh btu may lanh theo dien tich',
      'chon dieu hoa bao nhieu hp',
      'may lanh 1 hp cho phong bao nhieu m2',
      'ac btu sizing calculator',
    ],
    h1: 'Công Cụ Tính Công Suất Điều Hòa (BTU / HP) Theo Diện Tích Phòng',
    h1En: 'Air Conditioner BTU & HP Sizing Calculator',
    ogType: 'website',
    applicationCategory: 'UtilitiesApplication',
    howToName: 'Cách tính chọn công suất điều hòa (BTU/HP) phù hợp diện tích phòng',
    howToDescription:
      'Tính tổng phụ tải nhiệt lạnh từ thể tích phòng, hướng nắng và số người để chọn đúng máy 1 HP, 1.5 HP, 2 HP hay 2.5 HP.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập diện tích sàn (m²) hoặc chiều dài × rộng và chiều cao trần',
        text: 'Tiêu chuẩn cơ bản là 200 BTU/m³ (tương đương 600 BTU/m² với trần cao 3,0m).',
      },
      {
        name: 'Chọn mức độ nắng nóng, số người dùng và thiết bị tỏa nhiệt',
        text: 'Chọn phòng mát/tiêu chuẩn/hướng Tây nắng gắt (×1,2), số người thường xuyên trong phòng và máy tính/TV.',
      },
      {
        name: 'Xem mức BTU khuyến nghị, loại máy HP và điện năng kWh/tháng',
        text: 'Nhận ngay đề xuất công suất máy tối ưu (9.000–24.000 BTU) và ước tính số kWh cho máy Inverter so với máy thường.',
      },
    ],
    faqs: [
      {
        question: '1 HP (1 ngựa) điều hòa tương đương bao nhiêu BTU?',
        answer:
          'Trong dân dụng tại Việt Nam, 1 HP tương đương khoảng 9.000 BTU/h; 1.5 HP là 12.000 BTU/h; 2 HP là 18.000 BTU/h; và 2.5 HP là 24.000 BTU/h.',
      },
      {
        question: 'Phòng ngủ 15 m² nên lắp điều hòa 1 HP hay 1.5 HP?',
        answer:
          'Nếu trần ≤ 3m, kín và ít nắng thì 1 HP (9.000 BTU) vừa đủ. Nếu phòng hướng Tây nắng chiếu trực tiếp, tầng áp mái hoặc có từ 3 người trở lên, nên chọn 1.5 HP để máy làm mát nhanh và tiết kiệm điện hơn.',
      },
      {
        question: 'Điều hòa Inverter tiết kiệm điện hơn máy thường bao nhiêu phần trăm?',
        answer:
          'Khi bật liên tục từ 6–8 tiếng/ngày trong phòng đúng công suất, máy Inverter thường tiết kiệm 25%–35% điện năng so với máy thường.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'doi-song-hoc-tap',
      'Tính Công Suất Điều Hòa',
      'AC BTU / HP Sizing',
      '/tinh-cong-suat-dieu-hoa/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  // ===========================================================================
  // 6. SILO 5: CÔNG CỤ VĂN PHÒNG & TIỆN ÍCH SỐ (5 tools)
  // ===========================================================================
  '/tao-ma-qr-ngan-hang/': {
    path: '/tao-ma-qr-ngan-hang/',
    kind: 'tool',
    siloId: 'van-phong-tien-ich-so',
    title: 'Tạo Mã QR Ngân Hàng (VietQR) Miễn Phí – Tải Ảnh PNG Chuẩn NAPAS',
    titleEn: 'Free VietQR Bank Transfer QR Generator – Download PNG Cards',
    description:
      'Tạo mã QR chuyển khoản ngân hàng VietQR chuẩn EMVCo / NAPAS 247 cho 16 ngân hàng Việt Nam, kèm sẵn số tiền, nội dung và tải thẻ PNG quầy thu ngân miễn phí.',
    descriptionEn:
      'Generate EMVCo / NAPAS 247 VietQR payment QR codes for 16 major Vietnamese banks with optional amount, memo, and downloadable high-res PNG payment cards.',
    keywords: [
      'tao ma qr ngan hang',
      'tao ma vietqr mien phi',
      'qr chuyen khoan ngan hang',
      'napas 247 vietqr',
      'tai anh qr chuyen khoan png',
      'vietqr generator',
    ],
    h1: 'Công Cụ Tạo Mã QR Chuyển Khoản Ngân Hàng (VietQR) Miễn Phí',
    h1En: 'Free Vietnam Bank Transfer QR Code Generator (VietQR)',
    ogType: 'website',
    applicationCategory: 'UtilitiesApplication',
    howToName: 'Cách tạo mã QR chuyển khoản ngân hàng VietQR và tải ảnh thẻ PNG',
    howToDescription:
      'Tạo mã VietQR chuẩn EMVCo/NAPAS 247 ngay trên trình duyệt mà không cần gửi số tài khoản lên máy chủ.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Chọn ngân hàng thụ hưởng (BIN NAPAS 247) và nhập số tài khoản',
        text: 'Chọn nhanh Vietcombank, Techcombank, MB Bank, BIDV, VietinBank, ACB... và điền chính xác số tài khoản nhận tiền.',
      },
      {
        name: 'Điền tên chủ tài khoản, số tiền và nội dung (tùy chọn)',
        text: 'Bỏ trống số tiền nếu muốn tạo QR Tĩnh đặt tại quầy thu ngân; nhập sẵn số tiền và nội dung để tạo QR Động cho từng đơn hàng.',
      },
      {
        name: 'Chọn mẫu thẻ hiển thị và bấm Tải ảnh thẻ PNG',
        text: 'Chọn mẫu Gọn nhẹ, Thẻ chuẩn hoặc Quầy thu ngân, quét thử bằng app ngân hàng và tải ảnh PNG độ phân giải cao.',
      },
    ],
    faqs: [
      {
        question: 'Mã VietQR tạo trên Tính Nhanh VN có quét được trên tất cả app ngân hàng không?',
        answer:
          'Có. Công cụ mã hóa đúng chuẩn EMVCo / NAPAS 247 (GUID A000000727, dịch vụ QRIBFTTA và mã kiểm lỗi CRC-16/CCITT-FALSE) nên tương thích mọi app ngân hàng Việt Nam và ví điện tử hỗ trợ VietQR.',
      },
      {
        question: 'Tạo mã QR ngân hàng tại đây có bị lưu lại số tài khoản không?',
        answer:
          'Không. Toàn bộ chuỗi VietQR và ảnh PNG được vẽ cục bộ bằng HTML5 Canvas ngay trên thiết bị của bạn, không gửi thông tin tài khoản ra bên ngoài.',
      },
      {
        question: 'Khác biệt giữa QR Tĩnh (Tag 01 = 11) và QR Động (Tag 01 = 12) là gì?',
        answer:
          'QR Tĩnh không gắn sẵn số tiền để dùng lâu dài tại quầy thu ngân (khách tự nhập tiền). QR Động nhúng sẵn số tiền và nội dung chuyển khoản giúp người mua chỉ cần quét và xác nhận.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'van-phong-tien-ich-so',
      'Tạo Mã QR Ngân Hàng (VietQR)',
      'VietQR Generator',
      '/tao-ma-qr-ngan-hang/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/chuyen-chu-thuong-sang-chu-hoa/': {
    path: '/chuyen-chu-thuong-sang-chu-hoa/',
    kind: 'tool',
    siloId: 'van-phong-tien-ich-so',
    title: 'Chuyển Chữ Thường Sang Chữ Hoa & Xóa Dấu Tiếng Việt Online',
    titleEn: 'Vietnamese Text Case Converter & Diacritic Remover Online',
    description:
      'Chuyển đổi chữ tiếng Việt 1 chạm: CHỮ IN HOA, chữ in thường, Viết Hoa Đầu Từ, Viết hoa đầu câu, xóa dấu tiếng Việt (khong dau) và dọn khoảng trắng thừa.',
    descriptionEn:
      'One-click Vietnamese text formatter: UPPERCASE, lowercase, Title Case, Sentence case, strip Vietnamese accents (khong dau), clean extra spaces & export .txt.',
    keywords: [
      'chuyen chu thuong sang chu hoa',
      'chuyen chu hoa sang chu thuong',
      'viet hoa dau tu tieng viet',
      'xoa dau tieng viet online',
      'bo dau tieng viet khong dau',
      'vietnamese case converter',
    ],
    h1: 'Công Cụ Chuyển Chữ Thường Sang Chữ Hoa & Xóa Dấu Tiếng Việt',
    h1En: 'Vietnamese Case Converter & Diacritic Remover',
    ogType: 'website',
    applicationCategory: 'UtilitiesApplication',
    howToName: 'Cách chuyển chữ hoa thường và bỏ dấu tiếng Việt chuẩn Unicode',
    howToDescription:
      'Định dạng lại văn bản bị dính Caps Lock, chuẩn hóa danh sách họ tên hoặc xóa dấu tiếng Việt trong 1 cú nhấp chuột.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Dán hoặc nhập đoạn văn bản cần chuyển đổi',
        text: 'Dán nội dung từ Word, Excel, PDF hoặc email vào khung soạn thảo lớn.',
      },
      {
        name: 'Chọn kiểu chuyển đổi mong muốn',
        text: 'Bấm CHỮ IN HOA, chữ in thường, Viết Hoa Đầu Từ, Viết hoa đầu câu, Xóa dấu tiếng Việt hoặc Xóa khoảng trắng thừa.',
      },
      {
        name: 'Sao chép kết quả hoặc tải về dưới dạng tệp .txt',
        text: 'Bấm Sao chép 1 chạm hoặc Tải tệp .txt; có thể bấm Hoàn tác (Undo) nếu muốn quay lại trạng thái trước đó.',
      },
    ],
    faqs: [
      {
        question: 'Chức năng xóa dấu tiếng Việt có đổi đúng chữ "đ" và "Đ" không?',
        answer:
          'Có. Ngoài việc tách và bỏ toàn bộ dấu thanh/dấu mũ theo chuẩn Unicode NFD, công cụ xử lý riêng cặp chữ đ → d và Đ → D.',
      },
      {
        question: 'Có giới hạn độ dài văn bản khi chuyển chữ hoa thường không?',
        answer:
          'Không giới hạn cứng. Vì xử lý trực tiếp trên trình duyệt, bạn có thể dán hàng chục nghìn ký tự từ tài liệu dài và chuyển đổi tức thì.',
      },
      {
        question: 'Dữ liệu hợp đồng hay danh sách khách hàng tôi dán vào có an toàn không?',
        answer:
          'Hoàn toàn an toàn. Văn bản chỉ được xử lý tạm thời trong bộ nhớ trình duyệt trên thiết bị của bạn và không bao giờ gửi lên máy chủ.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'van-phong-tien-ich-so',
      'Chuyển Chữ Hoa & Xóa Dấu',
      'Case & Accent Converter',
      '/chuyen-chu-thuong-sang-chu-hoa/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/dem-so-tu-online/': {
    path: '/dem-so-tu-online/',
    kind: 'tool',
    siloId: 'van-phong-tien-ich-so',
    title: 'Đếm Số Từ Online, Đếm Ký Tự & Mật Độ Từ Khóa Tiếng Việt',
    titleEn: 'Vietnamese Word Counter, Character Count & Keyword Density',
    description:
      'Đếm chính xác số từ, ký tự có/không dấu cách, số câu, đoạn văn, thời gian đọc/thuyết trình và phân tích Top 5 từ khóa đơn & cụm 2 từ cho SEO và tiểu luận.',
    descriptionEn:
      'Real-time Vietnamese word & character counter with sentence/paragraph stats, reading time estimate, and Top 5 single-word & 2-word keyword density analysis.',
    keywords: [
      'dem so tu online',
      'dem ky tu online',
      'kiem tra mat do tu khoa seo',
      'dem so tu tieng viet',
      'tinh thoi gian doc bai viet',
      'vietnamese word counter',
    ],
    h1: 'Công Cụ Đếm Số Từ, Ký Tự & Phân Tích Mật Độ Từ Khóa Online',
    h1En: 'Vietnamese Word Counter & Keyword Density Analyzer',
    ogType: 'website',
    applicationCategory: 'UtilitiesApplication',
    howToName: 'Cách đếm số từ, ký tự và kiểm tra mật độ từ khóa bài viết',
    howToDescription:
      'Đo độ dài bài tiểu luận, kiểm tra giới hạn ký tự SEO và tối ưu mật độ từ khóa tiếng Việt theo thời gian thực.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Nhập hoặc dán bài viết vào khung văn bản',
        text: 'Hệ thống cập nhật tức thì số từ, ký tự có dấu cách, ký tự không dấu cách, số câu và số đoạn văn.',
      },
      {
        name: 'Kiểm tra thời gian đọc và giới hạn nền tảng',
        text: 'Xem ước tính thời gian đọc (200 từ/phút), thời gian thuyết trình (130 từ/phút) và mốc giới hạn Title/Meta SEO.',
      },
      {
        name: 'Phân tích bảng Top 5 từ khóa lặp nhiều nhất',
        text: 'Bật/tắt lọc từ nối tiếng Việt để kiểm tra mật độ từ đơn và cụm 2 từ ghép (bigram) tránh lỗi nhồi nhét từ khóa.',
      },
    ],
    faqs: [
      {
        question: 'Số từ đếm được có khớp với Microsoft Word và Google Docs không?',
        answer:
          'Rất sát (sai lệch dưới 1% với dấu câu đặc biệt đứng tách rời) vì công cụ tách từ theo chuẩn ranh giới Unicode hỗ trợ đầy đủ tiếng Việt có dấu và chữ số.',
      },
      {
        question: 'Mật độ từ khóa bao nhiêu phần trăm là tốt cho bài viết SEO?',
        answer:
          'Thông thường mật độ từ khóa chính nên giữ tự nhiên trong khoảng 1%–2,5% tổng số từ và tránh lặp máy móc gây giảm trải nghiệm người đọc.',
      },
      {
        question: 'Tại sao bảng mật độ lại thống kê cả cụm 2 từ (Bigram)?',
        answer:
          'Tiếng Việt giàu từ ghép hai âm tiết như "lãi suất", "ngân hàng", "thu nhập". Phân tích cụm 2 từ giúp đánh giá mật độ từ khóa chính xác hơn nhiều so với chỉ đếm âm tiết đơn.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'van-phong-tien-ich-so',
      'Đếm Số Từ & Ký Tự Online',
      'Word & Character Counter',
      '/dem-so-tu-online/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tinh-so-ngay-giua-hai-ngay/': {
    path: '/tinh-so-ngay-giua-hai-ngay/',
    kind: 'tool',
    siloId: 'van-phong-tien-ich-so',
    title: 'Tính Số Ngày Giữa Hai Ngày & Đếm Ngày Làm Việc Online 2026',
    titleEn: 'Date Difference & Working Days Calculator Online (2026)',
    description:
      'Đếm chính xác số ngày dương lịch, số tuần, số tháng và số ngày làm việc (trừ Thứ 7, Chủ Nhật) giữa 2 mốc thời gian, hoặc cộng/trừ N ngày hợp đồng nhanh chóng.',
    descriptionEn:
      'Count exact calendar days, weeks, months, and business days (Mon–Fri) between two dates, or add/subtract N calendar or working days.',
    keywords: [
      'tinh so ngay giua hai ngay',
      'dem so ngay lam viec',
      'cong tru ngay online',
      'tinh han hop dong theo ngay lam viec',
      'date difference working days calculator',
    ],
    h1: 'Công Cụ Tính Số Ngày Giữa Hai Mốc Thời Gian & Ngày Làm Việc',
    h1En: 'Date Difference & Working Days Calculator',
    ogType: 'website',
    applicationCategory: 'UtilitiesApplication',
    howToName: 'Cách đếm số ngày giữa hai mốc thời gian và tính ngày làm việc',
    howToDescription:
      'Đếm tổng số ngày lịch, tách ngày làm việc T2–T6 hoặc tìm nhanh ngày đáo hạn khi cộng/trừ N ngày.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Chọn chế độ Đếm khoảng cách ngày hoặc Cộng/Trừ ngày',
        text: 'Dùng chế độ Đếm khoảng cách để đo giữa 2 ngày, hoặc Cộng/Trừ ngày để tìm mốc đáo hạn 30/45/60 ngày.',
      },
      {
        name: 'Chọn mốc ngày và bật các tùy chọn phù hợp',
        text: 'Bật "Tính gộp ngày kết thúc (+1 ngày)" khi tính ngày nghỉ phép/lưu trú hoặc bật "Chỉ tính ngày làm việc (T2–T6)".',
      },
      {
        name: 'Xem tổng số ngày, số tuần và số ngày làm việc chi tiết',
        text: 'Kiểm tra ngay bảng tách riêng số ngày làm việc hành chính, số ngày Thứ 7 và số ngày Chủ Nhật.',
      },
    ],
    faqs: [
      {
        question: 'Khi nào nên bật tùy chọn "Tính gộp cả ngày kết thúc (+1 ngày)"?',
        answer:
          'Bật khi đếm cả ngày đầu và ngày cuối (ví dụ nghỉ phép từ Thứ Hai đến Thứ Tư là 3 ngày). Tắt khi đếm số đêm khách sạn hoặc số ngày tính lãi tiết kiệm (từ ngày 1 đến ngày 31 là 30 ngày).',
      },
      {
        question: 'Công cụ có tự tính đúng năm nhuận 29/02 không?',
        answer:
          'Có. Phép tính dùng mốc lịch dương chuẩn UTC nên xử lý chính xác tuyệt đối tháng 28/29/30/31 ngày và mọi năm nhuận.',
      },
      {
        question: 'Số ngày làm việc có trừ các ngày nghỉ Lễ Tết Việt Nam không?',
        answer:
          'Mặc định công cụ trừ toàn bộ Thứ 7 và Chủ Nhật. Nếu khoảng thời gian đi qua dịp Lễ/Tết (30/4, 2/9, Tết Nguyên Đán), bạn chỉ cần trừ thêm số ngày nghỉ lễ thực tế.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'van-phong-tien-ich-so',
      'Tính Số Ngày & Ngày Làm Việc',
      'Date & Working Days',
      '/tinh-so-ngay-giua-hai-ngay/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  '/tao-mat-khau-ngau-nhien/': {
    path: '/tao-mat-khau-ngau-nhien/',
    kind: 'tool',
    siloId: 'van-phong-tien-ich-so',
    title: 'Tạo Mật Khẩu Mạnh Ngẫu Nhiên Bảo Mật Cao – Web Crypto CSPRNG',
    titleEn: 'Secure Random Password Generator – Web Crypto CSPRNG & Entropy',
    description:
      'Tạo mật khẩu mạnh ngẫu nhiên từ 8 đến 64 ký tự cục bộ bằng thuật toán mã hóa Web Crypto CSPRNG, lọc ký tự dễ nhầm (0, O, l, 1), đo Entropy (bit) và sao chép 1 chạm.',
    descriptionEn:
      'Generate cryptographically secure random passwords (8–64 chars) locally using window.crypto.getRandomValues with entropy rating and 1-click copy.',
    keywords: [
      'tao mat khau manh ngau nhien',
      'random password generator',
      'tao mat khau bao mat cao',
      'kiem tra do manh mat khau entropy',
      'web crypto password generator',
    ],
    h1: 'Công Cụ Tạo Mật Khẩu Mạnh Ngẫu Nhiên Bảo Mật Cao (CSPRNG)',
    h1En: 'Secure Random Password Generator (Web Crypto CSPRNG)',
    ogType: 'website',
    applicationCategory: 'UtilitiesApplication',
    howToName: 'Cách tạo mật khẩu mạnh ngẫu nhiên an toàn cho tài khoản ngân hàng & email',
    howToDescription:
      'Tùy chỉnh độ dài và tập ký tự để sinh mật khẩu chuẩn bảo mật CSPRNG ngay trên trình duyệt mà không lưu qua máy chủ.',
    howToTotalTime: 'PT1M',
    steps: [
      {
        name: 'Chọn độ dài mật khẩu mong muốn (khuyến nghị 14–20 ký tự)',
        text: 'Kéo thanh trượt độ dài từ 8 đến 64 ký tự để tăng số bit Entropy bảo mật.',
      },
      {
        name: 'Bật các nhóm ký tự và bộ lọc ký tự dễ nhầm',
        text: 'Kết hợp Chữ hoa, Chữ thường, Số, Ký tự đặc biệt và bật lọc ký tự dễ nhầm (0, O, l, 1, I) nếu cần gõ tay.',
      },
      {
        name: 'Kiểm tra thang đo Entropy và sao chép mật khẩu',
        text: 'Bấm Tạo mới nếu muốn chuỗi khác và bấm Sao chép để lưu vào trình quản lý mật khẩu của bạn.',
      },
    ],
    faqs: [
      {
        question: 'Mật khẩu tạo ở đây có bị lưu lại hoặc gửi qua mạng không?',
        answer:
          'Tuyệt đối không. Thuật toán sử dụng window.crypto.getRandomValues chạy hoàn toàn trong bộ nhớ tạm trình duyệt trên máy của bạn và không truyền bất kỳ dữ liệu nào ra ngoài.',
      },
      {
        question: 'Chỉ số Entropy (bit) bao nhiêu là đủ an toàn cho tài khoản ngân hàng?',
        answer:
          'Từ 65 bit trở lên đạt mức Mạnh (an toàn cho email và ngân hàng), và từ 90 bit trở lên đạt mức Rất mạnh trước các dàn máy tính bẻ khóa hiện đại.',
      },
      {
        question: 'Tại sao độ dài mật khẩu quan trọng hơn việc thêm nhiều ký tự đặc biệt?',
        answer:
          'Mỗi ký tự bổ sung nhân số tổ hợp khả dĩ lên hàng chục lần theo hàm mũ, nên mật khẩu 16 ký tự ngẫu nhiên an toàn hơn gấp hàng triệu lần so với mật khẩu 8 ký tự.',
      },
    ],
    breadcrumbs: toolBreadcrumbs(
      'van-phong-tien-ich-so',
      'Tạo Mật Khẩu Mạnh',
      'Password Generator',
      '/tao-mat-khau-ngau-nhien/'
    ),
    priority: '0.9',
    changefreq: 'monthly',
  },

  // ===========================================================================
  // 7. TRUST & LEGAL PAGES (4 routes)
  // ===========================================================================
  '/gioi-thieu/': {
    path: '/gioi-thieu/',
    kind: 'trust',
    title: 'Giới Thiệu Tính Nhanh VN – Sứ Mệnh & Tiêu Chuẩn Dữ Liệu 2026',
    titleEn: 'About Tính Nhanh VN – Our Mission & 2026 Calculation Standards',
    description:
      'Tìm hiểu về Tính Nhanh VN: nền tảng 27 công cụ tính toán tài chính, thuế TNCN, sàn TMĐT, BĐS và tiện ích số chuẩn quy định Việt Nam 2026, minh bạch và miễn phí.',
    descriptionEn:
      'Learn about Tính Nhanh VN: a free, privacy-first suite of 27 Vietnam-localized finance, tax, e-commerce, and everyday calculation tools updated for 2026.',
    keywords: [
      'gioi thieu tinh nhanh vn',
      've tinh nhanh vn',
      'tieu chuan du lieu tinh nhanh vn',
      'cong cu tinh toan viet nam 2026',
      'about tinh nhanh vn',
    ],
    h1: 'Giới Thiệu Về Tính Nhanh VN – Nền Tảng Công Cụ Tính Toán & Tiện Ích Trực Tuyến Chuẩn Việt Nam 2026',
    h1En: 'About Tính Nhanh VN – Vietnam 2026 Online Calculators & Utilities Hub',
    ogType: 'article',
    schemaPageType: 'AboutPage',
    steps: [],
    faqs: [
      {
        question: 'Nguồn văn bản pháp lý nào được dùng để xây dựng công thức trên Tính Nhanh VN?',
        answer:
          'Các công thức tài chính và thuế được đối chiếu trực tiếp với văn bản hiện hành của Quốc hội, Chính phủ và Bộ Tài chính/Bộ Công Thương/Bộ GD&ĐT như Luật BHXH 2024, biểu thuế TNCN 5 bậc 2026, QĐ 2892/QĐ-BCT, TT 155/2025/TT-BTC, NĐ 51/2025/NĐ-CP và TT 22/2021/TT-BGDĐT.',
      },
      {
        question: 'Tính Nhanh VN có thu phí hoặc giới hạn lượt tính không?',
        answer:
          'Không. Tất cả 27 công cụ đều miễn phí 100%, không yêu cầu tạo tài khoản và không giới hạn số lượt tra cứu.',
      },
    ],
    breadcrumbs: trustBreadcrumbs('Giới thiệu', 'About Us', '/gioi-thieu/'),
    priority: '0.5',
    changefreq: 'yearly',
  },

  '/chinh-sach-bao-mat/': {
    path: '/chinh-sach-bao-mat/',
    kind: 'trust',
    title: 'Chính Sách Bảo Mật Thông Tin – Tính Nhanh VN',
    titleEn: 'Privacy Policy – Tính Nhanh VN',
    description:
      'Cam kết bảo mật dữ liệu tại Tính Nhanh VN: mọi phép tính lương, thuế, mã VietQR và tạo mật khẩu chạy 100% cục bộ trên trình duyệt, không thu thập dữ liệu tài chính.',
    descriptionEn:
      'Read Tính Nhanh VN’s privacy policy: all salary, tax, VietQR, and password calculations execute 100% locally in your browser without server-side financial data storage.',
    keywords: [
      'chinh sach bao mat tinh nhanh vn',
      'quyen rieng tu nguoi dung',
      'bao mat du lieu tinh toan',
      'privacy policy tinh nhanh vn',
    ],
    h1: 'Chính Sách Bảo Mật Dữ Liệu Người Dùng – Tính Nhanh VN',
    h1En: 'User Data Privacy Policy – Tính Nhanh VN',
    ogType: 'article',
    schemaPageType: 'WebPage',
    steps: [],
    faqs: [
      {
        question: 'Tính Nhanh VN có lưu trữ thông tin lương, số tài khoản ngân hàng hay mật khẩu tôi nhập không?',
        answer:
          'Không bao giờ. Toàn bộ dữ liệu nhập vào các bảng tính chỉ tồn tại tạm thời trong bộ nhớ trình duyệt trên thiết bị của bạn và không được gửi về máy chủ.',
      },
      {
        question: 'Trang web sử dụng localStorage của trình duyệt để lưu thông tin gì?',
        answer:
          'Trình duyệt chỉ lưu cục bộ các tùy chọn giao diện (ngôn ngữ VI/EN, chế độ Sáng/Tối) và danh sách 3 công cụ bạn vừa mở gần nhất để thuận tiện quay lại; bạn có thể xóa bất cứ lúc nào.',
      },
    ],
    breadcrumbs: trustBreadcrumbs('Chính sách bảo mật', 'Privacy Policy', '/chinh-sach-bao-mat/'),
    priority: '0.5',
    changefreq: 'yearly',
  },

  '/dieu-khoan-su-dung/': {
    path: '/dieu-khoan-su-dung/',
    kind: 'trust',
    title: 'Điều Khoản Sử Dụng & Miễn Trừ Trách Nhiệm – Tính Nhanh VN',
    titleEn: 'Terms of Use & Legal Disclaimer – Tính Nhanh VN',
    description:
      'Quy định điều khoản sử dụng và phạm vi miễn trừ trách nhiệm khi tra cứu kết quả ước tính thuế, bảo hiểm, lãi vay, xây dựng và y tế trên Tính Nhanh VN.',
    descriptionEn:
      'Terms of use and disclaimer clarifying that financial, tax, construction, and health calculations on Tính Nhanh VN are provided for informational reference.',
    keywords: [
      'dieu khoan su dung tinh nhanh vn',
      'mien tru trach nhiem',
      'quy dinh su dung website',
      'terms of use tinh nhanh vn',
    ],
    h1: 'Điều Khoản Sử Dụng & Miễn Trừ Trách Nhiệm – Tính Nhanh VN',
    h1En: 'Terms of Use & Legal Disclaimer – Tính Nhanh VN',
    ogType: 'article',
    schemaPageType: 'WebPage',
    steps: [],
    faqs: [
      {
        question: 'Kết quả tính toán trên Tính Nhanh VN có thay thế tư vấn thuế, pháp lý hoặc y khoa chính thức không?',
        answer:
          'Không. Mọi kết quả chỉ mang tính tham khảo nhanh và minh họa công thức. Khi lập hồ sơ quyết toán thuế, ký hợp đồng tín dụng/nhà đất hoặc theo dõi sức khỏe, bạn cần đối chiếu trực tiếp với cơ quan chuyên môn, ngân hàng hoặc bác sĩ.',
      },
      {
        question: 'Tôi có thể trích dẫn kết quả hoặc chia sẻ đường dẫn công cụ lên mạng xã hội không?',
        answer:
          'Có. Bạn được tự do chia sẻ đường dẫn và sử dụng kết quả tính toán cho nhu cầu cá nhân, học tập và tham khảo công việc.',
      },
    ],
    breadcrumbs: trustBreadcrumbs('Điều khoản sử dụng', 'Terms of Use', '/dieu-khoan-su-dung/'),
    priority: '0.5',
    changefreq: 'yearly',
  },

  '/lien-he/': {
    path: '/lien-he/',
    kind: 'trust',
    title: 'Liên Hệ, Báo Lỗi & Góp Ý Cập Nhật Công Cụ – Tính Nhanh VN',
    titleEn: 'Contact Us, Feedback & Tool Requests – Tính Nhanh VN',
    description:
      'Gửi góp ý, báo lỗi công thức, đề xuất công cụ tính toán mới hoặc yêu cầu cập nhật biểu phí/thuế 2026 tới đội ngũ phát triển Tính Nhanh VN.',
    descriptionEn:
      'Reach out to the Tính Nhanh VN team to report formula issues, suggest new Vietnamese calculators, or request 2026 regulatory updates.',
    keywords: [
      'lien he tinh nhanh vn',
      'gop y tinh nhanh vn',
      'bao loi cong cu tinh toan',
      'contact tinh nhanh vn',
    ],
    h1: 'Liên Hệ & Góp Ý Cập Nhật Công Thức – Tính Nhanh VN',
    h1En: 'Contact Us & Formula Feedback – Tính Nhanh VN',
    ogType: 'article',
    schemaPageType: 'ContactPage',
    steps: [],
    faqs: [
      {
        question: 'Tôi phát hiện thay đổi biểu phí sàn hoặc quy định thuế mới thì báo ở đâu?',
        answer:
          'Bạn có thể gửi thông tin kèm đường dẫn văn bản quy định qua biểu mẫu trên trang Liên hệ để đội ngũ kỹ thuật kiểm chứng và cập nhật sớm nhất.',
      },
      {
        question: 'Tôi có thể đề xuất thêm công cụ tính toán mới không?',
        answer:
          'Hoàn toàn được. Tính Nhanh VN luôn ưu tiên phát triển các công cụ thiết thực được người dùng Việt Nam đề xuất nhiều nhất.',
      },
    ],
    breadcrumbs: trustBreadcrumbs('Liên hệ', 'Contact', '/lien-he/'),
    priority: '0.5',
    changefreq: 'yearly',
  },
};

export const ALL_SEO_ROUTES: string[] = Object.keys(SEO_CONFIG);

export function normalizeSeoPath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.split('?')[0].split('#')[0].trim();
  if (!cleaned || cleaned === '/') return '/';
  const withLeading = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function getRouteSeoConfig(pathname: string): RouteSeoConfig {
  const normalized = normalizeSeoPath(pathname);
  return SEO_CONFIG[normalized] ?? SEO_CONFIG['/'];
}

export function resolveSiteOrigin(baseUrl?: string): string {
  if (baseUrl && /^https?:\/\//i.test(baseUrl.trim())) {
    return baseUrl.trim().replace(/\/+$/, '');
  }
  return SEO_DEFAULT_DOMAIN;
}

export function resolveCanonicalUrl(pathname: string, baseUrl?: string): string {
  const origin = resolveSiteOrigin(baseUrl);
  const normalized = normalizeSeoPath(pathname);
  return normalized === '/' ? `${origin}/` : `${origin}${normalized}`;
}

export interface SeoItemListEntry {
  name: string;
  path: string;
}

export function buildJsonLdSchemas(
  pathname: string,
  baseUrl?: string,
  lang: 'vi' | 'en' = 'vi',
  itemListEntries?: SeoItemListEntry[]
): Record<string, unknown>[] {
  const config = getRouteSeoConfig(pathname);
  const origin = resolveSiteOrigin(baseUrl);
  const canonicalUrl = resolveCanonicalUrl(config.path, origin);
  const isEn = lang === 'en';
  const activeName = isEn ? config.h1En : config.h1;
  const activeDesc = isEn ? config.descriptionEn : config.description;

  const publisher = {
    '@type': 'Organization',
    name: SEO_SITE_NAME,
    url: `${origin}/`,
  };

  const schemas: Record<string, unknown>[] = [];

  if (config.kind === 'home') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SEO_SITE_NAME,
      url: `${origin}/`,
      inLanguage: isEn ? 'en' : 'vi',
      description: activeDesc,
      publisher,
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${origin}/?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    });

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SEO_SITE_NAME,
      url: `${origin}/`,
      email: CONTACT_EMAIL,
      description: config.description,
    });

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: SEO_SITE_NAME,
      url: canonicalUrl,
      inLanguage: isEn ? 'en' : 'vi',
      applicationCategory: config.applicationCategory ?? 'FinanceApplication',
      operatingSystem: 'All',
      description: activeDesc,
      publisher,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'VND',
      },
    });

    const listItems: SeoItemListEntry[] =
      itemListEntries && itemListEntries.length > 0
        ? itemListEntries
        : Object.values(SEO_CONFIG)
            .filter((entry) => entry.kind === 'tool')
            .map((entry) => ({
              name: isEn ? entry.h1En : entry.h1,
              path: entry.path,
            }));

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: activeName,
      url: `${origin}/`,
      numberOfItems: listItems.length,
      itemListElement: listItems.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: resolveCanonicalUrl(item.path, origin),
      })),
    });
  } else if (config.kind === 'tool') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: activeName,
      url: canonicalUrl,
      inLanguage: isEn ? 'en' : 'vi',
      applicationCategory: config.applicationCategory ?? 'UtilitiesApplication',
      operatingSystem: 'All',
      description: activeDesc,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'VND',
      },
      publisher,
      provider: publisher,
    });

    if (config.steps.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: config.howToName ?? config.h1,
        description: config.howToDescription ?? config.description,
        totalTime: config.howToTotalTime ?? 'PT1M',
        publisher,
        step: config.steps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.name,
          text: step.text,
        })),
      });
    }
  } else {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': config.schemaPageType ?? 'WebPage',
      name: activeName,
      url: canonicalUrl,
      inLanguage: isEn ? 'en' : 'vi',
      description: activeDesc,
      publisher,
      isPartOf: {
        '@type': 'WebSite',
        name: SEO_SITE_NAME,
        url: `${origin}/`,
      },
    });
  }

  // BreadcrumbList schema for all non-home routes
  if (config.breadcrumbs.length > 1) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: config.breadcrumbs.map((crumb, index) => {
        const itemPath = crumb.hash
          ? `${resolveCanonicalUrl(crumb.path, origin)}#${crumb.hash}`
          : resolveCanonicalUrl(crumb.path, origin);
        return {
          '@type': 'ListItem',
          position: index + 1,
          name: isEn ? crumb.nameEn : crumb.name,
          item: itemPath,
        };
      }),
    });
  }

  // FAQPage schema when FAQs exist
  if (config.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: config.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return schemas;
}

export interface ResolvedRouteSeo {
  config: RouteSeoConfig;
  title: string;
  description: string;
  keywordsContent: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  jsonLdSchemas: Record<string, unknown>[];
}

export function buildResolvedRouteSeo(
  pathname: string,
  baseUrl?: string,
  lang: 'vi' | 'en' = 'vi',
  itemListEntries?: SeoItemListEntry[]
): ResolvedRouteSeo {
  const config = getRouteSeoConfig(pathname);
  const canonicalUrl = resolveCanonicalUrl(config.path, baseUrl);
  const isEn = lang === 'en';

  return {
    config,
    title: isEn ? config.titleEn : config.title,
    description: isEn ? config.descriptionEn : config.description,
    keywordsContent: config.keywords.join(', '),
    canonicalUrl,
    ogType: config.ogType,
    jsonLdSchemas: buildJsonLdSchemas(config.path, baseUrl, lang, itemListEntries),
  };
}
