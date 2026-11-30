export type SiloId =
  | 'luong-thue-bhxh'
  | 'san-tmdt'
  | 'tai-chinh-ca-nhan'
  | 'doi-song-hoc-tap'
  | 'van-phong-tien-ich-so';

export interface SiloDefinition {
  id: SiloId;
  name: string;
  shortNavLabel: string;
  description: string;
  regulationTag: string;
}

export const SILOS: SiloDefinition[] = [
  {
    id: 'luong-thue-bhxh',
    name: 'Lương, Thuế & BHXH',
    shortNavLabel: 'Lương & Thuế',
    description:
      'Tính lương Gross sang Net, thuế TNCN biểu 5 bậc mới (giảm trừ 15,5 triệu/6,2 triệu) và BHXH 1 lần theo Luật BHXH 2024.',
    regulationTag: 'Cập nhật biểu thuế 2026 & Luật BHXH 2024',
  },
  {
    id: 'san-tmdt',
    name: 'Sàn TMĐT & Nhập Hàng',
    shortNavLabel: 'TMĐT & Nhập Hàng',
    description:
      'Tính phí sàn Shopee/TikTok Shop 2026 (thuế 1,5%, Affiliate, ROAS), giá vốn nhập hàng Taobao/1688 về Việt Nam và chiết khấu chồng voucher.',
    regulationTag: 'Phí sàn 2026 · Nhập hàng TQ & Định giá bán',
  },
  {
    id: 'tai-chinh-ca-nhan',
    name: 'Tài Chính & Bất Động Sản',
    shortNavLabel: 'Tài Chính & BĐS',
    description:
      'Tính lãi suất vay ngân hàng, gửi tiết kiệm, lãi suất kép, giá lăn bánh ô tô 2026 và thuế phí chuyển nhượng sang tên nhà đất.',
    regulationTag: 'Ngân hàng · Ô tô 2026 & Công chứng TT 257',
  },
  {
    id: 'doi-song-hoc-tap',
    name: 'Đời Sống, Văn Phòng & Học Tập',
    shortNavLabel: 'Đời Sống & Học Tập',
    description:
      'Tiền điện EVN 5 bậc mới, đổi Dương sang Âm lịch UTC+7, đọc số thành chữ hóa đơn, tuổi thai/dự sinh, điểm THPT, GPA đại học và BMI.',
    regulationTag: 'EVN 5 bậc · Thông tư 22 & Tiện ích hàng ngày',
  },
  {
    id: 'van-phong-tien-ich-so',
    name: 'Công Cụ Văn Phòng & Tiện Ích Số',
    shortNavLabel: 'Tiện Ích Số',
    description:
      'Tạo mã QR chuyển khoản ngân hàng VietQR chuẩn EMVCo/NAPAS 247 tải ảnh PNG tức thì ngay trên trình duyệt, không cần đăng nhập.',
    regulationTag: 'VietQR NAPAS 247 · Tiện ích trực tuyến miễn phí',
  },
];

export interface WorkedExample {
  title: string;
  scenario: string;
  calculationSummary: string;
  resultHighlight: string;
  relatedLink?: {
    label: string;
    slug: string;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CalculatorMeta {
  slug: string; // Always starts and ends with '/', e.g. '/tinh-luong-gross-sang-net/'
  siloId: SiloId;
  title: string;
  shortTitle: string;
  cardSummary: string;
  seoTitle: string;
  seoDescription: string;
  regulationNote: string;
  keywords: string[];
  formulaPoints: { label: string; detail: string }[];
  legalNotes: string[];
  workedExamples: WorkedExample[];
  faqs: FaqItem[];
  relatedSlugs: string[];
}

export const HOME_META = {
  slug: '/',
  seoTitle: 'Tính Nhanh VN – 20 Công Cụ Tính Lương, Thuế 2026, BĐS, Ô Tô, Sàn TMĐT & VietQR',
  seoDescription:
    'Cổng 20 công cụ tính toán trực tuyến chuẩn Việt Nam 2026: Lương Gross-Net, Thuế TNCN 5 bậc, Phí Shopee/TikTok, Nhập hàng Taobao/1688, Giá lăn bánh ô tô, Thuế nhà đất, Tạo mã VietQR, Điện EVN 5 bậc & GPA.',
  faqs: [
    {
      question: 'Các công cụ trên Tính Nhanh VN có cập nhật theo quy định năm 2026 không?',
      answer:
        'Có. Toàn bộ 20 động cơ tính toán đã được cập nhật theo các mốc áp dụng năm 2026: giảm trừ gia cảnh 15,5 triệu/6,2 triệu và biểu thuế TNCN 5 bậc mới, biểu giá điện sinh hoạt EVN 5 bậc theo Quyết định 2892/QĐ-BCT (từ 01/11/2026), biểu phí sàn Shopee/TikTok Shop kèm khấu trừ thuế 1,5%, chuẩn VietQR NAPAS 247, lệ phí trước bạ ô tô/nhà đất và Luật BHXH 2024.',
    },
    {
      question: 'Dữ liệu tôi nhập vào các bảng tính có được lưu trữ trên máy chủ không?',
      answer:
        'Không. Mọi phép tính trên Tính Nhanh VN đều thực hiện trực tiếp ngay trên trình duyệt của bạn, tốc độ tức thì và đảm bảo tuyệt đối quyền riêng tư về thu nhập, doanh thu hay số liệu cá nhân.',
    },
    {
      question: 'Tôi có thể sao chép bảng kết quả tính toán để gửi báo cáo hoặc đối chiếu không?',
      answer:
        'Có. Mọi công cụ đều tích hợp nút "Sao chép kết quả" giúp sao chép nhanh bản tóm tắt đầy đủ các chỉ số chính cùng bảng diễn giải chi tiết từng bước.',
    },
  ] as FaqItem[],
};
