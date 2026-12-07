import type { CalculatorMeta } from './silos';

export const CALCULATORS_PART_1: CalculatorMeta[] = [
  {
    slug: '/tinh-luong-gross-sang-net/',
    siloId: 'luong-thue-bhxh',
    title: 'Công Cụ Tính Lương Gross Sang Net & Net Sang Gross 2026',
    shortTitle: 'Tính Lương Gross – Net 2026',
    cardSummary:
      'Chuyển đổi 2 chiều Gross ↔ Net chính xác đến 1 VNĐ theo mức giảm trừ 15,5 triệu/tháng và biểu thuế 5 bậc 2026.',
    seoTitle: 'Tính Lương Gross Sang Net & Net Sang Gross 2026 Chuẩn Nhất – Tính Nhanh VN',
    seoDescription:
      'Công cụ tính lương Gross sang Net và Net sang Gross năm 2026 theo mức giảm trừ gia cảnh 15,5 triệu/tháng, người phụ thuộc 6,2 triệu và biểu thuế TNCN 5 bậc mới nhất.',
    regulationNote: 'Áp dụng giảm trừ 15,5 triệu / 6,2 triệu · Biểu thuế 5 bậc 2026 · BHXH 10,5%',
    keywords: [
      'tính lương gross sang net 2026',
      'net sang gross',
      'lương thực lĩnh',
      'giảm trừ 15,5 triệu',
      'bhxh 10.5%',
      'chi phí doanh nghiệp',
    ],
    formulaPoints: [
      {
        label: 'Bảo hiểm bắt buộc người lao động (10,5%)',
        detail:
          'BHXH 8% + BHYT 1,5% (trần đóng = 20 × lương cơ sở 2.530.000 ₫ = 50.600.000 ₫, áp dụng từ 01/07/2026 theo Nghị định 161/2026/NĐ-CP) và BHTN 1% (trần đóng = 20 × lương tối thiểu vùng từ Vùng I đến Vùng IV).',
      },
      {
        label: 'Giảm trừ gia cảnh năm 2026',
        detail:
          'Giảm trừ bản thân người nộp thuế: 15.500.000 VNĐ/tháng. Giảm trừ mỗi người phụ thuộc hợp lệ: 6.200.000 VNĐ/người/tháng.',
      },
      {
        label: 'Thu nhập tính thuế & Biểu thuế 5 bậc 2026',
        detail:
          'Thu nhập tính thuế = Lương Gross − Bảo hiểm bắt buộc − Giảm trừ gia cảnh. Áp dụng 5 bậc lũy tiến: 5% (đến 10tr), 10% (10–30tr), 20% (30–60tr), 30% (60–100tr), 35% (trên 100tr).',
      },
      {
        label: 'Chi phí người sử dụng lao động (21,5%)',
        detail:
          'Ngoài lương Gross, doanh nghiệp đóng thêm 17,5% BHXH + 3% BHYT + 1% BHTN (tổng 21,5% trên quỹ lương đóng bảo hiểm).',
      },
    ],
    legalNotes: [
      'Khi thương lượng lương Net, công cụ sử dụng phương pháp quy đổi ngược chính xác đến 1 VNĐ giúp bạn kiểm tra mức Gross tương ứng ghi trên hợp đồng lao động.',
      'Trường hợp doanh nghiệp đóng bảo hiểm trên mức lương cơ bản khác với lương thực nhận, hãy chọn chế độ "Đóng bảo hiểm trên mức khác" để tính sát bảng lương thực tế.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Nhân sự văn phòng lương Gross 25.000.000 ₫, không có người phụ thuộc (Vùng I)',
        scenario:
          'Anh Minh làm việc tại TP.HCM (Vùng I), ký hợp đồng lương Gross 25.000.000 ₫/tháng, đóng bảo hiểm trên toàn bộ lương chính thức, 0 người phụ thuộc.',
        calculationSummary:
          'Bảo hiểm 10,5% = 2.625.000 ₫ → Thu nhập trước thuế = 22.375.000 ₫ → Trừ giảm trừ bản thân 15.500.000 ₫ còn thu nhập tính thuế 6.875.000 ₫ (bậc 1: 5%) → Thuế TNCN = 343.750 ₫.',
        resultHighlight: 'Lương Net thực lĩnh: 22.031.250 ₫/tháng (tổng chi phí công ty: 30.375.000 ₫).',
        relatedLink: {
          label: 'Xem chi tiết từng bậc thuế tại Công cụ Tính Thuế TNCN 2026',
          slug: '/tinh-thue-thu-nhap-ca-nhan/',
        },
      },
      {
        title: 'Ví dụ 2: Trưởng nhóm lương Gross 55.000.000 ₫, có 1 người phụ thuộc (Vùng I)',
        scenario:
          'Chị Lan làm việc tại Hà Nội (Vùng I), mức Gross 55.000.000 ₫/tháng, có 1 con nhỏ giảm trừ phụ thuộc.',
        calculationSummary:
          'BHXH + BHYT tính trên trần 50.600.000 ₫ = 4.807.000 ₫; BHTN 1% trên 55.000.000 ₫ = 550.000 ₫ → Tổng BH = 5.357.000 ₫. Thu nhập trước thuế = 49.643.000 ₫. Trừ giảm trừ 21.700.000 ₫ → Thu nhập tính thuế = 27.943.000 ₫ → Thuế TNCN = 500.000 + 1.794.300 = 2.294.300 ₫.',
        resultHighlight: 'Lương Net thực lĩnh: 47.348.700 ₫/tháng.',
        relatedLink: {
          label: 'Hoạch định tiết kiệm từ lương Net với Công cụ Lãi Suất Kép',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
      {
        title: 'Ví dụ 3: Quy đổi ngược Net 30.000.000 ₫ sang Gross (1 người phụ thuộc, Vùng II)',
        scenario:
          'Ứng viên tại Đà Nẵng (Vùng II) mong muốn mức thực lĩnh Net 30.000.000 ₫/tháng và có 1 người phụ thuộc.',
        calculationSummary:
          'Áp dụng quy đổi ngược Net → Gross có tính đến 10,5% bảo hiểm và biểu thuế 5 bậc 2026 (bậc 1: 5% cho phần vượt 21,7 triệu).',
        resultHighlight: 'Mức lương Gross cần đàm phán khoảng 34.041.000 ₫/tháng.',
        relatedLink: {
          label: 'Dự tính quyền lợi nghỉ việc với Công cụ Tính BHXH 1 Lần 2026',
          slug: '/tinh-bao-hiem-xa-hoi-1-lan/',
        },
      },
    ],
    faqs: [
      {
        question: 'Lương Gross và lương Net khác nhau như thế nào?',
        answer:
          'Lương Gross là tổng thu nhập ghi trên hợp đồng trước khi trừ bảo hiểm bắt buộc (10,5%) và thuế thu nhập cá nhân. Lương Net là số tiền thực tế chảy về tài khoản của bạn sau khi đã khấu trừ đầy đủ các khoản trên.',
      },
      {
        question: 'Mức giảm trừ gia cảnh năm 2026 là bao nhiêu?',
        answer:
          'Năm 2026 áp dụng mức giảm trừ bản thân là 15.500.000 VNĐ/tháng và mức giảm trừ mỗi người phụ thuộc là 6.200.000 VNĐ/người/tháng.',
      },
      {
        question: 'Tại sao lương trên 50,6 triệu thì tiền BHXH, BHYT không tăng thêm?',
        answer:
          'Theo quy định, mức lương làm căn cứ đóng BHXH và BHYT tối đa bằng 20 lần mức lương cơ sở. Từ 01/07/2026, lương cơ sở là 2.530.000 ₫ (Nghị định 161/2026/NĐ-CP), nên mức trần là 20 × 2.530.000 = 50.600.000 ₫ (trước đó là 46.800.000 ₫). Riêng BHTN áp dụng mức trần bằng 20 lần lương tối thiểu vùng.',
      },
      {
        question: 'Nên thỏa thuận lương Gross hay lương Net khi đi phỏng vấn?',
        answer:
          'Thỏa thuận lương Gross giúp minh bạch mức đóng bảo hiểm xã hội, quyền lợi thai sản, ốm đau và hoàn thuế cuối năm. Nếu thương lượng Net, bạn nên dùng chế độ Net → Gross để biết rõ mức Gross ghi trong hợp đồng.',
      },
    ],
    relatedSlugs: [
      '/tinh-thue-thu-nhap-ca-nhan/',
      '/tinh-bao-hiem-xa-hoi-1-lan/',
      '/tinh-lai-suat-kep-online/',
      '/tinh-lai-suat-vay-ngan-hang/',
    ],
  },
  {
    slug: '/tinh-thue-thu-nhap-ca-nhan/',
    siloId: 'luong-thue-bhxh',
    title: 'Công Cụ Tính Thuế Thu Nhập Cá Nhân (TNCN) 2026',
    shortTitle: 'Tính Thuế TNCN 2026',
    cardSummary:
      'Phân tích chi tiết thuế TNCN phải nộp theo từng bậc lũy tiến 5%–35%, mức giảm trừ gia cảnh 2026 và thuế suất hiệu dụng.',
    seoTitle: 'Tính Thuế Thu Nhập Cá Nhân (TNCN) 2026 Theo Biểu 5 Bậc – Tính Nhanh VN',
    seoDescription:
      'Tính nhanh thuế thu nhập cá nhân (TNCN) năm 2026 theo biểu lũy tiến 5 bậc mới (5%, 10%, 20%, 30%, 35%), giảm trừ bản thân 15,5 triệu và người phụ thuộc 6,2 triệu.',
    regulationNote: 'Biểu thuế lũy tiến 5 bậc 2026 · Giảm trừ bản thân 15,5 triệu · Phụ thuộc 6,2 triệu',
    keywords: [
      'tính thuế thu nhập cá nhân 2026',
      'biểu thuế 5 bậc',
      'thuế tncn',
      'thu nhập tính thuế',
      'giảm trừ gia cảnh 2026',
    ],
    formulaPoints: [
      {
        label: 'Công thức Thu nhập tính thuế (TNTT)',
        detail:
          'TNTT = Tổng thu nhập chịu thuế − Bảo hiểm bắt buộc − Giảm trừ bản thân (15.500.000 ₫) − Giảm trừ người phụ thuộc (6.200.000 ₫ × số người) − Các khoản giảm trừ hợp lệ khác (từ thiện, nhân đạo).',
      },
      {
        label: 'Biểu thuế lũy tiến từng phần 5 bậc 2026',
        detail:
          'Bậc 1 (0–10 triệu): 5% · Bậc 2 (10–30 triệu): 10% · Bậc 3 (30–60 triệu): 20% · Bậc 4 (60–100 triệu): 30% · Bậc 5 (Trên 100 triệu): 35%.',
      },
      {
        label: 'Thuế suất hiệu dụng (Effective Tax Rate)',
        detail:
          'Là tỷ lệ giữa tổng thuế TNCN thực nộp chia cho tổng thu nhập Gross (hoặc chia cho TNTT), phản ánh đúng gánh nặng thuế thực tế thay vì chỉ nhìn bậc biên cao nhất.',
      },
    ],
    legalNotes: [
      'Người có thu nhập từ tiền lương, tiền công ký hợp đồng từ 3 tháng trở lên được áp dụng biểu thuế lũy tiến từng phần 5 bậc.',
      'Các khoản phụ cấp ăn trưa theo định mức, phụ cấp điện thoại, công tác phí theo quy chế công ty được miễn thuế thu nhập cá nhân theo quy định hiện hành.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Thu nhập 20.000.000 ₫/tháng, 0 người phụ thuộc',
        scenario:
          'Nhân viên có tổng thu nhập chịu thuế 20.000.000 ₫/tháng, đóng bảo hiểm 10,5% (2.100.000 ₫), chưa có người phụ thuộc.',
        calculationSummary:
          'Thu nhập trước thuế = 17.900.000 ₫. Trừ giảm trừ bản thân 15.500.000 ₫ → Thu nhập tính thuế = 2.400.000 ₫ (nằm trọn trong bậc 1 thuế suất 5%).',
        resultHighlight: 'Thuế TNCN phải nộp: 120.000 ₫/tháng (chỉ chiếm 0,6% tổng thu nhập).',
        relatedLink: {
          label: 'Chuyển đổi đầy đủ sang lương thực lĩnh tại Lương Gross – Net 2026',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Ví dụ 2: Thu nhập 45.000.000 ₫/tháng, 1 người phụ thuộc',
        scenario:
          'Quản lý dự án có thu nhập 45.000.000 ₫/tháng (Vùng I), đóng bảo hiểm trên lương chính thức (4.725.000 ₫), có 1 người phụ thuộc.',
        calculationSummary:
          'Thu nhập trước thuế = 40.275.000 ₫. Tổng giảm trừ = 15.500.000 + 6.200.000 = 21.700.000 ₫ → TNTT = 18.575.000 ₫. Bậc 1 (10tr × 5%) = 500.000 ₫; Bậc 2 (8,575tr × 10%) = 857.500 ₫.',
        resultHighlight: 'Tổng thuế TNCN phải nộp: 1.357.500 ₫/tháng.',
        relatedLink: {
          label: 'Ước tính tiền vay mua nhà phù hợp với thu nhập sau thuế',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Ví dụ 3: Thu nhập cao 90.000.000 ₫/tháng, 2 người phụ thuộc',
        scenario:
          'Giám đốc sản phẩm tại TP.HCM thu nhập 90.000.000 ₫/tháng, có 2 người phụ thuộc (giảm trừ tổng 27.900.000 ₫).',
        calculationSummary:
          'BHXH + BHYT kịch trần 50,6tr = 4.807.000 ₫; BHTN 1% = 900.000 ₫ → Tổng BH = 5.707.000 ₫. TNTT = 90.000.000 − 5.707.000 − 27.900.000 = 56.393.000 ₫. Bậc 1: 500.000 ₫; Bậc 2: 2.000.000 ₫; Bậc 3 (26,393tr × 20%): 5.278.600 ₫.',
        resultHighlight: 'Tổng thuế TNCN: 7.778.600 ₫/tháng (thuế suất hiệu dụng 8,64% trên Gross).',
        relatedLink: {
          label: 'So sánh với mức thuế 1,5% trên doanh thu sàn Shopee',
          slug: '/tinh-phi-ban-hang-shopee/',
        },
      },
    ],
    faqs: [
      {
        question: 'Thu nhập bao nhiêu thì bắt đầu phải đóng thuế TNCN năm 2026?',
        answer:
          'Nếu không có người phụ thuộc và đóng bảo hiểm 10,5% trên lương chính thức, bạn chỉ bắt đầu phát sinh thuế TNCN khi lương Gross vượt ngưỡng khoảng 17.318.000 ₫/tháng (sau trừ BHXH 10,5% còn trên 15.500.000 ₫). Nếu có 1 người phụ thuộc, ngưỡng này tăng lên khoảng 24.246.000 ₫/tháng.',
      },
      {
        question: 'Biểu thuế TNCN 5 bậc 2026 có lợi hơn biểu 7 bậc cũ không?',
        answer:
          'Biểu thuế 5 bậc nới rộng đáng kể khoảng cách giữa các bậc (bậc 1 lên 10 triệu, bậc 2 lên 30 triệu, bậc 3 lên 60 triệu), kết hợp nâng giảm trừ gia cảnh lên 15,5 triệu/6,2 triệu giúp phần lớn người lao động làm công ăn lương giảm đáng kể số thuế phải nộp hàng tháng.',
      },
      {
        question: 'Những ai được đăng ký làm người phụ thuộc để giảm trừ 6,2 triệu/tháng?',
        answer:
          'Bao gồm con dưới 18 tuổi, con đang học đại học/cao đẳng có thu nhập bình quân tháng dưới mức quy định, vợ/chồng hoặc cha/mẹ ngoài độ tuổi lao động hoặc mất khả năng lao động có đầy đủ hồ sơ chứng minh đăng ký mã số thuế người phụ thuộc.',
      },
      {
        question: 'Cuối năm tôi có phải tự quyết toán thuế TNCN không?',
        answer:
          'Nếu chỉ có thu nhập tại 1 nơi duy nhất cả năm, bạn có thể ủy quyền cho công ty quyết toán. Nếu có thu nhập từ 2 nơi trở lên hoặc nộp thừa thuế muốn hoàn thuế, bạn tự thực hiện quyết toán qua ứng dụng eTax Mobile hoặc Cổng Dịch vụ công Thuế.',
      },
    ],
    relatedSlugs: [
      '/tinh-luong-gross-sang-net/',
      '/tinh-bao-hiem-xa-hoi-1-lan/',
      '/tinh-phi-ban-hang-shopee/',
      '/tinh-lai-suat-kep-online/',
    ],
  },
  {
    slug: '/tinh-bao-hiem-xa-hoi-1-lan/',
    siloId: 'luong-thue-bhxh',
    title: 'Công Cụ Tính Bảo Hiểm Xã Hội (BHXH) 1 Lần 2026',
    shortTitle: 'Tính BHXH 1 Lần 2026',
    cardSummary:
      'Tính chính xác tiền rút BHXH 1 lần theo nhiều giai đoạn đóng, tự động làm tròn tháng lẻ và hướng dẫn điều kiện Luật BHXH 2024.',
    seoTitle: 'Tính Bảo Hiểm Xã Hội (BHXH) 1 Lần 2026 Theo Luật BHXH 2024 – Tính Nhanh VN',
    seoDescription:
      'Công cụ tính tiền rút bảo hiểm xã hội (BHXH) 1 lần năm 2026 hỗ trợ nhập nhiều giai đoạn lương, làm tròn tháng lẻ chuẩn xác và cập nhật quy định Luật BHXH 2024.',
    regulationNote: 'Luật BHXH 2024 (số 41/2024/QH15) · Làm tròn tháng lẻ 1–6 tháng = 0,5 năm, 7–11 tháng = 1 năm',
    keywords: [
      'tính bhxh 1 lần 2026',
      'bảo hiểm xã hội 1 lần',
      'luật bhxh 2024',
      'mbqtl',
      'rút bảo hiểm xã hội',
    ],
    formulaPoints: [
      {
        label: 'Mức bình quân tiền lương tháng đóng BHXH (Mbqtl)',
        detail:
          'Mbqtl = Tổng (Số tháng từng giai đoạn × Mức lương đóng BHXH × Hệ số trượt giá) / Tổng số tháng đóng BHXH.',
      },
      {
        label: 'Mức hưởng BHXH 1 lần theo số năm đóng',
        detail:
          'Mức hưởng = (1,5 × Mbqtl × Số năm đóng trước 2014) + (2 × Mbqtl × Số năm đóng từ 2014 trở đi). Trường hợp đóng dưới 1 năm: bằng 22% tổng mức lương đã đóng, tối đa 2 tháng Mbqtl.',
      },
      {
        label: 'Quy tắc làm tròn tháng lẻ theo luật định',
        detail:
          'Từ 1 đến 6 tháng lẻ được tính là 0,5 năm; từ 7 đến 11 tháng lẻ được tính tròn thành 1 năm. Nếu có cả thời gian trước và sau 2014, tháng lẻ trước 2014 được chuyển sang giai đoạn từ 2014 trở đi.',
      },
    ],
    legalNotes: [
      'Theo Luật BHXH 2024 (hiệu lực từ 01/07/2025): Người lao động bắt đầu tham gia BHXH trước ngày 01/07/2025 vẫn được rút BHXH 1 lần sau 12 tháng nghỉ việc nếu chưa đủ 20 năm đóng BHXH và có yêu cầu.',
      'Người lao động bắt đầu tham gia BHXH lần đầu từ ngày 01/07/2025 trở đi chỉ được hưởng BHXH 1 lần trong các trường hợp đặc biệt (đủ tuổi nghỉ hưu nhưng chưa đủ 15 năm đóng, ra nước ngoài định cư, mắc bệnh hiểm nghèo, suy giảm khả năng lao động ≥ 81%...).',
      'Lưu ý quan trọng: Kết quả trên đây mang tính ước tính tham khảo theo hệ số bạn nhập; số tiền quyết toán chính thức do Cơ quan Bảo hiểm Xã hội xác định dựa trên bảng hệ số điều chỉnh tiền lương (trượt giá) ban hành hàng năm.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Đóng BHXH 3 năm 4 tháng từ 2022 đến 2025',
        scenario:
          'Anh Huy đóng 24 tháng (01/2022–12/2023) ở mức lương 7.000.000 ₫ và 16 tháng (01/2024–04/2025) ở mức 9.000.000 ₫ (hệ số điều chỉnh giả định 1,0).',
        calculationSummary:
          'Tổng thời gian = 40 tháng = 3 năm 4 tháng → 4 tháng lẻ làm tròn thành 0,5 năm → Tổng 3,5 năm. Mbqtl = (24×7tr + 16×9tr) / 40 = 7.800.000 ₫.',
        resultHighlight: 'Tiền BHXH 1 lần ước tính: 2 × 7.800.000 × 3,5 = 54.600.000 ₫.',
        relatedLink: {
          label: 'Kiểm tra mức đóng BHXH hàng tháng từ bảng lương Gross – Net',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Ví dụ 2: Đóng BHXH 4 năm 8 tháng (làm tròn 7–11 tháng lên 1 năm)',
        scenario:
          'Chị Thảo đóng liên tục 56 tháng (01/2021–08/2025) với mức bình quân lương đóng BHXH đã điều chỉnh là 10.500.000 ₫.',
        calculationSummary:
          '56 tháng = 4 năm 8 tháng. Vì có 8 tháng lẻ (thuộc nhóm 7–11 tháng) nên được tính tròn thành 5 năm.',
        resultHighlight: 'Tiền BHXH 1 lần ước tính: 2 × 10.500.000 × 5 = 105.000.000 ₫.',
        relatedLink: {
          label: 'Đầu tư khoản tiền nhận được với Công cụ Lãi Suất Kép',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
      {
        title: 'Ví dụ 3: Có thời gian đóng trước 2014 và sau 2014',
        scenario:
          'Người lao động đóng 2 năm 3 tháng trước 2014 và 5 năm 5 tháng từ 2014 trở đi, Mbqtl đạt 8.000.000 ₫.',
        calculationSummary:
          '3 tháng lẻ trước 2014 chuyển sang sau 2014 → Trước 2014 còn tròn 2 năm (hệ số 1,5); sau 2014 thành 5 năm 8 tháng → làm tròn 6 năm (hệ số 2,0).',
        resultHighlight: 'Mức hưởng = (1,5 × 8tr × 2) + (2 × 8tr × 6) = 120.000.000 ₫.',
        relatedLink: {
          label: 'Tra cứu Thuế TNCN 2026 khi đi làm trở lại',
          slug: '/tinh-thue-thu-nhap-ca-nhan/',
        },
      },
    ],
    faqs: [
      {
        question: 'Tiền nhận BHXH 1 lần có phải đóng thuế thu nhập cá nhân không?',
        answer:
          'Không. Khoản trợ cấp bảo hiểm xã hội một lần thuộc diện thu nhập được miễn thuế thu nhập cá nhân theo quy định pháp luật hiện hành.',
      },
      {
        question: 'Hệ số trượt giá BHXH ảnh hưởng thế nào đến số tiền thực nhận?',
        answer:
          'Mỗi năm Bộ Lao động – Thương binh và Xã hội ban hành bảng hệ số điều chỉnh tiền lương đóng BHXH của các năm trước đó (thường lớn hơn 1,0 cho các năm càng cũ) để bù trượt giá, nên số tiền thực nhận từ cơ quan BHXH thường cao hơn khi tính với hệ số 1,0.',
      },
      {
        question: 'Nếu có 6 tháng lẻ so với 7 tháng lẻ thì chênh lệch bao nhiêu?',
        answer:
          'Đóng lẻ 6 tháng được tính 0,5 năm (tương đương 1 tháng Mbqtl), còn đóng lẻ 7 tháng được làm tròn thành 1 năm (tương đương 2 tháng Mbqtl) — tức chỉ thêm 1 tháng đóng nhưng quyền lợi tăng thêm trọn 1 tháng lương bình quân.',
      },
      {
        question: 'Hồ sơ rút BHXH 1 lần có thể nộp online được không?',
        answer:
          'Bạn có thể tra cứu quá trình đóng trên ứng dụng VssID và nộp hồ sơ trực tuyến qua Cổng Dịch vụ công Quốc gia hoặc nộp trực tiếp tại cơ quan BHXH quận/huyện nơi cư trú.',
      },
    ],
    relatedSlugs: [
      '/tinh-luong-gross-sang-net/',
      '/tinh-thue-thu-nhap-ca-nhan/',
      '/tinh-lai-suat-kep-online/',
      '/tinh-lai-suat-vay-ngan-hang/',
    ],
  },
  {
    slug: '/tinh-phi-ban-hang-shopee/',
    siloId: 'san-tmdt',
    title: 'Công Cụ Tính Phí Bán Hàng Shopee & Lợi Nhuận Thực Nhận 2026',
    shortTitle: 'Tính Phí Shopee 2026',
    cardSummary:
      'Tính đủ phí cố định ngành hàng, phí thanh toán 6%, hạ tầng 3.000₫, Voucher Xtra, PiShip, thuế 1,5%, Break-even ROAS và giá bán đề xuất.',
    seoTitle: 'Tính Phí Bán Hàng Shopee 2026 & Giá Bán Đề Xuất – Tính Nhanh VN',
    seoDescription:
      'Công cụ tính phí sàn Shopee 2026 mới nhất: phí cố định ngành hàng, phí thanh toán 6%, hạ tầng 3.000₫, Voucher Xtra 5,5%, PiShip 2.700₫, thuế 1,5% và Break-even ROAS.',
    regulationNote: 'Phí thanh toán 6% · Hạ tầng 3.000₫/đơn · Khấu trừ thuế 1,5% · Chế độ tính giá bán đề xuất',
    keywords: [
      'tính phí bán hàng shopee 2026',
      'phí sàn shopee',
      'voucher xtra 5.5%',
      'piship 2700',
      'break even roas shopee',
      'giá bán đề xuất shopee',
    ],
    formulaPoints: [
      {
        label: 'Doanh thu tính phí = Giá bán − Voucher của Shop',
        detail:
          'Phí cố định ngành hàng (2%–17% tùy Shop thường / Shopee Mall) và phí thanh toán 6% được tính trực tiếp trên giá trị đơn hàng sau mã giảm giá của Shop.',
      },
      {
        label: 'Phí cố định theo đơn & Gói dịch vụ tùy chọn',
        detail:
          'Phí hạ tầng: 3.000 ₫/đơn · PiShip (tùy chọn): 2.700 ₫/đơn · Voucher Xtra (tùy chọn): 5,5% tối đa 50.000 ₫/sản phẩm · Freeship Xtra Plus (tùy chọn): 7,85%.',
      },
      {
        label: 'Thuế sàn khấu trừ hộ (1,5%) & Break-even ROAS',
        detail:
          'Hộ/cá nhân kinh doanh trên sàn áp dụng khấu trừ 1% thuế GTGT + 0,5% thuế TNCN = 1,5% trên doanh thu. Break-even ROAS = Doanh thu ròng / Lợi nhuận trước quảng cáo.',
      },
    ],
    legalNotes: [
      'Chế độ "Tính giá bán đề xuất" giúp nhà bán hàng nhập giá vốn, chi phí đóng gói và biên lợi nhuận ròng mục tiêu (%) để tự động tìm giá niêm yết tối ưu không bị lỗ phí sàn.',
      'Nếu ROAS thực tế của chiến dịch Shopee Ads thấp hơn Break-even ROAS, đơn hàng phát sinh từ quảng cáo đang bị lỗ ròng.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Shop thường bán áo thời trang 250.000 ₫, giá nhập 110.000 ₫',
        scenario:
          'Shop thường ngành Thời trang (phí cố định 13,5%), bật Voucher Xtra (5,5%), PiShip (2.700 ₫), khấu trừ thuế 1,5%, đóng gói 5.000 ₫, không chạy Ads.',
        calculationSummary:
          'Phí cố định 33.750 ₫ + Phí thanh toán 6% (15.000 ₫) + Hạ tầng 3.000 ₫ + Voucher Xtra 13.750 ₫ + PiShip 2.700 ₫ = Tổng phí sàn 68.200 ₫ (27,28%). Thuế 1,5% = 3.750 ₫.',
        resultHighlight: 'Tiền thực nhận về ví: 178.050 ₫ → Lợi nhuận ròng: 63.050 ₫ (biên 25,22%) · Break-even ROAS: 3,97.',
        relatedLink: {
          label: 'So sánh biên lợi nhuận cùng sản phẩm trên Công cụ Tính Phí TikTok Shop 2026',
          slug: '/tinh-phi-san-tiktok-shop/',
        },
      },
      {
        title: 'Ví dụ 2: Mỹ phẩm 400.000 ₫ (phí ngành 17%) có chạy Shopee Ads 10%',
        scenario:
          'Giá bán 400.000 ₫, Voucher Shop 20.000 ₫ (doanh thu 380.000 ₫), giá nhập 140.000 ₫, đóng gói 8.000 ₫, không bật Freeship Xtra Plus, Ads 10%.',
        calculationSummary:
          'Phí cố định 17% (64.600 ₫) + Thanh toán 6% (22.800 ₫) + Hạ tầng 3.000 ₫ = 90.400 ₫. Thuế 1,5% = 5.700 ₫. Ads 10% = 38.000 ₫.',
        resultHighlight: 'Tiền thực nhận: 283.900 ₫ → Lợi nhuận ròng sau Ads: 97.900 ₫ (biên 25,76%).',
        relatedLink: {
          label: 'Tính chi phí vốn vay nhập hàng tại Công cụ Tính Lãi Suất Vay Ngân Hàng',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Ví dụ 3: Dùng chế độ "Tính giá bán đề xuất" cho đồ gia dụng giá nhập 150.000 ₫',
        scenario:
          'Nhà bán hàng ngành Gia dụng (10%), bật Voucher Xtra + thuế 1,5% + Ads dự kiến 8%, đóng gói 10.000 ₫, muốn lãi ròng tối thiểu 20%.',
        calculationSummary:
          'Tổng tỷ lệ biến phí + lợi nhuận mục tiêu = 10% + 6% + 5,5% + 1,5% + 8% + 20% = 51%. Hệ thống giải ngược chính xác cả phí cố định 3.000 ₫/đơn.',
        resultHighlight: 'Giá bán đề xuất: khoảng 333.000 ₫/sản phẩm để đảm bảo biên lãi ròng ≥ 20%.',
        relatedLink: {
          label: 'Kiểm tra biểu thuế TNCN nếu chuyển đổi lên doanh nghiệp trả lương',
          slug: '/tinh-thue-thu-nhap-ca-nhan/',
        },
      },
    ],
    faqs: [
      {
        question: 'Tại sao Voucher Xtra bị giới hạn trần 50.000 ₫/sản phẩm?',
        answer:
          'Chính sách Voucher Xtra thu 5,5% giá trị sản phẩm nhưng khống chế mức tối đa 50.000 ₫ cho mỗi sản phẩm để các mặt hàng giá trị cao (trên ~910.000 ₫) không bị đội phí quá lớn.',
      },
      {
        question: 'Thuế 1,5% sàn Shopee khấu trừ hộ gồm những loại thuế nào?',
        answer:
          'Đối với hoạt động bán hàng hóa của hộ/cá nhân kinh doanh, mức 1,5% trên doanh thu bao gồm 1% thuế Giá trị gia tăng (GTGT) và 0,5% thuế Thu nhập cá nhân (TNCN).',
      },
      {
        question: 'Break-even ROAS là gì và đọc chỉ số này như thế nào?',
        answer:
          'Break-even ROAS (ROAS hòa vốn) là doanh thu tối thiểu cần tạo ra trên mỗi 1 đồng tiền quảng cáo để đơn hàng không bị lỗ. Ví dụ Break-even ROAS = 4,0 nghĩa là chạy Ads đạt ROAS trên 4,0 mới có lãi.',
      },
      {
        question: 'Shopee Mall khác gì so với Shop thường về biểu phí?',
        answer:
          'Shopee Mall thường có mức phí cố định ngành hàng cao hơn Shop thường từ 1,5% đến 2% tùy danh mục, đổi lại hưởng ưu thế hiển thị nhãn Mall và độ tin cậy cao hơn.',
      },
    ],
    relatedSlugs: [
      '/tinh-phi-san-tiktok-shop/',
      '/tinh-lai-suat-vay-ngan-hang/',
      '/tinh-thue-thu-nhap-ca-nhan/',
      '/tinh-lai-suat-kep-online/',
    ],
  },
  {
    slug: '/tinh-phi-san-tiktok-shop/',
    siloId: 'san-tmdt',
    title: 'Công Cụ Tính Phí Sàn TikTok Shop & Hoa Hồng Affiliate 2026',
    shortTitle: 'Tính Phí TikTok Shop 2026',
    cardSummary:
      'Tính phí hoa hồng sàn, phí giao dịch 6%, xử lý đơn 3.000₫, hoa hồng Creator Affiliate, khấu trừ thuế 1,5% và lợi nhuận sau tỷ lệ hoàn.',
    seoTitle: 'Tính Phí Sàn TikTok Shop 2026 & Hoa Hồng Affiliate – Tính Nhanh VN',
    seoDescription:
      'Tính chi tiết phí sàn TikTok Shop 2026: phí hoa hồng ngành hàng, phí giao dịch 6%, phí xử lý đơn 3.000₫, hoa hồng Creator Affiliate, thuế 1,5%, tỷ lệ hoàn và ROAS hòa vốn.',
    regulationNote: 'Phí giao dịch 6% · Xử lý đơn 3.000₫ · Hoa hồng Affiliate · Lợi nhuận sau hoàn đơn',
    keywords: [
      'tính phí sàn tiktok shop 2026',
      'hoa hồng affiliate tiktok',
      'phí giao dịch tiktok shop 6%',
      'tỷ lệ hoàn đơn tiktok',
      'roas tiktok shop',
    ],
    formulaPoints: [
      {
        label: 'Doanh thu Shop & Tiền khách thanh toán',
        detail:
          'Doanh thu Shop = Giá bán − Giảm giá của Shop. Tiền khách thanh toán = Doanh thu Shop − Voucher sàn TikTok trợ giá (Voucher sàn do TikTok tài trợ, không trừ vào doanh thu của Shop).',
      },
      {
        label: 'Cấu trúc phí sàn TikTok Shop 2026',
        detail:
          'Phí hoa hồng sàn (% theo ngành hàng & Shop thường/Mall) + Phí giao dịch 6% + Phí xử lý đơn hàng 3.000 ₫/đơn + Hoa hồng Creator Affiliate (%) + Khấu trừ thuế hộ/cá nhân 1,5%.',
      },
      {
        label: 'Lợi nhuận thực tế đã điều chỉnh tỷ lệ hoàn/hủy',
        detail:
          'Đơn bị hoàn khiến Shop mất chi phí đóng gói và quảng cáo đã chi. Lợi nhuận kỳ vọng/đơn = (1 − Tỷ lệ hoàn) × Lãi đơn thành công − Tỷ lệ hoàn × (Chi phí đóng gói + Ads).',
      },
    ],
    legalNotes: [
      'Khi booking KOC/Creator gắn giỏ hàng Affiliate mức hoa hồng 10%–15%, nhà bán hàng cần kiểm tra kỹ tổng tỷ lệ phí sàn + Affiliate để không bị âm biên lợi nhuận.',
      'Tỷ lệ hoàn/hủy trung bình trên TikTok Shop thường dao động 5%–15% tùy ngành hàng (thời trang, mỹ phẩm cao hơn điện tử/gia dụng); luôn dự phòng tỷ lệ này khi định giá.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Bán sản phẩm thời trang 299.000 ₫ qua Creator Affiliate 10%',
        scenario:
          'Shop thường ngành Thời trang (hoa hồng sàn 9%), giá bán 299.000 ₫, voucher TikTok trợ giá 30.000 ₫, giá nhập 115.000 ₫, đóng gói 6.000 ₫, tỷ lệ hoàn 8%, thuế 1,5%.',
        calculationSummary:
          'Hoa hồng sàn 9% (26.910 ₫) + Giao dịch 6% trên 269.000 ₫ (16.140 ₫) + Xử lý đơn 3.000 ₫ + Affiliate 10% (29.900 ₫) + Thuế 1,5% (4.485 ₫) = Tổng khấu trừ 80.435 ₫.',
        resultHighlight: 'Thực nhận/đơn thành công: 218.565 ₫ → Lãi đơn thành công 97.565 ₫ → Lãi kỳ vọng sau 8% hoàn: 89.280 ₫.',
        relatedLink: {
          label: 'Đối chiếu cấu trúc phí cùng sản phẩm trên Công cụ Tính Phí Shopee 2026',
          slug: '/tinh-phi-ban-hang-shopee/',
        },
      },
      {
        title: 'Ví dụ 2: TikTok Shop Mall ngành Mỹ phẩm 450.000 ₫ chạy Video Ads 15%',
        scenario:
          'TikTok Shop Mall (hoa hồng sàn 12,5%), giá bán 450.000 ₫, giảm giá Shop 20.000 ₫, giá nhập 150.000 ₫, Affiliate 8%, Ads 15%, tỷ lệ hoàn 6%.',
        calculationSummary:
          'Doanh thu Shop 430.000 ₫. Tổng phí sàn + Affiliate + Thuế = 123.300 ₫. Chi phí Ads = 64.500 ₫.',
        resultHighlight: 'Lợi nhuận sau Ads & hoàn đơn vẫn dương, Break-even ROAS trước hoàn ở mức ~2,85.',
        relatedLink: {
          label: 'Tính lãi vay vốn lưu động nhập hàng tại Công cụ Lãi Suất Vay Ngân Hàng',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Ví dụ 3: Sản phẩm giá rẻ 99.000 ₫ — tác động của phí xử lý 3.000 ₫ và tỷ lệ hoàn 15%',
        scenario:
          'Phụ kiện 99.000 ₫, giá nhập 42.000 ₫, đóng gói 5.000 ₫, hoa hồng sàn 9%, Affiliate 10%, tỷ lệ hoàn 15%.',
        calculationSummary:
          'Phí xử lý 3.000 ₫ chiếm tới 3,03% doanh thu, cộng tỷ lệ hoàn 15% bào mòn đáng kể biên lợi nhuận trên đơn giá trị thấp.',
        resultHighlight: 'Khuyến nghị bán theo combo 2–3 sản phẩm để giảm tỷ trọng phí xử lý đơn 3.000 ₫ và chi phí đóng gói.',
        relatedLink: {
          label: 'Lập kế hoạch tích lũy lợi nhuận kinh doanh với Công cụ Lãi Suất Kép',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
    ],
    faqs: [
      {
        question: 'Voucher của sàn TikTok trợ giá có làm giảm doanh thu Shop nhận được không?',
        answer:
          'Không. Voucher do sàn TikTok tài trợ được sàn hoàn trả lại vào doanh thu của Shop sau khi đơn hàng giao thành công; chỉ mã giảm giá do Shop tự tạo mới trừ trực tiếp vào doanh thu bán hàng.',
      },
      {
        question: 'Đơn hàng bị hoàn/hủy có bị mất hoa hồng Affiliate không?',
        answer:
          'Hoa hồng Creator Affiliate chỉ được quyết toán cho các đơn hàng giao thành công và không phát sinh hoàn trả. Tuy nhiên, Shop vẫn chịu tổn thất chi phí đóng gói, nhân sự và ngân sách quảng cáo đã chi cho đơn hoàn.',
      },
      {
        question: 'Vì sao cần xem cả Break-even ROAS sau điều chỉnh tỷ lệ hoàn?',
        answer:
          'Khi tỷ lệ hoàn đơn tăng cao (ví dụ 10%–15%), doanh thu thực thu giảm xuống trong khi tiền quảng cáo đã chi không được hoàn lại. ROAS hòa vốn sau tỷ lệ hoàn giúp bạn đặt ngưỡng tắt/bật chiến dịch Ads an toàn hơn.',
      },
      {
        question: 'Khi nào chủ Shop TikTok chịu khấu trừ thuế 1,5%?',
        answer:
          'Theo cơ chế khấu trừ thuế qua sàn thương mại điện tử đối với cá nhân, hộ kinh doanh bán hàng hóa, mức thuế 1,5% gồm 1% thuế GTGT và 0,5% thuế TNCN tính trên doanh thu hàng hóa.',
      },
    ],
    relatedSlugs: [
      '/tinh-phi-ban-hang-shopee/',
      '/tinh-lai-suat-vay-ngan-hang/',
      '/tinh-thue-thu-nhap-ca-nhan/',
      '/tinh-tien-dien-sinh-hoat/',
    ],
  },
];
