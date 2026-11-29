export type SiloId = 'luong-thue-bhxh' | 'san-tmdt' | 'tai-chinh-ca-nhan' | 'doi-song-hoc-tap';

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
    name: 'Sàn TMĐT Shopee/TikTok',
    shortNavLabel: 'Sàn TMĐT',
    description:
      'Tính chi tiết phí cố định, phí thanh toán 6%, phí hạ tầng 3.000₫, khấu trừ thuế 1,5%, hoa hồng Affiliate và Break-even ROAS.',
    regulationTag: 'Biểu phí sàn TMĐT & thuế khấu trừ 2026',
  },
  {
    id: 'tai-chinh-ca-nhan',
    name: 'Tài Chính Cá Nhân',
    shortNavLabel: 'Tài Chính',
    description:
      'Lập lịch trả nợ vay ngân hàng theo dư nợ giảm dần hoặc lãi phẳng và hoạch định tích lũy dài hạn bằng lãi suất kép.',
    regulationTag: 'Bảng phân bổ trả nợ & tăng trưởng từng năm',
  },
  {
    id: 'doi-song-hoc-tap',
    name: 'Tiện Ích Đời Sống & Học Tập',
    shortNavLabel: 'Đời Sống',
    description:
      'Tính tiền điện sinh hoạt EVN biểu 5 bậc mới (từ 01/11/2026), đổi Dương lịch sang Âm lịch UTC+7, điểm xét tốt nghiệp THPT và chỉ số BMI.',
    regulationTag: 'QĐ 2892/QĐ-BCT (EVN 5 bậc) & Thông tư 24/BGDĐT',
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
  seoTitle: 'Tính Nhanh VN – Công Cụ Tính Lương, Thuế 2026, Phí Sàn TMĐT & Tiện Ích',
  seoDescription:
    'Cổng 11 công cụ tính toán trực tuyến chuẩn Việt Nam 2026: Lương Gross-Net, Thuế TNCN 5 bậc, Phí Shopee/TikTok Shop, Lãi vay, Lãi kép, BHXH 1 lần, Tiền điện EVN 5 bậc, Âm lịch, Điểm THPT và BMI.',
  faqs: [
    {
      question: 'Các công cụ trên Tính Nhanh VN có cập nhật theo quy định năm 2026 không?',
      answer:
        'Có. Toàn bộ động cơ tính toán đã được cập nhật theo các mốc áp dụng năm 2026: giảm trừ gia cảnh 15,5 triệu/6,2 triệu và biểu thuế TNCN 5 bậc mới, biểu giá điện sinh hoạt EVN 5 bậc theo Quyết định 2892/QĐ-BCT (từ 01/11/2026), biểu phí sàn Shopee/TikTok Shop kèm khấu trừ thuế 1,5% và Luật BHXH 2024.',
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
