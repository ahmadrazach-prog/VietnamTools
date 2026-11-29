import type { CalculatorMeta } from './silos';

export const CALCULATORS_PART_2: CalculatorMeta[] = [
  {
    slug: '/tinh-lai-suat-vay-ngan-hang/',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Công Cụ Tính Lãi Suất Vay Ngân Hàng & Trả Góp',
    shortTitle: 'Tính Lãi Suất Vay Ngân Hàng',
    cardSummary:
      'So sánh trả góp theo dư nợ giảm dần và lãi phẳng, hỗ trợ ưu đãi 0% và xuất bảng lịch trả nợ từng tháng đầy đủ.',
    seoTitle: 'Tính Lãi Suất Vay Ngân Hàng & Lịch Trả Góp Từng Tháng – Tính Nhanh VN',
    seoDescription:
      'Công cụ tính lãi suất vay ngân hàng, vay mua nhà, mua xe và trả góp theo dư nợ giảm dần hoặc lãi phẳng kèm bảng kế hoạch trả nợ chi tiết từng tháng.',
    regulationNote: 'Hỗ trợ Dư nợ giảm dần & Lãi phẳng · Tùy chọn tháng ưu đãi lãi suất 0%',
    keywords: [
      'tính lãi suất vay ngân hàng',
      'dư nợ giảm dần',
      'lãi phẳng',
      'bảng trả góp từng tháng',
      'vay mua nhà',
      'vay mua xe',
    ],
    formulaPoints: [
      {
        label: 'Phương pháp Dư nợ giảm dần (phổ biến tại ngân hàng)',
        detail:
          'Gốc trả hàng tháng = Số tiền vay / Số tháng vay. Lãi tháng thứ k = Dư nợ còn lại đầu kỳ × (Lãi suất năm / 12). Tiền phải trả giảm dần qua từng tháng.',
      },
      {
        label: 'Phương pháp Lãi phẳng (trên dư nợ ban đầu)',
        detail:
          'Gốc hàng tháng = Số tiền vay / Số tháng. Lãi hàng tháng cố định = Số tiền vay × (Lãi suất năm / 12). Thực tế tổng lãi cao gần gấp đôi dư nợ giảm dần ở cùng con số % niêm yết.',
      },
      {
        label: 'Thời gian ưu đãi 0% lãi suất (nếu có)',
        detail:
          'Trong các tháng đầu hưởng ưu đãi 0%, người vay chỉ thanh toán phần tiền gốc hàng tháng; tiền lãi bắt đầu tính từ tháng kế tiếp trên dư nợ còn lại.',
      },
    ],
    legalNotes: [
      'Khi vay mua nhà hoặc vay mua ô tô dài hạn, ngân hàng thường áp dụng lãi suất cố định 12–24 tháng đầu rồi chuyển sang lãi suất thả nổi (= lãi suất huy động 12 tháng + biên độ 3%–4%).',
      'Nên giữ tổng nghĩa vụ trả nợ hàng tháng không vượt quá 35%–45% thu nhập Net gia đình để đảm bảo an toàn dòng tiền.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Vay mua nhà 1.500.000.000 ₫ trong 15 năm (180 tháng), lãi suất 8,5%/năm',
        scenario:
          'Gia đình vay 1,5 tỷ VNĐ theo phương pháp dư nợ giảm dần, lãi suất 8,5%/năm, không có tháng 0%.',
        calculationSummary:
          'Gốc hàng tháng = 8.333.333 ₫. Tháng đầu tiền lãi = 10.625.000 ₫ → Tổng trả tháng đầu 18.958.333 ₫ và giảm dần khoảng 59.000 ₫ mỗi tháng.',
        resultHighlight: 'Tổng tiền lãi sau 15 năm: ~961.562.500 ₫ · Tổng thanh toán: ~2.461.562.500 ₫.',
        relatedLink: {
          label: 'Đối chiếu với thu nhập thực lĩnh tại Công cụ Lương Gross – Net 2026',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Ví dụ 2: Vay tiêu dùng 100.000.000 ₫ trong 24 tháng — So sánh Dư nợ giảm dần vs Lãi phẳng (12%/năm)',
        scenario:
          'Cùng mức lãi suất danh nghĩa 12%/năm trong 24 tháng nhưng khác cách tính lãi.',
        calculationSummary:
          'Dư nợ giảm dần: Tổng lãi = 12.500.000 ₫ (tháng đầu 5.166.667 ₫). Lãi phẳng: Lãi cố định 1.000.000 ₫/tháng → Tổng lãi = 24.000.000 ₫.',
        resultHighlight: 'Lãi phẳng khiến tổng tiền lãi đội lên gần gấp đôi (+11.500.000 ₫) so với dư nợ giảm dần.',
        relatedLink: {
          label: 'Tính thử lợi nhuận gửi tiết kiệm tích lũy tại Công cụ Lãi Suất Kép',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
      {
        title: 'Ví dụ 3: Mua trả góp thiết bị 36.000.000 ₫ trong 12 tháng, ưu đãi 3 tháng đầu 0%',
        scenario:
          'Trả góp 12 tháng theo dư nợ giảm dần, 3 tháng đầu lãi 0%, 9 tháng sau lãi 14%/năm.',
        calculationSummary:
          '3 tháng đầu chỉ đóng gốc 3.000.000 ₫/tháng (giảm dư nợ xuống 27.000.000 ₫). Từ tháng 4 tính lãi 14%/năm trên dư nợ giảm dần còn lại.',
        resultHighlight: 'Tổng tiền lãi chỉ còn khoảng 1.575.000 ₫ (giảm gần một nửa so với không ưu đãi).',
        relatedLink: {
          label: 'Ước tính chi phí điện hàng tháng cho thiết bị mới tại Tiền Điện EVN 5 Bậc',
          slug: '/tinh-tien-dien-sinh-hoat/',
        },
      },
    ],
    faqs: [
      {
        question: 'Dư nợ giảm dần và lãi phẳng khác nhau điểm nào quan trọng nhất?',
        answer:
          'Với dư nợ giảm dần, lãi mỗi tháng chỉ tính trên số tiền gốc còn nợ thực tế nên tiền lãi giảm liên tục. Với lãi phẳng, lãi luôn tính trên toàn bộ số tiền vay ban đầu cho đến tháng cuối cùng.',
      },
      {
        question: 'Nếu trả nợ trước hạn ngân hàng có bị phạt không?',
        answer:
          'Phần lớn ngân hàng áp dụng phí trả nợ trước hạn từ 1% đến 3% trên số tiền trả trước trong 3–5 năm đầu, và thường miễn phí từ năm thứ 5 hoặc thứ 6 trở đi. Bạn nên kiểm tra kỹ điều khoản hợp đồng tín dụng.',
      },
      {
        question: 'Lãi suất 1%/tháng theo lãi phẳng tương đương bao nhiêu %/năm theo dư nợ giảm dần?',
        answer:
          'Lãi suất phẳng 1%/tháng (12%/năm danh nghĩa) thường tương đương khoảng 21%–22%/năm nếu quy đổi sang lãi suất thực theo dư nợ giảm dần.',
      },
      {
        question: 'Nên chọn kỳ hạn vay dài hay ngắn khi mua nhà?',
        answer:
          'Kỳ hạn dài (15–20 năm) giúp giảm áp lực trả gốc hàng tháng và an toàn trước biến động thu nhập; bạn vẫn có thể tích lũy để trả trước gốc khi hết thời gian phạt trả trước hạn.',
      },
    ],
    relatedSlugs: [
      '/tinh-lai-suat-kep-online/',
      '/tinh-luong-gross-sang-net/',
      '/tinh-phi-ban-hang-shopee/',
      '/tinh-bao-hiem-xa-hoi-1-lan/',
    ],
  },
  {
    slug: '/tinh-lai-suat-kep-online/',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Công Cụ Tính Lãi Suất Kép & Kế Hoạch Tích Lũy',
    shortTitle: 'Tính Lãi Suất Kép',
    cardSummary:
      'Mô phỏng tăng trưởng tài sản với vốn gốc, đóng góp hàng tháng, kỳ ghép lãi tùy chọn kèm biểu đồ và bảng chi tiết từng năm.',
    seoTitle: 'Tính Lãi Suất Kép Online & Kế Hoạch Tích Lũy Tài Chính – Tính Nhanh VN',
    seoDescription:
      'Công cụ tính lãi suất kép trực tuyến kèm biểu đồ tăng trưởng từng năm: nhập vốn ban đầu, tiền gửi định kỳ hàng tháng, lãi suất và kỳ ghép lãi để hoạch định tự do tài chính.',
    regulationNote: 'Hỗ trợ ghép lãi Hàng ngày / Hàng tháng / Hàng quý / Hàng năm · Biểu đồ tăng trưởng',
    keywords: [
      'tính lãi suất kép online',
      'lãi kép',
      'kế hoạch tích lũy',
      'tiết kiệm định kỳ',
      'tự do tài chính',
    ],
    formulaPoints: [
      {
        label: 'Công thức lãi kép cho vốn ban đầu',
        detail:
          'A = P × (1 + r / n)^(n × t), trong đó P là vốn gốc, r là lãi suất năm, n là số kỳ ghép lãi mỗi năm và t là số năm đầu tư.',
      },
      {
        label: 'Tác động của khoản đóng góp định kỳ (PMT)',
        detail:
          'Mỗi khoản tiền góp đều đặn hàng tháng tiếp tục sinh lãi kép cho các kỳ sau đó, giúp tài sản tăng tốc mạnh ở giai đoạn nửa sau của chu kỳ đầu tư.',
      },
      {
        label: 'Quy tắc 72 ước tính nhanh thời gian nhân đôi tài sản',
        detail:
          'Số năm nhân đôi vốn ≈ 72 / Lãi suất năm (%). Ví dụ lợi suất 10%/năm giúp vốn gốc tăng gấp đôi sau khoảng 7,2 năm.',
      },
    ],
    legalNotes: [
      'Trong đầu tư thực tế tại Việt Nam, lãi suất tiết kiệm ngân hàng thường dao động 5%–7%/năm, trái phiếu/quỹ mở cân bằng 8%–11%/năm và cổ phiếu/ETF dài hạn có thể cao hơn nhưng đi kèm biến động ngắn hạn.',
      'Nên trừ lạm phát dự kiến (khoảng 3%–4%/năm) khi ước tính sức mua thực tế của mục tiêu tài chính dài hạn.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Tích lũy 5.000.000 ₫/tháng trong 10 năm, vốn đầu 50.000.000 ₫, lãi 8%/năm',
        scenario:
          'Nhân sự trẻ bắt đầu với 50 triệu VNĐ, đều đặn tích lũy 5 triệu/tháng vào quỹ đầu tư hoặc gửi tiết kiệm tích lũy 8%/năm (ghép lãi hàng tháng).',
        calculationSummary:
          'Tổng vốn gốc bỏ ra sau 10 năm = 50tr + (5tr × 120 tháng) = 650.000.000 ₫. Nhờ lãi suất kép, tiền lãi cộng dồn đạt ~375.700.000 ₫.',
        resultHighlight: 'Tổng tài sản cuối năm thứ 10: ~1.025.700.000 ₫ (vượt mốc 1 tỷ VNĐ).',
        relatedLink: {
          label: 'Xác định khoản tiết kiệm hàng tháng từ Công cụ Lương Gross – Net 2026',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Ví dụ 2: Quỹ hưu trí dài hạn 20 năm với 8.000.000 ₫/tháng, lợi suất 10%/năm',
        scenario:
          'Bắt đầu từ 100.000.000 ₫, góp 8.000.000 ₫/tháng trong 20 năm (ghép lãi hàng tháng).',
        calculationSummary:
          'Tổng vốn tự đóng góp = 2.020.000.000 ₫. Tiền lãi sinh ra từ lãi kép vượt gấp 2,3 lần vốn gốc.',
        resultHighlight: 'Tổng tài sản sau 20 năm: ~6.807.000.000 ₫ (lãi kép chiếm trên 70% tổng tài sản).',
        relatedLink: {
          label: 'Tham khảo thêm quyền lợi hưu trí tại Công cụ Tính BHXH 1 Lần 2026',
          slug: '/tinh-bao-hiem-xa-hoi-1-lan/',
        },
      },
      {
        title: 'Ví dụ 3: So sánh bắt đầu sớm 5 năm cùng mức góp 3.000.000 ₫/tháng (lãi 9%/năm)',
        scenario:
          'Người A đầu tư 20 năm, Người B bắt đầu muộn hơn nên đầu tư 15 năm (vốn đầu 0 ₫).',
        calculationSummary:
          '15 năm đạt ~1,135 tỷ ₫ (gốc 540 triệu). 20 năm đạt ~2,004 tỷ ₫ (gốc 720 triệu).',
        resultHighlight: 'Chỉ thêm 180 triệu tiền góp trong 5 năm đầu nhưng tài sản cuối kỳ chênh gần 870 triệu ₫.',
        relatedLink: {
          label: 'So sánh giữa tích lũy trả thẳng hay vay mua nhà tại Công cụ Lãi Suất Vay',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
    ],
    faqs: [
      {
        question: 'Ghép lãi hàng tháng và ghép lãi hàng năm chênh lệch bao nhiêu?',
        answer:
          'Ở cùng lãi suất danh nghĩa 10%/năm, ghép lãi hàng tháng cho lãi suất hiệu dụng 10,47%/năm, cao hơn ghép lãi hàng năm 0,47%/năm. Thời gian càng dài, khoảng cách chênh lệch giá trị tuyệt đối càng rõ rệt.',
      },
      {
        question: 'Yếu tố nào quan trọng nhất trong lãi suất kép: vốn đầu, lãi suất hay thời gian?',
        answer:
          'Thời gian là biến số mũ trong công thức lãi kép nên có sức mạnh lớn nhất. Bắt đầu sớm với số tiền nhỏ và duy trì kỷ luật hàng tháng thường hiệu quả hơn chờ có vốn lớn mới đầu tư.',
      },
      {
        question: 'Tiền lãi gửi tiết kiệm ngân hàng có bị tính thuế TNCN không?',
        answer:
          'Theo quy định thuế hiện hành tại Việt Nam, lãi tiền gửi tại các tổ chức tín dụng, ngân hàng thương mại được miễn thuế thu nhập cá nhân.',
      },
      {
        question: 'Làm sao để giữ kỷ luật tích lũy hàng tháng không bị gián đoạn?',
        answer:
          'Hãy trích tự động 15%–25% lương Net ngay ngày nhận lương sang tài khoản tiết kiệm tích lũy hoặc quỹ mở định kỳ trước khi chi tiêu các khoản sinh hoạt khác.',
      },
    ],
    relatedSlugs: [
      '/tinh-lai-suat-vay-ngan-hang/',
      '/tinh-luong-gross-sang-net/',
      '/tinh-bao-hiem-xa-hoi-1-lan/',
      '/tinh-thue-thu-nhap-ca-nhan/',
    ],
  },
  {
    slug: '/tinh-tien-dien-sinh-hoat/',
    siloId: 'doi-song-hoc-tap',
    title: 'Công Cụ Tính Tiền Điện Sinh Hoạt EVN (Biểu Giá 5 Bậc Mới)',
    shortTitle: 'Tính Tiền Điện EVN 5 Bậc',
    cardSummary:
      'Tính hóa đơn điện sinh hoạt theo biểu giá 5 bậc mới áp dụng từ 01/11/2026 (Quyết định 2892/QĐ-BCT), hỗ trợ chỉ số cũ/mới và VAT 8%.',
    seoTitle: 'Tính Tiền Điện Sinh Hoạt EVN 5 Bậc Mới (Từ 01/11/2026) – Tính Nhanh VN',
    seoDescription:
      'Công cụ tính tiền điện sinh hoạt EVN theo biểu giá 5 bậc mới nhất áp dụng từ 01/11/2026 (Quyết định 2892/QĐ-BCT), hỗ trợ nhập kWh hoặc chỉ số công tơ và thuế VAT 8%.',
    regulationNote: 'Quyết định 2892/QĐ-BCT · Hiệu lực từ 01/11/2026 · Biểu giá rút gọn 5 bậc · VAT 8%',
    keywords: [
      'tính tiền điện sinh hoạt 2026',
      'giá điện evn 5 bậc mới',
      'quyết định 2892 qđ-bct',
      'tiền điện bậc thang',
      'giá điện phòng trọ',
    ],
    formulaPoints: [
      {
        label: 'Biểu giá bán lẻ điện sinh hoạt 5 bậc mới (chưa VAT, từ 01/11/2026)',
        detail:
          'Bậc 1 (0–100 kWh): 1.901 đ/kWh · Bậc 2 (101–200 kWh): 2.289 đ/kWh · Bậc 3 (201–400 kWh): 2.894 đ/kWh · Bậc 4 (401–700 kWh): 3.456 đ/kWh · Bậc 5 (Từ 701 kWh trở lên): 3.844 đ/kWh.',
      },
      {
        label: 'Cách tính theo định mức hộ dùng chung công tơ',
        detail:
          'Nếu 1 công tơ đăng ký định mức cho N hộ gia đình (hoặc phòng trọ đã đăng ký định mức sinh viên/người thuê nhà), sản lượng mỗi bậc được nhân lên N lần.',
      },
      {
        label: 'Thuế giá trị gia tăng (VAT)',
        detail:
          'Tổng tiền điện thanh toán = Tổng tiền điện 5 bậc chưa thuế + Thuế VAT (8% theo chính sách giảm thuế GTGT hiện hành, có thể bật/tắt linh hoạt).',
      },
    ],
    legalNotes: [
      'Biểu giá 5 bậc mới rút gọn từ 6 bậc cũ và nới rộng bậc 1 lên 100 kWh (trước đây 50 kWh), giúp các hộ tiêu thụ ít và trung bình (dưới 400 kWh/tháng) dễ theo dõi hóa đơn hơn.',
      'Đối với người thuê nhà trọ: trường hợp chủ nhà không kê khai số người thuê để áp định mức, giá bán lẻ điện áp dụng theo mức bậc 3 (2.894 đ/kWh chưa VAT) cho toàn bộ sản lượng đo đếm.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Hộ gia đình dùng 250 kWh/tháng (1 hộ, có VAT 8%)',
        scenario:
          'Căn hộ 2 người sử dụng điều hòa ban đêm, tủ lạnh, máy giặt với tổng tiêu thụ 250 kWh trong tháng.',
        calculationSummary:
          'Bậc 1 (100 kWh × 1.901) = 190.100 ₫ · Bậc 2 (100 kWh × 2.289) = 228.900 ₫ · Bậc 3 (50 kWh × 2.894) = 144.700 ₫ → Trước VAT: 563.700 ₫ → VAT 8%: 45.096 ₫.',
        resultHighlight: 'Tổng hóa đơn điện: 608.796 ₫ (bình quân ~2.435 đ/kWh đã gồm VAT).',
        relatedLink: {
          label: 'Hoạch định chi tiêu sinh hoạt so với thu nhập tại Lương Gross – Net 2026',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Ví dụ 2: Gia đình mùa nóng dùng 520 kWh/tháng (1 hộ, có VAT 8%)',
        scenario:
          'Gia đình 4 người sử dụng 2 máy lạnh mùa cao điểm nắng nóng, tiêu thụ 520 kWh/tháng.',
        calculationSummary:
          'Bậc 1: 190.100 ₫ + Bậc 2: 228.900 ₫ + Bậc 3 (200 kWh): 578.800 ₫ + Bậc 4 (120 kWh × 3.456): 414.720 ₫ → Trước VAT: 1.412.520 ₫ → VAT 8%: 113.002 ₫.',
        resultHighlight: 'Tổng hóa đơn điện: 1.525.522 ₫ (bình quân ~2.934 đ/kWh đã gồm VAT).',
        relatedLink: {
          label: 'Tính chi phí trả góp nâng cấp máy lạnh Inverter tại Công cụ Lãi Suất Vay',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Ví dụ 3: Nhà cho thuê 2 hộ dùng chung công tơ tiêu thụ 500 kWh',
        scenario:
          'Công tơ đã đăng ký định mức 2 hộ dùng chung nên hạn mức bậc 1 là 200 kWh, bậc 2 là 200 kWh, bậc 3 là 400 kWh.',
        calculationSummary:
          '200 kWh bậc 1 (380.200 ₫) + 200 kWh bậc 2 (457.800 ₫) + 100 kWh bậc 3 (289.400 ₫) = 1.127.400 ₫ trước VAT (+ 8% VAT = 90.192 ₫).',
        resultHighlight: 'Tổng tiền: 1.217.592 ₫ — tiết kiệm hơn 235.000 ₫ so với tính định mức 1 hộ.',
        relatedLink: {
          label: 'Tra cứu ngày chốt công tơ theo lịch tại Công cụ Đổi Ngày Dương Sang Âm',
          slug: '/doi-ngay-duong-sang-am/',
        },
      },
    ],
    faqs: [
      {
        question: 'Biểu giá điện sinh hoạt 5 bậc mới có hiệu lực từ ngày nào?',
        answer:
          'Biểu giá điện sinh hoạt 5 bậc mới theo Quyết định 2892/QĐ-BCT chính thức áp dụng từ ngày 01/11/2026, thay thế cơ cấu 6 bậc trước đây.',
      },
      {
        question: 'Điểm khác biệt lớn nhất của biểu giá 5 bậc so với 6 bậc cũ là gì?',
        answer:
          'Bậc 1 được gộp rộng từ 0–50 kWh và 51–100 kWh thành duy nhất một bậc 0–100 kWh (1.901 đ/kWh), đồng thời mở rộng ngưỡng bậc cao nhất lên từ 701 kWh trở lên (3.844 đ/kWh) nhằm khuyến khích sử dụng điện tiết kiệm ở nhóm tiêu thụ rất cao.',
      },
      {
        question: 'Vì sao cùng là 100 kWh nhưng tiền điện tháng này lại chênh lệch nếu kỳ ghi chỉ số nhiều ngày hơn?',
        answer:
          'Nếu kỳ hóa đơn thực tế có số ngày khác chuẩn tháng lịch (ví dụ 31 ngày hoặc khi thay đổi ngày chốt chỉ số), EVN sẽ điều chỉnh định mức từng bậc tỷ lệ theo số ngày sử dụng thực tế trong kỳ.',
      },
      {
        question: 'Người thuê trọ cần làm gì để được tính giá điện đúng quy định?',
        answer:
          'Người thuê nhà có hợp đồng thuê từ 12 tháng trở lên và đăng ký tạm trú có thể đề nghị chủ nhà đăng ký định mức hộ sử dụng điện với điện lực địa phương (cứ 4 người thuê được tính là 1 hộ sử dụng điện).',
      },
    ],
    relatedSlugs: [
      '/tinh-luong-gross-sang-net/',
      '/tinh-lai-suat-vay-ngan-hang/',
      '/doi-ngay-duong-sang-am/',
      '/tinh-phi-ban-hang-shopee/',
    ],
  },
  {
    slug: '/doi-ngay-duong-sang-am/',
    siloId: 'doi-song-hoc-tap',
    title: 'Công Cụ Đổi Ngày Dương Lịch Sang Âm Lịch Online',
    shortTitle: 'Đổi Ngày Dương Sang Âm',
    cardSummary:
      'Tra cứu chính xác ngày Âm lịch Việt Nam (múi giờ UTC+7) giai đoạn 1900–2100, hiển thị tháng nhuận, Can Chi, Con Giáp và Ngũ Hành.',
    seoTitle: 'Đổi Ngày Dương Lịch Sang Âm Lịch Online Chuẩn Việt Nam (UTC+7) – Tính Nhanh VN',
    seoDescription:
      'Chuyển đổi nhanh ngày Dương lịch sang Âm lịch chuẩn múi giờ Việt Nam (UTC+7) từ 1900 đến 2100: xem tháng nhuận, ngày tháng năm Can Chi, Con Giáp và Ngũ Hành Nạp Âm.',
    regulationNote: 'Thuật toán thiên văn chuẩn Việt Nam (UTC+7) · 1900–2100 · Hỗ trợ Tháng nhuận & Can Chi',
    keywords: [
      'đổi ngày dương sang âm',
      'lịch âm hôm nay',
      'tra cứu can chi',
      'tháng nhuận âm lịch',
      'tết nguyên đán 2027',
    ],
    formulaPoints: [
      {
        label: 'Chuẩn múi giờ Việt Nam (UTC+7)',
        detail:
          'Điểm Sóc (Trăng mới — ngày mùng 1 âm lịch) và Trung Khí (kinh độ Mặt Trời) được tính chính xác theo kinh tuyến 105° Đông (UTC+7), tránh sai lệch 1 ngày so với lịch tính theo giờ Bắc Kinh (UTC+8).',
      },
      {
        label: 'Nhận diện Tháng nhuận và Tháng đủ / thiếu',
        detail:
          'Một tháng âm lịch có 29 ngày (tháng thiếu) hoặc 30 ngày (tháng đủ). Tháng nhuận là tháng không chứa Trung Khí trong chu kỳ giữa hai điểm Đông Chí liên tiếp.',
      },
      {
        label: 'Hệ thống Can Chi & Lục Thập Hoa Giáp',
        detail:
          'Tự động quy đổi 10 Thiên Can (Giáp đến Quý) kết hợp 12 Địa Chi (Tý đến Hợi) cho Năm, Tháng, Ngày và tra cứu mệnh Ngũ Hành Nạp Âm tương ứng.',
      },
    ],
    legalNotes: [
      'Phạm vi tính toán thiên văn chính xác bao phủ trọn 201 năm từ 01/01/1900 đến 31/12/2100.',
      'Rất hữu ích khi tra cứu ngày sinh âm lịch, ngày lễ Tết truyền thống, ngày giỗ gia đình hoặc đối chiếu Can Chi năm sinh.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Tra cứu ngày Tết Nguyên Đán 2026 (Bính Ngọ)',
        scenario: 'Kiểm tra ngày 17/02/2026 Dương lịch tương ứng ngày nào Âm lịch Việt Nam.',
        calculationSummary:
          'Theo tính toán điểm Sóc múi giờ UTC+7, ngày 17/02/2026 là ngày đầu tiên của tháng Giêng năm Bính Ngọ.',
        resultHighlight: '17/02/2026 Dương lịch = Mùng 1 tháng 1 năm Bính Ngọ (Mệnh Thiên Hà Thủy).',
        relatedLink: {
          label: 'Lập ngân sách thưởng Tết & chi tiêu tại Công cụ Lương Gross – Net 2026',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Ví dụ 2: Tra cứu Tết Nguyên Đán sắp tới 2027 (Đinh Mùi)',
        scenario: 'Kiểm tra ngày 06/02/2027 Dương lịch để lên kế hoạch đặt vé xe, vé máy bay về quê.',
        calculationSummary:
          'Điểm Sóc tháng Giêng năm Đinh Mùi rơi vào ngày 06/02/2027 theo giờ Việt Nam UTC+7.',
        resultHighlight: '06/02/2027 Dương lịch = Mùng 1 tháng 1 năm Đinh Mùi (Con Giáp: Dê).',
        relatedLink: {
          label: 'Ước tính lịch trả góp mua sắm Tết tại Công cụ Lãi Suất Vay Ngân Hàng',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Ví dụ 3: Kiểm tra ngày thuộc Tháng nhuận (ví dụ 25/07/2025)',
        scenario: 'Năm Ất Tỵ 2025 có tháng 6 nhuận theo Âm lịch Việt Nam.',
        calculationSummary:
          'Thuật toán kiểm tra Trung Khí xác định tháng âm lịch bắt đầu từ 25/07/2025 là Tháng 6 nhuận.',
        resultHighlight: '25/07/2025 Dương lịch = Mùng 1 tháng 6 nhuận năm Ất Tỵ.',
        relatedLink: {
          label: 'Kiểm tra chỉ số sức khỏe cá nhân tại Công cụ Tính Chỉ Số BMI Online',
          slug: '/tinh-chi-so-bmi-online/',
        },
      },
    ],
    faqs: [
      {
        question: 'Tại sao đôi khi Âm lịch Việt Nam khác Âm lịch Trung Quốc 1 ngày?',
        answer:
          'Do Việt Nam sử dụng múi giờ UTC+7 còn Trung Quốc dùng múi giờ UTC+8. Nếu thời điểm Trăng mới (Sóc) rơi vào khoảng từ 23:00 đến 23:59 giờ Việt Nam (tức 00:00–00:59 hôm sau giờ Bắc Kinh), ngày mùng 1 giữa hai nước sẽ lệch nhau 1 ngày.',
      },
      {
        question: 'Làm sao biết một năm Âm lịch có tháng nhuận hay không?',
        answer:
          'Mỗi năm âm lịch thông thường chỉ có ~354 ngày, ngắn hơn năm dương lịch ~11 ngày. Vì vậy cứ khoảng 2–3 năm sẽ có 1 năm nhuận gồm 13 tháng âm lịch để khớp lại với bốn mùa Xuân – Hạ – Thu – Đông.',
      },
      {
        question: 'Can Chi của tháng có thay đổi khi gặp tháng nhuận không?',
        answer:
          'Trong lịch cổ truyền, tháng nhuận thường giữ tên chi của tháng chính trước đó kèm ký hiệu "nhuận" (ví dụ tháng 6 nhuận).',
      },
      {
        question: 'Tôi có thể dùng công cụ để tra ngày sinh âm lịch cho người sinh từ năm 1950–2026 không?',
        answer:
          'Hoàn toàn được. Bạn chỉ cần chọn hoặc gõ trực tiếp ngày/tháng/năm dương lịch bất kỳ từ năm 1900 đến năm 2100 để nhận kết quả ngay lập tức.',
      },
    ],
    relatedSlugs: [
      '/tinh-tien-dien-sinh-hoat/',
      '/tinh-chi-so-bmi-online/',
      '/tinh-diem-xet-tot-nghiep-thpt/',
      '/tinh-lai-suat-kep-online/',
    ],
  },
  {
    slug: '/tinh-diem-xet-tot-nghiep-thpt/',
    siloId: 'doi-song-hoc-tap',
    title: 'Công Cụ Tính Điểm Xét Tốt Nghiệp THPT Online',
    shortTitle: 'Tính Điểm Tốt Nghiệp THPT',
    cardSummary:
      'Tính ĐXTN THPT theo công thức mới (4 môn thi + trọng số học bạ Lớp 10, 11, 12), tự động kiểm tra điểm liệt và ngưỡng đỗ ≥ 5,00.',
    seoTitle: 'Tính Điểm Xét Tốt Nghiệp THPT Online Chuẩn Bộ GD&ĐT – Tính Nhanh VN',
    seoDescription:
      'Công cụ tính điểm xét tốt nghiệp THPT online theo quy chế mới nhất: kết hợp điểm 4 môn thi, ĐTB học bạ lớp 10–12 theo trọng số 1-2-3, điểm ưu tiên và điểm khuyến khích.',
    regulationNote: 'Quy chế thi THPT (Thông tư 24/2024/TT-BGDĐT) · Tỷ trọng 50% Thi + 50% Học bạ 10–12',
    keywords: [
      'tính điểm xét tốt nghiệp thpt',
      'đxtn thpt 2026',
      'công thức tính điểm tốt nghiệp mới',
      'điểm liệt thpt',
      'học bạ lớp 10 11 12',
    ],
    formulaPoints: [
      {
        label: 'Điểm trung bình các năm học THPT (trọng số 1 – 2 – 3)',
        detail:
          'ĐTB các năm học = (ĐTB lớp 10 × 1 + ĐTB lớp 11 × 2 + ĐTB lớp 12 × 3) / 6.',
      },
      {
        label: 'Công thức Điểm xét tốt nghiệp (ĐXTN)',
        detail:
          'ĐXTN = [ ((Tổng điểm 4 môn thi + Tổng điểm khuyến khích) / 4 + ĐTB các năm học) / 2 ] + Điểm ưu tiên. Kết quả làm tròn đến 2 chữ số thập phân.',
      },
      {
        label: 'Điều kiện công nhận tốt nghiệp THPT',
        detail:
          'Thí sinh phải dự thi đủ 4 môn (Toán, Ngữ văn và 2 môn tự chọn), KHÔNG có môn thi nào bị điểm liệt (≤ 1,0 điểm) và có ĐXTN từ 5,00 điểm trở lên.',
      },
    ],
    legalNotes: [
      'Lưu ý quy chế mới: Tỷ trọng điểm học bạ tăng lên 50% (tính cả 3 năm lớp 10, 11, 12 thay vì chỉ lớp 12 như trước đây) và không còn cộng điểm chứng chỉ Ngoại ngữ vào ĐXTN (chứng chỉ ngoại ngữ hợp lệ chỉ dùng để miễn thi môn Ngoại ngữ nếu đăng ký).',
      'Bạn có thể nhập số thập phân bằng cả dấu phẩy (8,25) hoặc dấu chấm (8.25).',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Học sinh khá đạt điểm thi trung bình 7,25 và học bạ đều 3 năm',
        scenario:
          'Toán 7,5 · Ngữ văn 7,0 · Tiếng Anh 7,5 · Vật lí 7,0. ĐTB lớp 10 = 7,6; lớp 11 = 7,8; lớp 12 = 8,2. Không có ĐƯT, ĐKK.',
        calculationSummary:
          'ĐTB thi = 29,0 / 4 = 7,25. ĐTB học bạ = (7,6 + 2×7,8 + 3×8,2) / 6 = 7,967. ĐXTN = (7,25 + 7,967) / 2 = 7,608.',
        resultHighlight: 'Điểm xét tốt nghiệp: 7,61 điểm → Đủ điều kiện đỗ tốt nghiệp THPT.',
        relatedLink: {
          label: 'Theo dõi sức khỏe mùa ôn thi tại Công cụ Tính Chỉ Số BMI Online',
          slug: '/tinh-chi-so-bmi-online/',
        },
      },
      {
        title: 'Ví dụ 2: Học sinh có điểm khuyến khích 1,5 và điểm ưu tiên 0,25',
        scenario:
          'Tổng 4 môn thi đạt 22,0 (trung bình 5,50), không môn nào dưới 1,0; ĐTB các năm học đạt 6,80; ĐKK = 1,5; ĐƯT = 0,25.',
        calculationSummary:
          '(Tổng 4 môn + ĐKK) / 4 = (22,0 + 1,5) / 4 = 5,875. Trung bình cộng với học bạ = (5,875 + 6,80) / 2 = 6,3375. Cộng ĐƯT 0,25 = 6,5875.',
        resultHighlight: 'Điểm xét tốt nghiệp: 6,59 điểm → Đủ điều kiện đỗ tốt nghiệp.',
        relatedLink: {
          label: 'Tra ngày thi theo lịch Việt Nam tại Công cụ Đổi Ngày Dương Sang Âm',
          slug: '/doi-ngay-duong-sang-am/',
        },
      },
      {
        title: 'Ví dụ 3: Trường hợp có 1 môn điểm liệt (1,0 điểm) dù ĐXTN trên 5,00',
        scenario:
          'Ngữ văn 7,5 · Lịch sử 7,0 · Địa lí 7,5 nhưng Toán đạt 1,0; ĐTB học bạ 3 năm đạt 7,5.',
        calculationSummary:
          'Dù công thức ra ĐXTN = 6,63 (≥ 5,00), môn Toán bằng 1,0 rơi vào ngưỡng điểm liệt (≤ 1,0).',
        resultHighlight: 'Kết quả: Không đạt điều kiện tốt nghiệp do dính điểm liệt môn Toán.',
        relatedLink: {
          label: 'Tìm hiểu hoạch định tài chính sinh viên tại Công cụ Lãi Suất Kép',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
    ],
    faqs: [
      {
        question: 'Mức điểm liệt trong kỳ thi tốt nghiệp THPT là bao nhiêu?',
        answer:
          'Mọi bài thi hoặc môn thi thành phần có điểm từ 1,0 điểm trở xuống (≤ 1,0) đều bị tính là điểm liệt. Chỉ cần 1 môn đạt 1,0 điểm là thí sinh không đủ điều kiện xét công nhận tốt nghiệp.',
      },
      {
        question: 'Tại sao điểm học bạ lớp 12 lại nhân hệ số 3 còn lớp 10 nhân hệ số 1?',
        answer:
          'Theo Thông tư 24/2024/TT-BGDĐT, điểm trung bình các năm học tính theo trọng số tăng dần (Lớp 10 hệ số 1, Lớp 11 hệ số 2, Lớp 12 hệ số 3) nhằm ghi nhận quá trình rèn luyện xuyên suốt 3 năm THPT đồng thời nhấn mạnh kết quả năm cuối cấp.',
      },
      {
        question: 'Điểm khuyến khích tối đa được cộng là bao nhiêu?',
        answer:
          'Thí sinh đoạt giải học sinh giỏi cấp tỉnh/quốc gia, thi khoa học kỹ thuật hoặc có chứng chỉ nghề hợp lệ theo quy định được cộng điểm khuyến khích tối đa 4,0 điểm (chia đều cho 4 môn thi trong công thức).',
      },
      {
        question: 'Điểm xét tốt nghiệp THPT có phải là điểm xét tuyển Đại học không?',
        answer:
          'Không. Điểm xét tốt nghiệp THPT chỉ dùng để xét cấp bằng tốt nghiệp THPT; xét tuyển Đại học tính theo tổ hợp 3 môn (ví dụ A00, D01), điểm thi đánh giá năng lực hoặc phương thức riêng của từng trường đại học.',
      },
    ],
    relatedSlugs: [
      '/tinh-chi-so-bmi-online/',
      '/doi-ngay-duong-sang-am/',
      '/tinh-lai-suat-kep-online/',
      '/tinh-luong-gross-sang-net/',
    ],
  },
  {
    slug: '/tinh-chi-so-bmi-online/',
    siloId: 'doi-song-hoc-tap',
    title: 'Công Cụ Tính Chỉ Số BMI Online (Chuẩn Châu Á - Thái Bình Dương)',
    shortTitle: 'Tính Chỉ Số BMI Online',
    cardSummary:
      'Đánh giá nhanh thể trạng theo ngưỡng BMI chuẩn Châu Á – Thái Bình Dương (IDI & WPRO), tính cân nặng lý tưởng và mức cần tăng/giảm.',
    seoTitle: 'Tính Chỉ Số BMI Online Chuẩn Châu Á – Thái Bình Dương – Tính Nhanh VN',
    seoDescription:
      'Tính chỉ số khối cơ thể BMI chính xác theo thang đo Châu Á – Thái Bình Dương dành cho người Việt Nam: xem phân loại thể trạng, khoảng cân nặng lý tưởng và mục tiêu kg cần điều chỉnh.',
    regulationNote: 'Thang phân loại IDI & WPRO (Châu Á – Thái Bình Dương) phù hợp thể trạng người Việt',
    keywords: [
      'tính chỉ số bmi online',
      'bmi chuẩn châu á',
      'cân nặng lý tưởng',
      'thừa cân béo phì',
      'chỉ số khối cơ thể',
    ],
    formulaPoints: [
      {
        label: 'Công thức chỉ số khối cơ thể (BMI)',
        detail:
          'BMI = Cân nặng (kg) / [ Chiều cao (m) × Chiều cao (m) ]. Kết quả làm tròn 1 chữ số thập phân.',
      },
      {
        label: 'Bảng phân loại BMI chuẩn Châu Á – Thái Bình Dương (IDI & WPRO)',
        detail:
          'Dưới 18,5: Thiếu cân · 18,5 – 22,9: Bình thường · 23,0 – 24,9: Thừa cân (Tiền béo phì) · 25,0 – 29,9: Béo phì độ I · Từ 30,0 trở lên: Béo phì độ II.',
      },
      {
        label: 'Khoảng cân nặng lý tưởng theo chiều cao',
        detail:
          'Cân nặng lý tưởng tối thiểu = 18,5 × (Chiều cao m)² · Cân nặng lý tưởng tối đa = 22,9 × (Chiều cao m)².',
      },
    ],
    legalNotes: [
      'Thang chuẩn Châu Á – Thái Bình Dương sử dụng ngưỡng thừa cân từ 23,0 và béo phì từ 25,0 (chặt chẽ hơn ngưỡng WHO toàn cầu 25,0 / 30,0) vì người châu Á có tỷ lệ mỡ nội tạng cao hơn ở cùng một mức BMI.',
      'BMI áp dụng chính xác nhất cho người trưởng thành từ 18 tuổi trở lên; không dùng đơn lẻ cho phụ nữ mang thai, vận động viên thể hình có khối lượng cơ rất lớn hoặc trẻ em đang phát triển.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Nam trưởng thành cao 170 cm, nặng 62 kg',
        scenario: 'Nhân viên văn phòng 28 tuổi, chiều cao 1,70 m và cân nặng 62 kg.',
        calculationSummary:
          'BMI = 62 / (1,70 × 1,70) = 62 / 2,89 = 21,45 → làm tròn 21,5. Khoảng cân nặng lý tưởng cho chiều cao 170 cm là 53,5 – 66,2 kg.',
        resultHighlight: 'BMI = 21,5 → Bình thường (Cân đối), đang ở mức lý tưởng.',
        relatedLink: {
          label: 'Tra ngày sinh âm lịch & Ngũ hành tại Công cụ Đổi Ngày Dương Sang Âm',
          slug: '/doi-ngay-duong-sang-am/',
        },
      },
      {
        title: 'Ví dụ 2: Nữ trưởng thành cao 158 cm, nặng 44 kg',
        scenario: 'Sinh viên nữ cao 1,58 m, nặng 44 kg muốn kiểm tra có bị thiếu cân không.',
        calculationSummary:
          'BMI = 44 / (1,58 × 1,58) = 17,6 (< 18,5). Ngưỡng tối thiểu mức bình thường là 18,5 × 2,4964 = 46,2 kg.',
        resultHighlight: 'BMI = 17,6 → Thiếu cân. Nên tăng tối thiểu 2,2 kg để đạt vùng cân đối.',
        relatedLink: {
          label: 'Tính điểm cho học sinh cuối cấp tại Công cụ Điểm Xét Tốt Nghiệp THPT',
          slug: '/tinh-diem-xet-tot-nghiep-thpt/',
        },
      },
      {
        title: 'Ví dụ 3: Nam cao 172 cm, nặng 76 kg — khác biệt giữa chuẩn Châu Á và WHO',
        scenario: 'Người cao 1,72 m, nặng 76 kg kiểm tra nguy cơ béo phì.',
        calculationSummary:
          'BMI = 76 / (1,72 × 1,72) = 25,7. Theo chuẩn Châu Á (≥ 25,0) đã bước vào Béo phì độ I; cân nặng tối đa mức bình thường là 67,7 kg.',
        resultHighlight: 'BMI = 25,7 → Béo phì độ I. Nên giảm khoảng 8,3 kg để quay về ngưỡng an toàn.',
        relatedLink: {
          label: 'Kiểm tra chi tiêu & quỹ dự phòng sức khỏe tại Công cụ Lãi Suất Kép',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
    ],
    faqs: [
      {
        question: 'Tại sao người Việt Nam nên dùng thang BMI Châu Á thay vì thang WHO toàn cầu?',
        answer:
          'Nghiên cứu y khoa chỉ ra rằng ở cùng chỉ số BMI, người gốc Á có tỷ lệ mỡ cơ thể và nguy cơ đái tháo đường tuýp 2, tăng huyết áp cao hơn người châu Âu/châu Mỹ. Do đó ngưỡng bình thường chuẩn Châu Á là 18,5–22,9 thay vì 18,5–24,9.',
      },
      {
        question: 'Chỉ số BMI có phân biệt giữa nam và nữ trưởng thành không?',
        answer:
          'Công thức tính và ngưỡng phân loại BMI của IDI & WPRO áp dụng chung cho cả nam và nữ trưởng thành. Tuy nhiên để đánh giá sâu hơn, bạn nên kết hợp đo vòng eo (nam < 90 cm, nữ < 80 cm theo chuẩn châu Á).',
      },
      {
        question: 'Nên giảm hoặc tăng cân tốc độ bao nhiêu kg/tuần là an toàn?',
        answer:
          'Tốc độ điều chỉnh cân nặng lành mạnh được chuyên gia dinh dưỡng khuyến nghị là từ 0,4 đến 0,7 kg mỗi tuần thông qua cân bằng thâm hụt/thặng dư năng lượng hợp lý kết hợp tập luyện.',
      },
      {
        question: 'Người tập gym nhiều cơ bắp có BMI 25 có bị coi là béo phì không?',
        answer:
          'BMI không phân biệt được khối lượng cơ và khối lượng mỡ. Với người tập thể hình chuyên sâu, nên đo thêm tỷ lệ phần trăm mỡ cơ thể (Body Fat %) và chỉ số vòng eo/hông (WHR).',
      },
    ],
    relatedSlugs: [
      '/tinh-diem-xet-tot-nghiep-thpt/',
      '/doi-ngay-duong-sang-am/',
      '/tinh-tien-dien-sinh-hoat/',
      '/tinh-luong-gross-sang-net/',
    ],
  },
];
