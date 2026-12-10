/**
 * Page-specific H2 headings (Vietnamese) for each calculator.
 * They replace the generic template headings ("Công thức & Quy định áp dụng năm 2026",
 * "3 Ví dụ tính toán thực tế", "Câu hỏi thường gặp", "Bảng diễn giải chi tiết từng bước")
 * so every heading carries the words people actually search for.
 * English mode keeps the generic UI headings.
 */
export interface PageHeadings {
  breakdown: string;
  formula: string;
  examples: string;
  faq: string;
}

export const PAGE_HEADINGS: Record<string, PageHeadings> = {
  '/tinh-luong-gross-sang-net/': {
    breakdown: 'Bảng tính lương Gross sang Net chi tiết',
    formula: 'Cách tính lương Gross sang Net 2026 (BHXH, giảm trừ, thuế TNCN)',
    examples: 'Ví dụ tính lương Net từ lương Gross 2026',
    faq: 'Câu hỏi thường gặp về lương Gross – Net',
  },
  '/tinh-thue-thu-nhap-ca-nhan/': {
    breakdown: 'Bảng tính thuế TNCN theo từng bậc',
    formula: 'Biểu thuế thu nhập cá nhân 2026 và cách tính thuế TNCN',
    examples: 'Ví dụ tính thuế thu nhập cá nhân 2026',
    faq: 'Câu hỏi thường gặp về thuế TNCN 2026',
  },
  '/tinh-bao-hiem-xa-hoi-1-lan/': {
    breakdown: 'Bảng tính tiền BHXH 1 lần chi tiết',
    formula: 'Cách tính BHXH 1 lần theo Luật BHXH 2024 (áp dụng 2026)',
    examples: 'Ví dụ cách tính bảo hiểm xã hội 1 lần',
    faq: 'Câu hỏi thường gặp khi rút BHXH 1 lần',
  },
  '/tinh-phi-ban-hang-shopee/': {
    breakdown: 'Bảng tính phí bán hàng Shopee trên 1 đơn',
    formula: 'Cách tính phí sàn Shopee 2026 và lợi nhuận thực nhận',
    examples: 'Ví dụ tính phí Shopee cho shop thường và Shopee Mall',
    faq: 'Câu hỏi thường gặp về phí bán hàng Shopee',
  },
  '/tinh-phi-san-tiktok-shop/': {
    breakdown: 'Bảng tính phí TikTok Shop trên 1 đơn',
    formula: 'Cách tính phí sàn TikTok Shop 2026 (hoa hồng, affiliate, thuế)',
    examples: 'Ví dụ tính phí bán hàng TikTok Shop',
    faq: 'Câu hỏi thường gặp về phí sàn TikTok Shop',
  },
  '/tinh-gia-nhap-hang-trung-quoc/': {
    breakdown: 'Bảng tính giá vốn nhập hàng Trung Quốc',
    formula: 'Cách tính giá nhập hàng Taobao, 1688 về Việt Nam',
    examples: 'Ví dụ tính giá nhập hàng Trung Quốc',
    faq: 'Câu hỏi thường gặp về nhập hàng Trung Quốc',
  },
  '/tinh-chiet-khau-phan-tram/': {
    breakdown: 'Bảng tính giá sau giảm giá chi tiết',
    formula: 'Cách tính phần trăm giảm giá và giá sau chiết khấu',
    examples: 'Ví dụ tính giảm giá phần trăm và voucher',
    faq: 'Câu hỏi thường gặp về cách tính chiết khấu',
  },
  '/tinh-lai-suat-vay-ngan-hang/': {
    breakdown: 'Bảng tính lãi vay ngân hàng chi tiết',
    formula: 'Cách tính lãi suất vay ngân hàng theo dư nợ giảm dần',
    examples: 'Ví dụ tính tiền trả góp vay ngân hàng',
    faq: 'Câu hỏi thường gặp về lãi suất vay ngân hàng',
  },
  '/tinh-lai-suat-tiet-kiem/': {
    breakdown: 'Bảng tính tiền lãi tiết kiệm chi tiết',
    formula: 'Cách tính lãi suất tiết kiệm ngân hàng có kỳ hạn',
    examples: 'Ví dụ: gửi tiết kiệm 100 triệu lãi bao nhiêu?',
    faq: 'Câu hỏi thường gặp về lãi suất tiết kiệm',
  },
  '/tinh-lai-suat-kep-online/': {
    breakdown: 'Bảng tính lãi kép chi tiết',
    formula: 'Công thức tính lãi suất kép',
    examples: 'Ví dụ tính lãi kép khi đầu tư định kỳ',
    faq: 'Câu hỏi thường gặp về lãi suất kép',
  },
  '/tinh-gia-lan-banh-o-to/': {
    breakdown: 'Bảng tính giá lăn bánh ô tô chi tiết',
    formula: 'Cách tính giá lăn bánh ô tô 2026 (trước bạ, biển số, phí)',
    examples: 'Ví dụ tính giá lăn bánh ô tô tại Hà Nội và TP.HCM',
    faq: 'Câu hỏi thường gặp về giá lăn bánh ô tô',
  },
  '/tinh-thue-chuyen-nhuong-nha-dat/': {
    breakdown: 'Bảng tính thuế phí sang tên nhà đất',
    formula: 'Cách tính thuế chuyển nhượng nhà đất 2026',
    examples: 'Ví dụ tính thuế phí sang tên sổ đỏ',
    faq: 'Câu hỏi thường gặp về thuế chuyển nhượng nhà đất',
  },
  '/tinh-chi-phi-xay-nha/': {
    breakdown: 'Bảng dự toán chi phí xây nhà theo hạng mục',
    formula: 'Cách tính chi phí xây nhà theo m² năm 2026',
    examples: 'Ví dụ dự toán chi phí xây nhà phố, nhà cấp 4',
    faq: 'Câu hỏi thường gặp về chi phí xây nhà',
  },
  '/tinh-tien-dien-sinh-hoat/': {
    breakdown: 'Bảng tính tiền điện theo từng bậc',
    formula: 'Cách tính tiền điện sinh hoạt EVN 5 bậc 2026',
    examples: 'Ví dụ tính hóa đơn tiền điện hàng tháng',
    faq: 'Câu hỏi thường gặp về giá điện sinh hoạt',
  },
  '/doi-ngay-duong-sang-am/': {
    breakdown: 'Kết quả đổi ngày dương sang âm chi tiết',
    formula: 'Cách đổi ngày dương lịch sang âm lịch Việt Nam',
    examples: 'Ví dụ đổi ngày dương sang âm lịch',
    faq: 'Câu hỏi thường gặp về lịch âm Việt Nam',
  },
  '/tinh-diem-xet-tot-nghiep-thpt/': {
    breakdown: 'Bảng tính điểm xét tốt nghiệp THPT chi tiết',
    formula: 'Cách tính điểm xét tốt nghiệp THPT 2026',
    examples: 'Ví dụ tính điểm tốt nghiệp THPT',
    faq: 'Câu hỏi thường gặp về điểm xét tốt nghiệp THPT',
  },
  '/tinh-diem-trung-binh-mon/': {
    breakdown: 'Bảng tính điểm trung bình môn chi tiết',
    formula: 'Công thức tính điểm trung bình môn và GPA đại học hệ 4',
    examples: 'Ví dụ tính điểm trung bình môn cấp 2, cấp 3 và GPA',
    faq: 'Câu hỏi thường gặp về điểm trung bình môn',
  },
  '/tinh-chi-so-bmi-online/': {
    breakdown: 'Kết quả chỉ số BMI chi tiết',
    formula: 'Cách tính chỉ số BMI chuẩn người Châu Á',
    examples: 'Ví dụ tính BMI và cân nặng lý tưởng',
    faq: 'Câu hỏi thường gặp về chỉ số BMI',
  },
  '/tinh-tuoi-thai-ngay-du-sinh/': {
    breakdown: 'Kết quả tuổi thai và các mốc khám thai',
    formula: 'Cách tính tuổi thai theo kỳ kinh cuối và siêu âm (quy tắc Naegele)',
    examples: 'Ví dụ tính tuổi thai và ngày dự sinh',
    faq: 'Câu hỏi thường gặp về tuổi thai và ngày dự sinh',
  },
  '/doc-so-thanh-chu/': {
    breakdown: 'Kết quả đọc số thành chữ',
    formula: 'Quy tắc đọc số tiền thành chữ tiếng Việt',
    examples: 'Ví dụ viết số tiền bằng chữ trên hóa đơn',
    faq: 'Câu hỏi thường gặp về đọc số thành chữ',
  },
  '/tinh-tuoi-online/': {
    breakdown: 'Kết quả tính tuổi, con giáp và cung mệnh',
    formula: 'Cách tính tuổi dương, tuổi mụ và con giáp',
    examples: 'Ví dụ tính tuổi và xem mệnh theo năm sinh',
    faq: 'Câu hỏi thường gặp về cách tính tuổi',
  },
  '/tinh-cong-suat-dieu-hoa/': {
    breakdown: 'Bảng tính công suất điều hòa (BTU) chi tiết',
    formula: 'Cách tính công suất điều hòa theo diện tích phòng',
    examples: 'Ví dụ chọn điều hòa 9000, 12000, 18000 BTU',
    faq: 'Câu hỏi thường gặp về công suất điều hòa',
  },
  '/tao-ma-qr-ngan-hang/': {
    breakdown: 'Cấu trúc mã QR chuyển khoản VietQR',
    formula: 'Cách tạo mã QR chuyển khoản ngân hàng VietQR',
    examples: 'Ví dụ tạo mã QR chuyển khoản ngân hàng',
    faq: 'Câu hỏi thường gặp về mã QR ngân hàng',
  },
  '/chuyen-chu-thuong-sang-chu-hoa/': {
    breakdown: 'Kết quả chuyển đổi chữ',
    formula: 'Cách chuyển chữ thường sang chữ hoa và xóa dấu tiếng Việt',
    examples: 'Ví dụ chuyển đổi chữ hoa, chữ thường',
    faq: 'Câu hỏi thường gặp về chuyển đổi chữ',
  },
  '/dem-so-tu-online/': {
    breakdown: 'Từ khóa xuất hiện nhiều nhất trong văn bản',
    formula: 'Cách đếm số từ và ký tự tiếng Việt',
    examples: 'Ví dụ đếm số từ bài viết, tiểu luận',
    faq: 'Câu hỏi thường gặp về đếm số từ',
  },
  '/tinh-so-ngay-giua-hai-ngay/': {
    breakdown: 'Bảng tính số ngày giữa hai ngày',
    formula: 'Cách tính số ngày giữa hai ngày và số ngày làm việc',
    examples: 'Ví dụ tính số ngày, cộng trừ ngày',
    faq: 'Câu hỏi thường gặp về tính số ngày',
  },
  '/tao-mat-khau-ngau-nhien/': {
    breakdown: 'Độ mạnh mật khẩu',
    formula: 'Cách tạo mật khẩu mạnh và an toàn',
    examples: 'Ví dụ mật khẩu mạnh cho từng mục đích',
    faq: 'Câu hỏi thường gặp về mật khẩu mạnh',
  },
};

export function getPageHeadings(pathname: string): PageHeadings | undefined {
  return PAGE_HEADINGS[pathname];
}
