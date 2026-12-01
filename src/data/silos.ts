export type SiloId =
  | 'luong-thue-bhxh'
  | 'san-tmdt'
  | 'tai-chinh-ca-nhan'
  | 'doi-song-hoc-tap'
  | 'van-phong-tien-ich-so';

export interface SiloDefinition {
  id: SiloId;
  name: string;
  homeHeading?: string;
  shortNavLabel: string;
  description: string;
  regulationTag: string;
}

export const SILOS: SiloDefinition[] = [
  {
    id: 'luong-thue-bhxh',
    name: 'Lương, Thuế & BHXH',
    homeHeading: 'Công cụ tính lương, thuế thu nhập cá nhân & bảo hiểm xã hội',
    shortNavLabel: 'Lương & Thuế',
    description:
      'Tính lương Gross Net, tính thuế thu nhập cá nhân biểu 5 bậc mới (giảm trừ 15,5 triệu/6,2 triệu) và tính bảo hiểm xã hội 1 lần theo Luật BHXH 2024.',
    regulationTag: 'Cập nhật biểu thuế 2026 & Luật BHXH 2024',
  },
  {
    id: 'san-tmdt',
    name: 'Sàn TMĐT & Nhập Hàng',
    homeHeading: 'Công cụ kinh doanh & thương mại điện tử',
    shortNavLabel: 'TMĐT & Nhập Hàng',
    description:
      'Công cụ tính toán online phí sàn Shopee/TikTok Shop 2026 (thuế 1,5%, Affiliate, ROAS), giá vốn nhập hàng Taobao/1688 về Việt Nam và chiết khấu khuyến mãi.',
    regulationTag: 'Phí sàn 2026 · Nhập hàng TQ & Định giá bán',
  },
  {
    id: 'tai-chinh-ca-nhan',
    name: 'Tài Chính & Bất Động Sản',
    homeHeading: 'Công cụ tài chính, khoản vay, bất động sản & ô tô',
    shortNavLabel: 'Tài Chính & BĐS',
    description:
      'Công cụ tài chính online giúp tính khoản vay ngân hàng, gửi tiết kiệm, lãi suất kép, tính giá lăn bánh ô tô 2026 và thuế phí chuyển nhượng sang tên nhà đất.',
    regulationTag: 'Ngân hàng · Ô tô 2026 & Công chứng TT 257',
  },
  {
    id: 'doi-song-hoc-tap',
    name: 'Đời Sống, Văn Phòng & Học Tập',
    homeHeading: 'Công cụ điện, sinh hoạt, sức khỏe & giáo dục',
    shortNavLabel: 'Đời Sống & Học Tập',
    description:
      'Máy tính online hỗ trợ tính tiền điện sinh hoạt EVN 5 bậc mới, đổi Dương sang Âm lịch UTC+7, đọc số thành chữ hóa đơn, tuổi thai, điểm THPT, GPA và BMI.',
    regulationTag: 'EVN 5 bậc · Thông tư 22 & Tiện ích hàng ngày',
  },
  {
    id: 'van-phong-tien-ich-so',
    name: 'Công Cụ Văn Phòng & Tiện Ích Số',
    homeHeading: 'Công cụ tiện ích online miễn phí & văn phòng số',
    shortNavLabel: 'Tiện Ích Số',
    description:
      'Tiện ích online miễn phí tạo mã QR chuyển khoản ngân hàng VietQR chuẩn EMVCo/NAPAS 247, tải ảnh PNG tức thì ngay trên trình duyệt, không cần đăng nhập.',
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
  seoTitle: 'Công Cụ Tính Online – Lương, Thuế, Tài Chính & Tiện Ích | Tính Nhanh VN',
  seoDescription:
    'Tính nhanh lương Gross–Net, thuế TNCN, bảo hiểm, vay ngân hàng, điện, giá ô tô và nhiều tiện ích online miễn phí. Kết quả nhanh, chính xác, dễ sử dụng.',
  faqs: [
    {
      question: 'Các công cụ trên Tính Nhanh VN có cập nhật theo quy định năm 2026 không?',
      answer:
        'Có. Toàn bộ 20 công cụ tính miễn phí trên Tính Nhanh VN đã được cập nhật theo các mốc áp dụng năm 2026: giảm trừ gia cảnh 15,5 triệu/6,2 triệu và biểu thuế TNCN 5 bậc mới, biểu giá điện sinh hoạt EVN 5 bậc theo Quyết định 2892/QĐ-BCT (từ 01/11/2026), biểu phí sàn Shopee/TikTok Shop kèm khấu trừ thuế 1,5%, chuẩn VietQR NAPAS 247, lệ phí trước bạ ô tô/nhà đất và Luật BHXH 2024.',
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
