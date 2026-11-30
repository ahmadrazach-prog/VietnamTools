import type { CalculatorMeta } from './silos';

export const CALCULATORS_PART_4: CalculatorMeta[] = [
  {
    slug: '/tao-ma-qr-ngan-hang/',
    siloId: 'van-phong-tien-ich-so',
    title: 'Công Cụ Tạo Mã QR Chuyển Khoản Ngân Hàng (VietQR) Miễn Phí',
    shortTitle: 'Tạo Mã QR Ngân Hàng (VietQR)',
    cardSummary:
      'Tạo mã QR chuyển khoản chuẩn EMVCo / NAPAS 247 cho 10 ngân hàng lớn tại Việt Nam, đính kèm sẵn số tiền & nội dung, tải ảnh PNG sắc nét.',
    seoTitle: 'Tạo Mã QR Ngân Hàng (VietQR) Miễn Phí – Tải Ảnh PNG Chuẩn NAPAS 2026',
    seoDescription:
      'Tạo mã QR chuyển khoản ngân hàng VietQR chuẩn EMVCo/NAPAS cho Vietcombank, Techcombank, MB, BIDV, VietinBank, ACB... Miễn phí, bảo mật ngay trên trình duyệt.',
    regulationNote: 'Chuẩn EMVCo / NAPAS 247 (QRIBFTTA) · Tạo cục bộ trên trình duyệt',
    keywords: [
      'tao ma qr ngan hang',
      'vietqr',
      'qr chuyen khoan',
      'napas 247',
      'bank qr generator',
      'vietcombank',
      'mbbank',
      'techcombank',
      'qr code',
    ],
    formulaPoints: [
      {
        label: 'Chuẩn dữ liệu EMVCo & NAPAS 247 (QRIBFTTA)',
        detail:
          'Mã VietQR sử dụng cấu trúc TLV (Tag-Length-Value) với mã định danh NAPAS A000000727, mã BIN 6 chữ số của ngân hàng thụ hưởng (ví dụ Vietcombank 970436, MB Bank 970422) và mã tiền tệ 704 (VNĐ).',
      },
      {
        label: 'Mã QR tĩnh (11) vs Mã QR động (12)',
        detail:
          'Khi bỏ trống số tiền và nội dung, hệ thống sinh QR tĩnh (Tag 01 = 11) phù hợp in tại quầy thu ngân. Khi điền sẵn số tiền hoặc nội dung, hệ thống sinh QR động (Tag 01 = 12) giúp khách quét thanh toán không cần gõ tay.',
      },
      {
        label: 'Mã kiểm lỗi CRC-16/CCITT-FALSE',
        detail:
          '4 ký tự cuối cùng sau thẻ 6304 là mã kiểm lỗi CRC-16 (đa thức 0x1021) giúp mọi ứng dụng ngân hàng và ví điện tử xác thực tính toàn vẹn của mã QR trước khi hiển thị tên chủ tài khoản.',
      },
      {
        label: 'Bảo mật tuyệt đối ngay trên trình duyệt',
        detail:
          'Toàn bộ chuỗi VietQR và ảnh PNG thẻ quầy thu ngân được vẽ trực tiếp bằng HTML5 Canvas trên thiết bị của bạn, không gửi số tài khoản lên máy chủ bên ngoài.',
      },
    ],
    legalNotes: [
      'Luôn quét thử bằng ứng dụng ngân hàng của bạn để kiểm tra đúng tên chủ tài khoản trước khi in hoặc gửi cho khách hàng.',
      'Nội dung chuyển khoản nên viết tiếng Việt không dấu, tối đa 50 ký tự để tương thích mọi ngân hàng liên kết NAPAS 247.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Mã QR cố định đặt tại quầy thu ngân quán cà phê',
        scenario: 'Chủ quán dùng tài khoản MB Bank (BIN 970422), không cố định số tiền để khách tự nhập theo hóa đơn.',
        calculationSummary: 'Chọn MB Bank → nhập Số tài khoản & Tên chủ tài khoản → bỏ trống Số tiền → chọn mẫu Thẻ quầy thu ngân.',
        resultHighlight: 'Sinh mã QR tĩnh chuẩn NAPAS (Tag 01=11), tải file PNG độ phân giải cao để in mica.',
      },
      {
        title: 'Ví dụ 2: Tạo mã QR thu tiền đơn hàng có sẵn số tiền',
        scenario: 'Shop online thu 450.000 ₫ qua Vietcombank (970436) với nội dung "THANH TOAN DON 8821".',
        calculationSummary: 'Hệ thống mã hóa Tag 54 = 450000 và Tag 62.08 = THANH TOAN DON 8821 kèm CRC-16.',
        resultHighlight: 'Khách mở app ngân hàng quét xong chỉ cần bấm Xác nhận, giảm 100% sai sót số tiền.',
        relatedLink: { label: 'Tính phí bán hàng Shopee 2026', slug: '/tinh-phi-ban-hang-shopee/' },
      },
      {
        title: 'Ví dụ 3: Chia tiền ăn nhóm bạn nhanh qua Techcombank',
        scenario: 'Mỗi thành viên chuyển 185.000 ₫ vào tài khoản Techcombank (970407) với ghi chú "CHIA TIEN AN TOI".',
        calculationSummary: 'Điền số tiền 185.000 ₫ và nội dung, sau đó tải ảnh PNG gửi trực tiếp vào nhóm Zalo.',
        resultHighlight: 'Cả nhóm quét mã chuyển khoản chính xác trong 5 giây không cần sao chép số tài khoản.',
      },
    ],
    faqs: [
      {
        question: 'Mã QR tạo từ công cụ này có quét được trên mọi ứng dụng ngân hàng không?',
        answer:
          'Có. Công cụ xuất đúng chuỗi dữ liệu chuẩn EMVCo / NAPAS 247 (GUID A000000727, dịch vụ QRIBFTTA, CRC-16) nên quét được trên tất cả app ngân hàng Việt Nam (VCB Digibank, Techcombank Mobile, MB, BIDV, ACB, TPBank...) và ví MoMo/ZaloPay hỗ trợ VietQR.',
      },
      {
        question: 'Tại sao khi quét mã QR không cần nhập tên chủ tài khoản trong chuỗi mã hóa?',
        answer:
          'Theo chuẩn VietQR NAPAS 247, ứng dụng ngân hàng sẽ tự truy vấn tên chủ tài khoản chính chủ trực tiếp từ mã BIN ngân hàng và Số tài khoản. Tên chủ tài khoản bạn nhập dùng để in rõ ràng lên thẻ PNG giúp người chuyển đối chiếu bằng mắt.',
      },
      {
        question: 'Tôi có mất phí khi tạo hoặc sử dụng mã VietQR không?',
        answer:
          'Hoàn toàn miễn phí. Bạn có thể tạo không giới hạn số lượng mã QR tĩnh và động, đồng thời tải ảnh PNG chất lượng cao mà không bị gắn watermark làm cản trở quét mã.',
      },
    ],
    relatedSlugs: [
      '/doc-so-thanh-chu/',
      '/tinh-phi-ban-hang-shopee/',
      '/tinh-chiet-khau-phan-tram/',
      '/tao-mat-khau-ngau-nhien/',
    ],
  },
  {
    slug: '/chuyen-chu-thuong-sang-chu-hoa/',
    siloId: 'van-phong-tien-ich-so',
    title: 'Công Cụ Chuyển Chữ Thường Sang Chữ Hoa & Xóa Dấu Tiếng Việt',
    shortTitle: 'Chuyển Chữ Hoa & Xóa Dấu',
    cardSummary:
      'Chuyển đổi 1 chạm: CHỮ IN HOA, chữ in thường, Viết Hoa Đầu Từ, Viết hoa đầu câu, xóa dấu tiếng Việt chuẩn Unicode và dọn khoảng trắng thừa.',
    seoTitle: 'Chuyển Chữ Thường Sang Chữ Hoa & Xóa Dấu Tiếng Việt Online',
    seoDescription:
      'Công cụ chuyển chữ thường sang CHỮ HOA, viết hoa đầu từ, viết hoa đầu câu, bỏ dấu tiếng Việt (khong dau) và xóa khoảng trắng thừa tức thì, miễn phí.',
    regulationNote: 'Hỗ trợ đầy đủ Unicode tiếng Việt (ă, â, đ, ê, ô, ơ, ư)',
    keywords: [
      'chuyen chu thuong sang chu hoa',
      'viet hoa dau tu',
      'xoa dau tieng viet',
      'bo dau tieng viet',
      'case converter',
      'remove accents',
      'uppercase lowercase',
    ],
    formulaPoints: [
      {
        label: 'Chuyển đổi chuẩn Locale tiếng Việt (vi-VN)',
        detail:
          'Sử dụng chuẩn biến đổi chữ cái tiếng Việt giúp xử lý chính xác toàn bộ nguyên âm có dấu (ă, â, ê, ô, ơ, ư) và phụ âm đ/Đ mà không bị lỗi font chữ.',
      },
      {
        label: 'Bỏ dấu tiếng Việt (khong dau) giữ nguyên cấu trúc',
        detail:
          'Tách tổ hợp dấu Unicode NFD để loại bỏ toàn bộ thanh điệu và chuyển đ → d, Đ → D, rất hữu ích khi nhập tên chủ tài khoản, nội dung chuyển khoản, tên miền hoặc dữ liệu hệ thống.',
      },
      {
        label: 'Viết Hoa Đầu Mỗi Từ & Viết hoa đầu câu thông minh',
        detail:
          'Tự động chuẩn hóa danh sách họ tên (nguyễn văn a → Nguyễn Văn A) hoặc bài viết bị kẹt phím Caps Lock về định dạng chuẩn văn bản hành chính chỉ trong 1 cú nhấp chuột.',
      },
      {
        label: 'Dọn dẹp khoảng trắng thừa & tải file .txt',
        detail:
          'Loại bỏ dấu cách lặp ở giữa câu, khoảng trắng đầu/cuối dòng khi copy từ PDF hoặc Word, đồng thời cho phép sao chép hoặc xuất thẳng file .txt.',
      },
    ],
    legalNotes: [
      'Toàn bộ thao tác xử lý diễn ra cục bộ trong trình duyệt, an toàn cho hợp đồng, danh sách khách hàng và tài liệu nội bộ.',
      'Có nút Hoàn tác (Undo) giúp khôi phục lại nội dung trước bước chuyển đổi gần nhất.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Chuẩn hóa danh sách họ tên viết hoa toàn bộ',
        scenario: 'Copy danh sách "NGUYỄN THỊ MINH ANH" từ bảng Excel cần chuyển sang dạng viết hoa đầu mỗi từ.',
        calculationSummary: 'Dán văn bản vào ô nhập → bấm "Viết Hoa Đầu Mỗi Từ".',
        resultHighlight: 'Kết quả tức thì: "Nguyễn Thị Minh Anh" chuẩn định dạng in bằng khen / giấy tờ.',
      },
      {
        title: 'Ví dụ 2: Xóa dấu tiếng Việt để làm nội dung chuyển khoản / slug URL',
        scenario: 'Chuỗi "Thanh toán hợp đồng xây dựng tháng 11" cần bỏ dấu để nhập vào hệ thống kế toán.',
        calculationSummary: 'Bấm "Xóa dấu tiếng Việt (khong dau)" → tùy chọn bấm thêm "CHỮ IN HOA".',
        resultHighlight: 'Kết quả: "Thanh toan hop dong xay dung thang 11" (chuyển đúng chữ đ → d).',
        relatedLink: { label: 'Tạo mã QR chuyển khoản VietQR', slug: '/tao-ma-qr-ngan-hang/' },
      },
      {
        title: 'Ví dụ 3: Sửa đoạn văn bị dính Caps Lock và thừa khoảng trắng',
        scenario: 'Đoạn văn copy từ file PDF bị viết hoa toàn bộ và có nhiều dấu cách kép giữa các từ.',
        calculationSummary: 'Bấm "Xóa khoảng trắng thừa" sau đó bấm "Viết hoa đầu câu".',
        resultHighlight: 'Văn bản sạch đẹp, chuẩn ngữ pháp sẵn sàng dán vào Word hoặc Email.',
      },
    ],
    faqs: [
      {
        question: 'Công cụ xóa dấu tiếng Việt có chuyển đúng chữ "đ" và "Đ" không?',
        answer:
          'Có. Ngoài việc loại bỏ 5 dấu thanh và dấu mũ/móc theo chuẩn Unicode NFD, công cụ xử lý riêng cặp ký tự đ → d và Đ → D nên không bao giờ sót chữ đ.',
      },
      {
        question: 'Có giới hạn số lượng ký tự hay số dòng khi chuyển đổi không?',
        answer:
          'Không giới hạn cứng. Vì xử lý trực tiếp trên trình duyệt bằng JavaScript tối ưu, bạn có thể dán hàng chục nghìn ký tự từ Word/Excel và chuyển đổi trong tích tắc.',
      },
      {
        question: 'Tôi có thể tải kết quả sau khi chuyển đổi về máy dưới dạng file văn bản không?',
        answer:
          'Có. Ngoài nút Sao chép nhanh, bạn có thể bấm nút "Tải file .txt" để lưu trực tiếp văn bản đã chuẩn hóa về máy tính hoặc điện thoại.',
      },
    ],
    relatedSlugs: [
      '/dem-so-tu-online/',
      '/doc-so-thanh-chu/',
      '/tao-ma-qr-ngan-hang/',
      '/tao-mat-khau-ngau-nhien/',
    ],
  },
  {
    slug: '/dem-so-tu-online/',
    siloId: 'van-phong-tien-ich-so',
    title: 'Công Cụ Đếm Số Từ, Ký Tự & Mật Độ Từ Khóa Online',
    shortTitle: 'Đếm Số Từ & Ký Tự Online',
    cardSummary:
      'Đếm chính xác số từ, ký tự có/không dấu cách, số câu, đoạn văn, ước tính thời gian đọc và thống kê Top 5 từ khóa lặp nhiều nhất cho SEO & viết luận.',
    seoTitle: 'Đếm Số Từ, Đếm Ký Tự & Mật Độ Từ Khóa Tiếng Việt Online',
    seoDescription:
      'Công cụ đếm số từ online, đếm ký tự có/không dấu cách, số câu, đoạn văn, thời gian đọc và phân tích Top 5 từ khóa tiếng Việt tức thì.',
    regulationNote: 'Hỗ trợ tiếng Việt chuẩn Unicode · Tối ưu viết bài SEO & Tiểu luận',
    keywords: [
      'dem so tu online',
      'dem ky tu',
      'word counter',
      'character counter',
      'mat do tu khoa',
      'keyword density',
      'thoi gian doc',
    ],
    formulaPoints: [
      {
        label: 'Đếm từ & ký tự chuẩn Unicode tiếng Việt',
        detail:
          'Nhận diện chính xác các từ tiếng Việt có dấu, chữ số và từ ghép gạch nối, phân tách rõ ràng giữa "Ký tự có dấu cách" và "Ký tự không dấu cách".',
      },
      {
        label: 'Đếm số câu & số đoạn văn tự động',
        detail:
          'Phân tích dấu kết câu (., !, ?, …) và ngắt dòng để thống kê chính xác cấu trúc bài luận, bài báo hoặc bài đăng mạng xã hội.',
      },
      {
        label: 'Ước tính thời gian đọc & thuyết trình',
        detail:
          'Tính thời gian đọc thầm trung bình ở tốc độ 200 từ/phút và thời gian đọc thuyết trình ở tốc độ 130 từ/phút.',
      },
      {
        label: 'Phân tích Top 5 từ đơn & cụm 2 từ phổ biến nhất',
        detail:
          'Tính tần suất xuất hiện và mật độ từ khóa (%) giúp người làm nội dung SEO tránh nhồi nhét từ khóa (nên giữ mật độ 1% – 2,5%) và hỗ trợ lọc bỏ từ nối phổ thông.',
      },
    ],
    legalNotes: [
      'Giới hạn ký tự phổ biến tham khảo: Tiêu đề SEO (50–60 ký tự), Meta Description (120–160 ký tự), bài đăng X/Threads (280–500 ký tự).',
      'Văn bản nhập vào chỉ phân tích cục bộ trong trình duyệt, không lưu trữ ra ngoài.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Kiểm tra độ dài thẻ Title và Meta Description SEO',
        scenario: 'Biên tập viên cần kiểm tra mô tả bài viết không vượt quá 160 ký tự để không bị Google cắt chữ.',
        calculationSummary: 'Dán đoạn Meta Description vào khung nhập và xem chỉ số "Ký tự (có dấu cách)".',
        resultHighlight: 'Hiển thị tức thì 148 ký tự — đạt chuẩn hiển thị trọn vẹn trên kết quả tìm kiếm.',
      },
      {
        title: 'Ví dụ 2: Kiểm tra bài tiểu luận yêu cầu tối thiểu 1.500 từ',
        scenario: 'Sinh viên dán bài viết học thuật vào công cụ để đo số từ, số đoạn và thời gian thuyết trình.',
        calculationSummary: 'Công cụ tách từ chuẩn Unicode và tính thời gian nói ở mức 130 từ/phút.',
        resultHighlight: '1.560 từ · 14 đoạn văn · Thời gian đọc ~7 phút 48 giây · Thuyết trình ~12 phút.',
        relatedLink: { label: 'Chuyển chữ thường sang chữ hoa & xóa dấu', slug: '/chuyen-chu-thuong-sang-chu-hoa/' },
      },
      {
        title: 'Ví dụ 3: Kiểm tra mật độ từ khóa bài viết chuẩn SEO',
        scenario: 'Copy bài viết 1.000 từ về "lãi suất kép" và bật tùy chọn lọc từ nối tiếng Việt.',
        calculationSummary: 'Xem bảng Top 5 cụm 2 từ (bigram) để đo tỷ lệ lặp của cụm "lãi suất" và "suất kép".',
        resultHighlight: 'Phát hiện mật độ từ khóa 2,1% — nằm trong ngưỡng tự nhiên an toàn.',
      },
    ],
    faqs: [
      {
        question: 'Công cụ đếm số từ có khớp với Microsoft Word và Google Docs không?',
        answer:
          'Rất sát (chênh lệch dưới 1% với các ký tự đặc biệt đứng riêng lẻ). Công cụ sử dụng biểu thức Unicode tách theo ranh giới từ tiếng Việt và chữ số giống cơ chế chuẩn của trình soạn thảo văn bản.',
      },
      {
        question: 'Tại sao bảng Top 5 từ khóa lại có thêm cột cụm 2 từ (Bigram)?',
        answer:
          'Tiếng Việt giàu từ ghép 2 âm tiết (ví dụ: "lãi suất", "thu nhập", "ngân hàng", "chuyển khoản"). Thống kê cả từ đơn và cụm 2 từ giúp bạn đánh giá mật độ từ khóa tiếng Việt chính xác hơn hẳn các công cụ tiếng Anh.',
      },
      {
        question: 'Tốc độ đọc 200 từ/phút áp dụng cho đối tượng nào?',
        answer:
          '200 từ/phút là tốc độ đọc hiểu trung bình của người trưởng thành với văn bản tiếng Việt trên màn hình web và điện thoại.',
      },
    ],
    relatedSlugs: [
      '/chuyen-chu-thuong-sang-chu-hoa/',
      '/doc-so-thanh-chu/',
      '/tinh-diem-trung-binh-mon/',
      '/tinh-so-ngay-giua-hai-ngay/',
    ],
  },
  {
    slug: '/tinh-tuoi-online/',
    siloId: 'doi-song-hoc-tap',
    title: 'Công Cụ Tính Tuổi Chính Xác, Con Giáp & Cung Mệnh Theo Ngày Sinh',
    shortTitle: 'Tính Tuổi, Con Giáp & Cung Mệnh',
    cardSummary:
      'Tính chính xác số tuổi (năm, tháng, ngày), tuổi mụ Âm lịch, đếm ngược sinh nhật, cung hoàng đạo, Can Chi – Con Giáp, Ngũ Hành bản mệnh & Cung Mệnh Bát Trạch.',
    seoTitle: 'Tính Tuổi Online Chính Xác – Xem Con Giáp, Ngũ Hành & Cung Mệnh 2026',
    seoDescription:
      'Tính chính xác tuổi hiện tại (năm, tháng, ngày sống), đếm ngược ngày sinh nhật, tra cứu Can Chi, Con Giáp, Ngũ Hành Nạp Âm và Cung Mệnh Bát Trạch Nam/Nữ.',
    regulationNote: 'Âm lịch chuẩn UTC+7 · Lục Thập Hoa Giáp & Cung Phi Bát Trạch',
    keywords: [
      'tinh tuoi online',
      'xem con giap',
      'cung menh',
      'ngu hanh ban menh',
      'tuoi mu',
      'cung hoang dao',
      'age calculator',
      'zodiac',
    ],
    formulaPoints: [
      {
        label: 'Tính tuổi dương lịch chính xác đến từng ngày',
        detail:
          'Tự động xử lý tháng 28/29/30/31 ngày và năm nhuận để trả về tuổi thực (X tuổi, Y tháng, Z ngày), tổng số ngày đã sống và số ngày đếm ngược tới sinh nhật tiếp theo.',
      },
      {
        label: 'Quy đổi năm sinh Âm lịch & Can Chi chuẩn Tết Nguyên Đán',
        detail:
          'Người sinh tháng 1 hoặc đầu tháng 2 dương lịch trước ngày Mùng 1 Tết sẽ được quy đổi chính xác về năm Âm lịch trước đó (tránh nhầm lẫn tuổi con giáp đầu năm).',
      },
      {
        label: 'Ngũ Hành bản mệnh theo 60 Hoa Giáp (Nạp Âm)',
        detail:
          'Xác định chính xác một trong 30 nạp âm Ngũ Hành (Kim, Mộc, Thủy, Hỏa, Thổ) tương ứng với năm sinh Âm lịch, ví dụ 1995 Ất Hợi là Sơn Đầu Hỏa.',
      },
      {
        label: 'Cung Mệnh Bát Trạch theo Giới tính (Nam / Nữ)',
        detail:
          'Tính Quái số từ tổng chữ số năm sinh Âm lịch chia 9 để phân loại Đông Tứ Mệnh (Khảm, Ly, Chấn, Tốn) hay Tây Tứ Mệnh (Càn, Khôn, Cấn, Đoài) kèm 4 hướng tốt.',
      },
    ],
    legalNotes: [
      'Tuổi mụ (tuổi Âm lịch) được tính bằng: Năm Âm lịch hiện tại − Năm sinh Âm lịch + 1.',
      'Thông tin Ngũ Hành và Cung Mệnh mang tính tham khảo văn hóa phong thủy truyền thống Việt Nam.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Người sinh ngày 15/08/1995 (Nam)',
        scenario: 'Tra cứu tuổi chính xác, cung hoàng đạo, Can Chi và Cung Mệnh Bát Trạch.',
        calculationSummary: 'Âm lịch 20/07/1995 (Ất Hợi) → Nạp Âm Sơn Đầu Hỏa · Nam 1995 tổng chữ số = 24 → dư 6 → Quái số 5 quy về Khôn (Thổ).',
        resultHighlight: 'Con giáp Hợi (Lợn) · Mệnh Hỏa (Sơn Đầu Hỏa) · Cung Khôn (Tây Tứ Mệnh) · Sư Tử.',
      },
      {
        title: 'Ví dụ 2: Người sinh đầu năm 20/01/1998 (Nữ) trước Tết Mậu Dần',
        scenario: 'Ngày 20/01/1998 dương lịch rơi vào tháng Chạp năm Đinh Sửu (chưa sang Tết 28/01/1998).',
        calculationSummary: 'Công cụ đổi sang Âm lịch là 22/12/1997 (Đinh Sửu) thay vì tính nhầm là Mậu Dần.',
        resultHighlight: 'Chính xác tuổi Đinh Sửu · Mệnh Giản Hạ Thủy · Cung hoàng đạo Ma Kết / Bảo Bình.',
        relatedLink: { label: 'Đổi ngày Dương lịch sang Âm lịch chi tiết', slug: '/doi-ngay-duong-sang-am/' },
      },
      {
        title: 'Ví dụ 3: Tính tuổi thai nhi hoặc em bé sinh năm 2026 (Bính Ngọ)',
        scenario: 'Gia đình muốn xem bé sinh 10/05/2026 (Bính Ngọ) thuộc mệnh gì và cung nào.',
        calculationSummary: 'Năm Bính Ngọ 2026 thuộc nạp âm Thiên Hà Thủy (Nước trên trời).',
        resultHighlight: 'Tuổi Bính Ngọ (Ngựa) · Mệnh Thủy (Thiên Hà Thủy) · Cung Kim Ngưu.',
      },
    ],
    faqs: [
      {
        question: 'Tại sao người sinh tháng 1 dương lịch đôi khi lại mang con giáp của năm trước?',
        answer:
          'Con giáp và Can Chi Việt Nam tính theo Tết Nguyên Đán Âm lịch (thường rơi vào cuối tháng 1 hoặc đầu tháng 2 dương lịch). Công cụ tự động đổi ngày sinh dương lịch sang Âm lịch trước khi xác định Can Chi và Ngũ Hành.',
      },
      {
        question: 'Cung Mệnh (Cung Phi) khác gì với Mệnh Ngũ Hành (Sinh Mệnh)?',
        answer:
          'Mệnh Ngũ Hành (Nạp Âm) giống nhau cho cả Nam và Nữ sinh cùng năm Âm lịch (dùng xem màu sắc, tương sinh). Cung Mệnh Bát Trạch khác nhau giữa Nam và Nữ, thường dùng tham khảo hướng nhà, hướng bàn làm việc (Đông Tứ Mệnh / Tây Tứ Mệnh).',
      },
      {
        question: 'Tuổi mụ được tính như thế nào?',
        answer:
          'Theo phong tục Việt Nam, trẻ em mới sinh ra đã tính là 1 tuổi (tuổi trong bụng mẹ), sang mỗi dịp Tết Nguyên Đán lại cộng thêm 1 tuổi, nên Tuổi mụ = Năm Âm lịch hiện tại − Năm sinh Âm lịch + 1.',
      },
    ],
    relatedSlugs: [
      '/doi-ngay-duong-sang-am/',
      '/tinh-so-ngay-giua-hai-ngay/',
      '/tinh-tuoi-thai-ngay-du-sinh/',
      '/tinh-chi-so-bmi-online/',
    ],
  },
  {
    slug: '/tinh-so-ngay-giua-hai-ngay/',
    siloId: 'van-phong-tien-ich-so',
    title: 'Công Cụ Tính Số Ngày Giữa Hai Mốc Thời Gian & Ngày Làm Việc',
    shortTitle: 'Tính Số Ngày & Ngày Làm Việc',
    cardSummary:
      'Đếm chính xác số ngày dương lịch, số tuần, số tháng và số ngày làm việc (trừ Thứ 7, Chủ Nhật) giữa 2 mốc thời gian, hoặc cộng/trừ N ngày nhanh.',
    seoTitle: 'Tính Số Ngày Giữa Hai Ngày & Đếm Ngày Làm Việc Online 2026',
    seoDescription:
      'Công cụ tính số ngày giữa hai mốc thời gian, đếm ngày làm việc (trừ cuối tuần T7/CN) và cộng/trừ N ngày chính xác theo lịch dương 2026.',
    regulationNote: 'Hỗ trợ 2 chế độ: Đếm khoảng cách ngày & Cộng/Trừ ngày làm việc',
    keywords: [
      'tinh so ngay giua hai ngay',
      'dem ngay',
      'ngay lam viec',
      'cong tru ngay',
      'date difference',
      'working days calculator',
      'business days',
    ],
    formulaPoints: [
      {
        label: 'Đếm chính xác ngày dương lịch & năm nhuận',
        detail:
          'Sử dụng mốc chuẩn UTC để tính khoảng cách chính xác giữa ngày bắt đầu và ngày kết thúc, tránh lệch giờ mùa hè và tính đúng các năm nhuận 366 ngày.',
      },
      {
        label: 'Tách riêng Ngày làm việc (Thứ 2 – Thứ 6) & Ngày cuối tuần',
        detail:
          'Tự động thống kê số ngày làm việc hành chính, số ngày Thứ 7 và số ngày Chủ Nhật nằm trong khoảng thời gian — rất tiện tính tiến độ dự án, thời hạn hợp đồng và ngày phép.',
      },
      {
        label: 'Tùy chọn tính cả ngày kết thúc (+1 ngày)',
        detail:
          'Phù hợp khi tính số ngày lưu trú, số ngày công hoặc thời hạn bảo hành tính gộp cả ngày đầu và ngày cuối.',
      },
      {
        label: 'Chế độ Cộng / Trừ N ngày (Ngày lịch hoặc Ngày làm việc)',
        detail:
          'Tìm nhanh ngày đáo hạn hợp đồng, hạn thanh toán 30 ngày, 45 ngày, 60 ngày hoặc cộng thêm N ngày làm việc bỏ qua Thứ 7 & Chủ Nhật.',
      },
    ],
    legalNotes: [
      'Số ngày làm việc mặc định loại trừ Thứ 7 và Chủ Nhật. Nếu khoảng thời gian đi qua dịp Lễ/Tết Việt Nam (30/4, 2/9, Tết Nguyên Đán...), bạn trừ thêm số ngày nghỉ lễ thực tế.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Đếm số ngày làm việc trong Quý 1/2026 (01/01 – 31/03/2026)',
        scenario: 'Phòng nhân sự cần biết tổng số ngày dương lịch và số ngày làm việc T2–T6 trong Quý 1 (tính cả ngày cuối).',
        calculationSummary: 'Chọn 01/01/2026 → 31/03/2026, bật "Tính gộp cả ngày kết thúc".',
        resultHighlight: '90 ngày lịch (12 tuần 6 ngày) · 64 ngày làm việc hành chính · 26 ngày T7/CN.',
      },
      {
        title: 'Ví dụ 2: Tìm ngày đáo hạn hợp đồng sau 45 ngày làm việc',
        scenario: 'Hợp đồng ký ngày 02/03/2026 có thời hạn bàn giao 45 ngày làm việc (không tính T7/CN).',
        calculationSummary: 'Chuyển sang tab Cộng/Trừ ngày → chọn 02/03/2026 → Cộng 45 ngày → bật "Chỉ tính ngày làm việc".',
        resultHighlight: 'Ngày bàn giao chính xác: Thứ Hai, 04/05/2026 (tương đương 63 ngày lịch).',
        relatedLink: { label: 'Tính lãi suất gửi tiết kiệm theo số ngày', slug: '/tinh-lai-suat-tiet-kiem/' },
      },
      {
        title: 'Ví dụ 3: Đếm ngược số ngày còn lại đến cuối năm 2026',
        scenario: 'Đo khoảng cách từ ngày hiện tại tới 31/12/2026 để lập kế hoạch KPI.',
        calculationSummary: 'Nhập ngày bắt đầu và 31/12/2026 để xem tổng số ngày, số tuần và số giờ còn lại.',
        resultHighlight: 'Hiển thị tức thì tổng ngày, số tuần, số tháng và tổng ngày làm việc còn lại.',
      },
    ],
    faqs: [
      {
        question: 'Khi nào nên bật tùy chọn "Tính gộp cả ngày kết thúc (+1 ngày)"?',
        answer:
          'Bật tùy chọn này khi bạn muốn đếm số ngày bao gồm cả hai đầu mốc (ví dụ nghỉ phép từ Thứ Hai đến Thứ Tư là 3 ngày). Tắt tùy chọn này khi tính số đêm khách sạn hoặc kỳ hạn tính lãi tiền gửi (từ ngày 01 đến ngày 31 là 30 ngày).',
      },
      {
        question: 'Chế độ cộng/trừ ngày làm việc hoạt động như thế nào?',
        answer:
          'Khi bật "Chỉ tính ngày làm việc (T2–T6)", hệ thống sẽ bỏ qua toàn bộ Thứ 7 và Chủ Nhật trong quá trình đếm tiến hoặc đếm lùi, giúp xác định chính xác hạn xử lý hồ sơ hành chính và giao hàng.',
      },
      {
        question: 'Nếu tôi chọn ngày kết thúc nhỏ hơn ngày bắt đầu thì sao?',
        answer:
          'Công cụ tự động đảo khoảng đo để tính giá trị dương chính xác và gắn ghi chú rằng mốc kết thúc nằm trước mốc bắt đầu.',
      },
    ],
    relatedSlugs: [
      '/tinh-tuoi-online/',
      '/doi-ngay-duong-sang-am/',
      '/tinh-lai-suat-tiet-kiem/',
      '/tinh-tuoi-thai-ngay-du-sinh/',
    ],
  },
  {
    slug: '/tinh-cong-suat-dieu-hoa/',
    siloId: 'doi-song-hoc-tap',
    title: 'Công Cụ Tính Công Suất Điều Hòa (BTU / HP) Theo Diện Tích Phòng',
    shortTitle: 'Tính Công Suất Điều Hòa (BTU/HP)',
    cardSummary:
      'Tính chính xác công suất làm lạnh BTU/h theo diện tích, chiều cao trần, hướng nắng Tây, số người ở, đề xuất máy 1–2.5 HP và ước tính kWh điện hàng tháng.',
    seoTitle: 'Tính Công Suất Điều Hòa (BTU / HP) Theo Diện Tích Phòng Chuẩn Nhất 2026',
    seoDescription:
      'Tính nhanh công suất điều hòa (BTU và ngựa HP) theo diện tích/thể tích phòng, hướng nắng gắt, số người dùng và ước tính tiền điện hàng tháng.',
    regulationNote: 'Tiêu chuẩn nhiệt lạnh 200 BTU/m³ (600 BTU/m² trần 3m) · Liên kết bảng giá điện EVN',
    keywords: [
      'tinh cong suat dieu hoa',
      'tinh btu may lanh',
      'chon dieu hoa bao nhieu hp',
      'may lanh 1 hp',
      '1.5 hp',
      'air conditioner btu calculator',
      'ac sizing',
    ],
    formulaPoints: [
      {
        label: 'Công thức chuẩn theo thể tích phòng (m³)',
        detail:
          'BTU cơ bản = Thể tích phòng (Dài × Rộng × Cao) × 200 BTU/m³. Với chiều cao trần phổ biến 3,0m, mức này tương đương đúng 600 BTU/m².',
      },
      {
        label: 'Hệ số bức xạ nhiệt theo hướng nắng',
        detail:
          'Phòng kín ít nắng nhân 0,95; phòng tiêu chuẩn nhân 1,0; phòng hướng Tây nắng gắt, nhiều cửa kính hoặc tầng áp mái nhân 1,2 để máy không bị quá tải vào trưa hè.',
      },
      {
        label: 'Cộng phụ tải số người & thiết bị tỏa nhiệt',
        detail:
          'Từ người thứ 3 trở đi trong phòng cộng thêm +600 BTU/người; mỗi thiết bị sinh nhiệt thường xuyên (PC, TV lớn, tủ lạnh, bếp) cộng thêm +500 BTU.',
      },
      {
        label: 'Quy đổi sang công suất máy (HP / Ngựa) & kWh/tháng',
        detail:
          '9.000 BTU = 1 HP · 12.000 BTU = 1,5 HP · 18.000 BTU = 2 HP · 24.000 BTU = 2,5 HP. Hỗ trợ ước tính sản lượng kWh/tháng giữa máy Inverter và máy thường.',
      },
    ],
    legalNotes: [
      'Nên chọn dư công suất khoảng 10–15% nếu phòng thông hành lang, hay mở cửa hoặc ở khu vực nắng nóng gay gắt để máy Inverter chạy ở dải tải tiết kiệm điện nhất.',
      'Bạn có thể mang số kWh ước tính sang Công cụ tính tiền điện EVN 5 bậc để dự trù hóa đơn tiền điện mùa hè.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Phòng ngủ tiêu chuẩn 14 m² (3,5m × 4m, trần 3m)',
        scenario: '2 người ngủ, ít nắng, dùng máy lạnh Inverter 8 tiếng/đêm.',
        calculationSummary: 'Thể tích 42 m³ × 200 = 8.400 BTU × 0,95 (ít nắng) = 7.980 BTU/h.',
        resultHighlight: 'Đề xuất: Điều hòa 1 HP (9.000 BTU) · Tiêu thụ ước tính ~132 kWh/tháng.',
        relatedLink: { label: 'Tính tiền điện EVN 5 bậc mới 2026', slug: '/tinh-tien-dien-sinh-hoat/' },
      },
      {
        title: 'Ví dụ 2: Phòng ngủ hướng Tây nắng gắt 16 m²',
        scenario: 'Phòng 16 m² trần 3m, cửa kính hướng Tây, 2 người + 1 PC làm việc.',
        calculationSummary: '48 m³ × 200 = 9.600 BTU × 1,2 (hướng Tây) + 500 BTU (PC) = 12.020 BTU/h.',
        resultHighlight: 'Đề xuất: Điều hòa 1.5 HP (12.000 BTU) — nếu lắp 1 HP máy sẽ chạy hết công suất rất tốn điện.',
      },
      {
        title: 'Ví dụ 3: Phòng khách 28 m² (4m × 7m, trần 3,2m)',
        scenario: '4 người sinh hoạt, nắng vừa, có TV lớn và đèn chiếu sáng.',
        calculationSummary: '89,6 m³ × 200 = 17.920 BTU + 1.200 BTU (2 người thêm) + 500 BTU = 19.620 BTU/h.',
        resultHighlight: 'Đề xuất: Điều hòa 2.5 HP (24.000 BTU) để làm lạnh nhanh và êm ái.',
      },
    ],
    faqs: [
      {
        question: '1 HP (1 ngựa) tương đương bao nhiêu BTU?',
        answer:
          'Trong dân dụng tại Việt Nam, 1 HP (1 ngựa) tương đương khoảng 9.000 BTU/h; 1.5 HP là 12.000 BTU/h; 2 HP là 18.000 BTU/h; và 2.5 HP là 24.000 BTU/h.',
      },
      {
        question: 'Phòng 15 m² nên lắp máy 1 HP hay 1.5 HP?',
        answer:
          'Nếu trần cao ≤ 3m, phòng kín và ít nắng thì 1 HP (9.000 BTU) vừa đủ. Nhưng nếu phòng ở hướng Tây, tầng trên cùng, hoặc có trên 2 người/nhiều thiết bị điện thì nên chọn 1.5 HP (12.000 BTU) để làm mát nhanh và bền máy hơn.',
      },
      {
        question: 'Điều hòa Inverter tiết kiệm điện hơn máy thường bao nhiêu?',
        answer:
          'Khi sử dụng liên tục từ 6–8 tiếng/ngày trở lên trong phòng đúng công suất, điều hòa Inverter thường tiết kiệm khoảng 25%–35% điện năng tiêu thụ so với máy không Inverter.',
      },
    ],
    relatedSlugs: [
      '/tinh-tien-dien-sinh-hoat/',
      '/tinh-chi-phi-xay-nha/',
      '/tinh-chiet-khau-phan-tram/',
      '/tinh-lai-suat-vay-ngan-hang/',
    ],
  },
  {
    slug: '/tinh-chi-phi-xay-nha/',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Công Cụ Tính Chi Phí Xây Nhà Trọn Gói Theo m² Mới Nhất 2026',
    shortTitle: 'Tính Chi Phí Xây Nhà 2026',
    cardSummary:
      'Dự toán tổng ngân sách xây nhà phố, biệt thự, nhà cấp 4 theo diện tích quy đổi (Móng 30–50%, Thân 100%/tầng, Mái 30–70%) và đơn giá xây thô / trọn gói 2026.',
    seoTitle: 'Tính Chi Phí Xây Nhà Trọn Gói Theo m² Mới Nhất 2026 (Chuẩn Nhà Thầu)',
    seoDescription:
      'Dự toán chi phí xây nhà theo m² năm 2026: tính diện tích quy đổi móng đơn/băng/cọc, số tầng, mái tôn/bằng/Thái và đơn giá xây thô hoặc trọn gói chìa khóa trao tay.',
    regulationNote: 'Đơn giá tham khảo thị trường xây dựng dân dụng Việt Nam 2026',
    keywords: [
      'tinh chi phi xay nha',
      'gia xay nha tron goi 2026',
      'don gia xay tho',
      'du toan xay nha theo m2',
      'xay nha pho',
      'house construction cost calculator',
    ],
    formulaPoints: [
      {
        label: 'Hệ số quy đổi diện tích phần Móng',
        detail:
          'Móng đơn tính 30% diện tích sàn trệt; Móng cọc tính 40% (chưa gồm chi phí ép cọc bê tông); Móng băng tính 50% diện tích sàn trệt.',
      },
      {
        label: 'Diện tích phần Thân (Số tầng xây dựng)',
        detail:
          'Mỗi tầng (trệt, lầu 1, lầu 2...) tính 100% diện tích sàn xây dựng. Ví dụ nhà 1 trệt 2 lầu có 3 tầng = 300% diện tích sàn.',
      },
      {
        label: 'Hệ số quy đổi phần Mái',
        detail:
          'Mái tôn tính 30% diện tích; Mái bằng đổ bê tông cốt thép tính 50%; Mái Thái hoặc Mái Nhật vì kèo lợp ngói tính 70% diện tích.',
      },
      {
        label: 'Đơn giá Xây thô vs Trọn gói chìa khóa trao tay 2026',
        detail:
          'Xây thô & nhân công hoàn thiện khoảng 3,4 – 4,0 triệu/m²; Trọn gói phổ thông khoảng 5,8 – 6,8 triệu/m²; Trọn gói khá – cao cấp khoảng 7,2 – 9,0 triệu/m² (có thể tự sửa theo báo giá địa phương).',
      },
    ],
    legalNotes: [
      'Dự toán theo m² là mức khái toán chuẩn nhà thầu dân dụng, thường chưa bao gồm chi phí ép cọc sâu, tháo dỡ nhà cũ, nội thất rời (sofa, giường, tủ bếp cao cấp) và xin giấy phép xây dựng.',
      'Nên dự phòng thêm 5% – 10% ngân sách phát sinh vật tư hoàn thiện trong quá trình thi công.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Nhà phố 2 tầng (1 trệt 1 lầu), diện tích 80 m², móng băng, mái bằng',
        scenario: 'Chọn gói xây nhà trọn gói phổ thông đơn giá 6.200.000 ₫/m².',
        calculationSummary: 'Móng băng 40 m² (50%) + 2 tầng 160 m² (200%) + Mái bằng 40 m² (50%) = 240 m² quy đổi × 6,2 triệu.',
        resultHighlight: 'Tổng dự toán trọn gói: 1.488.000.000 ₫ (~1,49 tỷ đồng).',
        relatedLink: { label: 'Tính lãi suất vay ngân hàng xây nhà', slug: '/tinh-lai-suat-vay-ngan-hang/' },
      },
      {
        title: 'Ví dụ 2: Nhà cấp 4 mái Thái 100 m², móng đơn',
        scenario: 'Chủ nhà xây ở tỉnh với gói xây thô & nhân công hoàn thiện 3.650.000 ₫/m².',
        calculationSummary: 'Móng đơn 30 m² (30%) + 1 tầng 100 m² + Mái Thái 70 m² (70%) = 200 m² quy đổi × 3,65 triệu.',
        resultHighlight: 'Chi phí phần thô & nhân công: 730.000.000 ₫ (chưa gồm vật tư hoàn thiện tự mua).',
      },
      {
        title: 'Ví dụ 3: Nhà ống 3 tầng (60 m²/sàn), móng cọc, mái bằng — gói cao cấp',
        scenario: 'Xây tại khu vực đô thị lớn với đơn giá hoàn thiện khá – cao cấp 7.800.000 ₫/m².',
        calculationSummary: 'Móng cọc 24 m² (40%) + 3 tầng 180 m² + Mái bằng 30 m² (50%) = 234 m² quy đổi × 7,8 triệu.',
        resultHighlight: 'Tổng ngân sách dự kiến: 1.825.200.000 ₫ (~1,83 tỷ đồng).',
      },
    ],
    faqs: [
      {
        question: 'Xây nhà trọn gói (chìa khóa trao tay) đã bao gồm những hạng mục gì?',
        answer:
          'Gói trọn gói bao gồm toàn bộ vật tư phần thô (thép, xi măng, cát, đá, gạch, ống nước/điện âm), nhân công thi công từ móng tới mái và vật tư hoàn thiện cơ bản (gạch ốp lát, sơn nước, thiết bị vệ sinh, cửa, trần thạch cao, đèn cơ bản). Nội thất rời thường tính riêng.',
      },
      {
        question: 'Chi phí móng cọc 40% đã bao gồm tiền mua và ép cọc bê tông chưa?',
        answer:
          'Trong báo giá nhà thầu phổ biến, hệ số 40% của móng cọc tính cho đài móng, giằng móng và công tác đào đắp. Phần mua cọc và nhân công ép cọc thường được tách thành hạng mục riêng tùy theo địa chất đất yếu hay cứng.',
      },
      {
        question: 'Tôi nên chọn xây thô tự mua vật tư hoàn thiện hay xây trọn gói?',
        answer:
          'Nếu bạn có thời gian giám sát và am hiểu vật liệu, chọn xây thô & nhân công hoàn thiện giúp chủ động mẫu mã. Nếu bận rộn và muốn khóa ngân sách ít phát sinh, xây trọn gói có bảng chủng loại vật tư chi tiết sẽ tiết kiệm công sức hơn.',
      },
    ],
    relatedSlugs: [
      '/tinh-thue-chuyen-nhuong-nha-dat/',
      '/tinh-lai-suat-vay-ngan-hang/',
      '/tinh-cong-suat-dieu-hoa/',
      '/doc-so-thanh-chu/',
    ],
  },
  {
    slug: '/tao-mat-khau-ngau-nhien/',
    siloId: 'van-phong-tien-ich-so',
    title: 'Công Cụ Tạo Mật Khẩu Mạnh Ngẫu Nhiên Bảo Mật Cao',
    shortTitle: 'Tạo Mật Khẩu Mạnh Ngẫu Nhiên',
    cardSummary:
      'Sinh mật khẩu bảo mật cao bằng Web Crypto CSPRNG (window.crypto.getRandomValues) ngay trên trình duyệt, tùy chỉnh 8–64 ký tự, đo độ mạnh Entropy (bit).',
    seoTitle: 'Tạo Mật Khẩu Mạnh Ngẫu Nhiên Online – Chuẩn Bảo Mật Crypto CSPRNG',
    seoDescription:
      'Công cụ tạo mật khẩu mạnh ngẫu nhiên từ 8 đến 64 ký tự dùng thuật toán mã hóa Web Crypto trên trình duyệt, đo độ mạnh Entropy và sao chép 1 chạm.',
    regulationNote: 'Sử dụng window.crypto.getRandomValues (CSPRNG) · 100% cục bộ không lưu trữ',
    keywords: [
      'tao mat khau manh',
      'mat khau ngau nhien',
      'random password generator',
      'strong password',
      'bao mat',
      'entropy',
    ],
    formulaPoints: [
      {
        label: 'Thuật toán ngẫu nhiên mật mã CSPRNG',
        detail:
          'Dùng API bảo mật chuẩn trình duyệt window.crypto.getRandomValues kết hợp lấy mẫu loại trừ lệch modulo (rejection sampling) thay vì Math.random(), đảm bảo không thể dự đoán.',
      },
      {
        label: 'Đo độ mạnh bằng Entropy (Bit)',
        detail:
          'Công thức Entropy = Độ dài (L) × log₂(Kích thước tập ký tự N). Mật khẩu ≥ 65 bit đạt mức Mạnh cho tài khoản ngân hàng/email; ≥ 90 bit đạt mức Rất mạnh.',
      },
      {
        label: 'Tùy chọn loại bỏ ký tự dễ nhầm lẫn',
        detail:
          'Loại bỏ các ký tự trông giống nhau như 0 / O, 1 / l / I giúp bạn dễ đọc và gõ lại chính xác khi cần nhập thủ công trên TV hoặc điện thoại.',
      },
      {
        label: 'Không bao giờ gửi mật khẩu qua Internet',
        detail:
          'Mọi mật khẩu được sinh hoàn toàn trong bộ nhớ tạm (RAM) trên máy bạn và biến mất ngay khi bạn đóng tab.',
      },
    ],
    legalNotes: [
      'Khuyến nghị dùng độ dài tối thiểu 14–16 ký tự gồm cả chữ hoa, chữ thường, số và ký tự đặc biệt cho email chính, tài khoản ngân hàng và quản trị hệ thống.',
      'Không tái sử dụng cùng một mật khẩu trên nhiều trang web; hãy lưu trong trình quản lý mật khẩu uy tín (Bitwarden, 1Password, iCloud Keychain...).',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Mật khẩu cho tài khoản ngân hàng / Email cá nhân (16 ký tự)',
        scenario: 'Bật đủ 4 nhóm (Chữ hoa, Chữ thường, Số, Ký tự đặc biệt) và loại bỏ ký tự dễ nhầm.',
        calculationSummary: 'Tập ký tự N = 79 · Độ dài L = 16 → Entropy = 16 × log₂(79) ≈ 100,9 bit.',
        resultHighlight: 'Xếp hạng Rất mạnh — hầu như bất khả thi để dò vét cạn.',
      },
      {
        title: 'Ví dụ 2: Mật khẩu Wi-Fi gia đình dễ đọc cho khách (12 ký tự, không ký tự đặc biệt)',
        scenario: 'Bật Chữ hoa + Chữ thường + Số, tắt Ký tự đặc biệt, bật Loại bỏ ký tự dễ nhầm (0, O, l, 1).',
        calculationSummary: 'Tập ký tự N = 56 · Độ dài L = 12 → Entropy ≈ 69,7 bit.',
        resultHighlight: 'Xếp hạng Mạnh, đồng thời cực kỳ dễ đọc và không gõ nhầm số 0 với chữ O.',
      },
      {
        title: 'Ví dụ 3: API Secret / Token quản trị máy chủ (32 ký tự)',
        scenario: 'Kéo thanh độ dài lên 32 ký tự và bật đầy đủ tất cả tập ký tự.',
        calculationSummary: 'Tập ký tự N = 85 · Độ dài L = 32 → Entropy ≈ 205,1 bit.',
        resultHighlight: 'Đạt chuẩn khóa bảo mật cấp doanh nghiệp.',
      },
    ],
    faqs: [
      {
        question: 'Mật khẩu tạo trên trang này có bị lưu lại trên máy chủ không?',
        answer:
          'Tuyệt đối không. Công cụ chạy 100% bằng JavaScript phía trình duyệt (client-side) với Web Crypto API, không có bất kỳ kết nối mạng nào gửi mật khẩu ra ngoài.',
      },
      {
        question: 'Tại sao độ dài mật khẩu quan trọng hơn việc cố chèn ký tự lạ?',
        answer:
          'Mỗi ký tự tăng thêm nhân số tổ hợp khả dĩ lên hàng chục lần (tăng theo hàm mũ). Một mật khẩu 16 ký tự ngẫu nhiên an toàn hơn gấp hàng triệu lần so với mật khẩu 8 ký tự có ký tự đặc biệt.',
      },
      {
        question: 'Chỉ số Entropy (bit) bao nhiêu là an toàn?',
        answer:
          'Từ 65 bit trở lên được xem là Mạnh cho tài khoản thông thường và ngân hàng; từ 90 bit trở lên là Rất mạnh, an toàn lâu dài trước các dàn máy tính bẻ khóa hiện đại.',
      },
    ],
    relatedSlugs: [
      '/tao-ma-qr-ngan-hang/',
      '/chuyen-chu-thuong-sang-chu-hoa/',
      '/dem-so-tu-online/',
      '/tinh-so-ngay-giua-hai-ngay/',
    ],
  },
];
