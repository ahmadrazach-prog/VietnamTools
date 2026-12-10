import type { CalculatorMeta } from './silos';

export const CALCULATORS_PART_3: CalculatorMeta[] = [
  {
    slug: '/tinh-gia-lan-banh-o-to/',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Công Cụ Tính Giá Lăn Bánh Ô Tô Mới Nhất 2026',
    shortTitle: 'Tính Giá Lăn Bánh Ô Tô 2026',
    cardSummary:
      'Tính chi tiết lệ phí trước bạ (12% Hà Nội / 10% TP.HCM & tỉnh), phí biển số, bảo trì đường bộ, đăng kiểm, BH TNDS và BH vật chất thân xe.',
    seoTitle: 'Tính Giá Lăn Bánh Ô Tô Mới Nhất 2026 (Xe Xăng, Bán Tải & Xe Điện) – Tính Nhanh VN',
    seoDescription:
      'Công cụ tính giá lăn bánh ô tô 2026 chính xác theo khu vực Hà Nội, TP.HCM và tỉnh lẻ: lệ phí trước bạ, phí biển số 20 triệu / 1 triệu, phí đường bộ, đăng kiểm và bảo hiểm.',
    regulationNote: 'Trước bạ 12% HN / 10% TP.HCM · Biển số 20 triệu / 1 triệu · Tùy chọn 0% xe điện',
    keywords: [
      'tinh gia lan banh o to',
      'le phi truoc ba o to 2026',
      'phi bien so ha noi tphcm',
      'gia lan banh xe dien',
      'gia lan banh xe ban tai',
      'car on the road price vietnam',
    ],
    formulaPoints: [
      {
        label: 'Lệ phí trước bạ (tính trên giá niêm yết của Bộ Tài chính)',
        detail:
          'Xe con dưới 9 chỗ: 12% tại Hà Nội và 10% tại TP.HCM cùng đa số tỉnh thành. Xe bán tải/Van áp dụng 60% mức thu xe con (7,2% tại Hà Nội, 6% tại TP.HCM/tỉnh). Xe ô tô điện chạy pin có tùy chọn ưu đãi 0% lệ phí trước bạ.',
      },
      {
        label: 'Phí cấp biển số đăng ký lần đầu',
        detail:
          'Khu vực I (Hà Nội và TP.HCM): 20.000.000 VNĐ. Các tỉnh và thành phố trực thuộc tỉnh khác: 1.000.000 VNĐ.',
      },
      {
        label: 'Phí sử dụng đường bộ, đăng kiểm & bảo hiểm bắt buộc',
        detail:
          'Phí bảo trì đường bộ 1 năm cho xe cá nhân dưới 9 chỗ: 1.560.000 VNĐ (xe bán tải: 2.160.000 VNĐ). Phí cấp giấy chứng nhận đăng kiểm: 90.000 VNĐ. Bảo hiểm TNDS bắt buộc (đã gồm VAT): 480.700 VNĐ.',
      },
      {
        label: 'Bảo hiểm vật chất thân xe (tùy chọn 1,5%)',
        detail:
          'Không bắt buộc theo luật khi mua tiền mặt nhưng thường được khuyến nghị (và bắt buộc khi vay mua xe trả góp), phổ biến ở mức 1,5% giá trị xe thực tế.',
      },
    ],
    legalNotes: [
      'Ưu đãi giảm giá tiền mặt từ đại lý làm giảm số tiền mua xe thực tế, nhưng lệ phí trước bạ vẫn được cơ quan thuế tính theo bảng giá niêm yết do Bộ Tài chính ban hành.',
      'Một số tỉnh thành đặc thù (như Hải Phòng, Quảng Ninh, Đà Nẵng, Cần Thơ...) có thể áp dụng lệ phí trước bạ 11%–12% theo nghị quyết HĐND địa phương.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Xe sedan hạng B giá niêm yết 550 triệu tại TP.HCM',
        scenario: 'Mua xe con 5 chỗ giá niêm yết 550.000.000 ₫ tại TP.HCM, chưa bao gồm BH thân vỏ.',
        calculationSummary:
          'Trước bạ 10% = 55.000.000 ₫ + Biển số 20.000.000 ₫ + Đường bộ 1.560.000 ₫ + Đăng kiểm 90.000 ₫ + BH TNDS 480.700 ₫ = 77.130.700 ₫ thuế phí.',
        resultHighlight: 'Tổng giá lăn bánh: 627.130.700 ₫.',
        relatedLink: {
          label: 'Tính lịch trả góp hàng tháng với Công cụ tính lãi suất vay ngân hàng',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Ví dụ 2: Xe SUV 7 chỗ 1 tỷ tại Hà Nội (kèm ưu đãi 30 triệu & BH thân vỏ 1,5%)',
        scenario: 'Xe niêm yết 1.000.000.000 ₫, đại lý giảm 30.000.000 ₫ (còn 970 triệu), mua kèm BH vật chất 1,5%.',
        calculationSummary:
          'Trước bạ 12% × 1 tỷ = 120.000.000 ₫ + Biển số 20.000.000 ₫ + Đường bộ/Đăng kiểm/TNDS 2.130.700 ₫ + BH thân vỏ 1,5% × 970tr = 14.550.000 ₫.',
        resultHighlight: 'Tổng giá lăn bánh thực tế: 1.126.680.700 ₫.',
      },
      {
        title: 'Ví dụ 3: Xe ô tô điện chạy pin 750 triệu tại tỉnh lẻ (ưu đãi 0% trước bạ)',
        scenario: 'Mua xe điện 750.000.000 ₫, đăng ký biển tỉnh (1 triệu), áp dụng miễn 0% trước bạ.',
        calculationSummary:
          'Trước bạ 0 ₫ + Biển số 1.000.000 ₫ + Đường bộ 1.560.000 ₫ + Đăng kiểm 90.000 ₫ + BH TNDS 480.700 ₫ = 3.130.700 ₫.',
        resultHighlight: 'Tổng giá lăn bánh chỉ: 753.130.700 ₫ (tiết kiệm 75 triệu tiền thuế trước bạ).',
      },
    ],
    faqs: [
      {
        question: 'Giảm giá của đại lý có làm giảm lệ phí trước bạ không?',
        answer:
          'Không. Lệ phí trước bạ được cơ quan thuế thu theo bảng giá tính lệ phí trước bạ do Bộ Tài chính ban hành (thường bằng giá niêm yết hãng), không trừ phần chiết khấu thương mại của đại lý.',
      },
      {
        question: 'Xe ô tô mới mua có phải đóng phí đăng kiểm cao không?',
        answer:
          'Xe ô tô mới 100% được miễn kiểm định kỹ thuật lần đầu trong chu kỳ đầu tiên, chủ xe chỉ cần nộp phí cấp giấy chứng nhận và tem kiểm định là 90.000 VNĐ.',
      },
      {
        question: 'Xe bán tải tính lệ phí trước bạ như thế nào?',
        answer:
          'Xe bán tải (pickup) có khối lượng chuyên chở cho phép dưới 950 kg áp dụng mức thu lệ phí trước bạ lần đầu bằng 60% mức thu xe con (tương đương 7,2% tại Hà Nội và 6% tại TP.HCM, các tỉnh).',
      },
      {
        question: 'Khi mua xe trả góp ngân hàng có bắt buộc mua bảo hiểm vật chất không?',
        answer:
          'Có. Hầu hết ngân hàng yêu cầu chủ xe mua bảo hiểm vật chất thân xe (khoảng 1,5%/năm) trong suốt thời gian vay để bảo vệ tài sản thế chấp.',
      },
    ],
    relatedSlugs: [
      '/tinh-lai-suat-vay-ngan-hang/',
      '/tinh-thue-chuyen-nhuong-nha-dat/',
      '/tinh-lai-suat-tiet-kiem/',
      '/tinh-chiet-khau-phan-tram/',
    ],
  },
  {
    slug: '/tinh-thue-chuyen-nhuong-nha-dat/',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Công Cụ Tính Thuế & Phí Chuyển Nhượng Nhà Đất 2026',
    shortTitle: 'Thuế & Phí Sang Tên Nhà Đất 2026',
    cardSummary:
      'Tính thuế TNCN 2%, lệ phí trước bạ 0,5% (tối đa 500 triệu) và phí công chứng lũy tiến Thông tư 257/2016/TT-BTC; tách rõ phần Bên bán và Bên mua.',
    seoTitle: 'Tính Thuế & Phí Chuyển Nhượng Nhà Đất, Sang Tên Sổ Đỏ 2026 – Tính Nhanh VN',
    seoDescription:
      'Tính nhanh thuế TNCN 2%, lệ phí trước bạ 0,5% và phí công chứng hợp đồng mua bán nhà đất 2026 theo Thông tư 257/2016/TT-BTC. Hỗ trợ trường hợp tặng cho/thừa kế miễn thuế.',
    regulationNote: 'TNCN 2% · Trước bạ 0,5% (trần 500tr) · Công chứng TT 257/2016/TT-BTC',
    keywords: [
      'tinh thue chuyen nhuong nha dat',
      'phi sang ten so do 2026',
      'thue tncn ban nha 2%',
      'le phi truoc ba nha dat 0.5%',
      'phi cong chung mua ban nha dat',
      'real estate transfer tax vietnam',
    ],
    formulaPoints: [
      {
        label: 'Thuế Thu Nhập Cá Nhân (TNCN) — Bên bán: 2%',
        detail:
          'Thuế TNCN = 2% × Giá trị chuyển nhượng trên hợp đồng (không thấp hơn bảng giá đất UBND tỉnh). Được miễn 0% đối với chuyển nhượng, tặng cho, thừa kế giữa vợ chồng, cha mẹ – con cái, ông bà – cháu, anh chị em ruột.',
      },
      {
        label: 'Lệ phí trước bạ nhà đất — Bên mua: 0,5%',
        detail:
          'Lệ phí trước bạ = 0,5% × Giá trị tài sản tính lệ phí trước bạ, mức thu tối đa không quá 500.000.000 VNĐ/tài sản/lần trước bạ.',
      },
      {
        label: 'Phí công chứng lũy tiến (Thông tư 257/2016/TT-BTC)',
        detail:
          'Dưới 50tr: 50.000 ₫ · 50–100tr: 100.000 ₫ · 100tr–1 tỷ: 0,1% · 1–3 tỷ: 1tr + 0,06% vượt 1 tỷ · 3–5 tỷ: 2,2tr + 0,05% vượt 3 tỷ · 5–10 tỷ: 3,2tr + 0,04% vượt 5 tỷ · Trên 10 tỷ: 5,2tr + 0,03% vượt 10 tỷ (tối đa 70 triệu ₫).',
      },
    ],
    legalNotes: [
      'Ngoài 3 khoản thuế phí chính trên, địa phương còn thu phí thẩm định hồ sơ đăng ký đất đai và lệ phí cấp Giấy chứng nhận (thường dao động 100.000 – 1.500.000 VNĐ tùy tỉnh thành).',
      'Bên bán và bên mua có thể tự thỏa thuận trong hợp đồng bên nào đóng thuế TNCN hoặc phí công chứng ("bao sang tên").',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Mua bán căn hộ chung cư giá 2,5 tỷ đồng',
        scenario: 'Chuyển nhượng thông thường giá trị hợp đồng 2.500.000.000 ₫.',
        calculationSummary:
          'Thuế TNCN (2%) = 50.000.000 ₫ · Trước bạ (0,5%) = 12.500.000 ₫ · Công chứng = 1.000.000 + 0,06% × 1,5 tỷ = 1.900.000 ₫.',
        resultHighlight: 'Tổng chi phí sang tên: 64.400.000 ₫ (Bên bán: 50tr · Bên mua: 14,4tr).',
        relatedLink: {
          label: 'Ước tính tiền trả góp mua nhà bằng Công cụ tính lãi suất vay ngân hàng',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Ví dụ 2: Giao dịch nhà phố 6 tỷ đồng',
        scenario: 'Hợp đồng chuyển nhượng nhà đất trị giá 6.000.000.000 ₫.',
        calculationSummary:
          'Thuế TNCN (2%) = 120.000.000 ₫ · Trước bạ (0,5%) = 30.000.000 ₫ · Công chứng = 3.200.000 + 0,04% × 1 tỷ = 3.600.000 ₫.',
        resultHighlight: 'Tổng chi phí giao dịch: 153.600.000 ₫ (chiếm 2,56% giá trị hợp đồng).',
      },
      {
        title: 'Ví dụ 3: Bố mẹ tặng cho con ruột mảnh đất 4 tỷ đồng',
        scenario: 'Giao dịch tặng cho giữa người thân ruột thịt thuộc diện miễn thuế TNCN và miễn trước bạ.',
        calculationSummary:
          'Thuế TNCN = 0 ₫ (miễn) · Trước bạ = 0 ₫ (miễn) · Phí công chứng hợp đồng tặng cho = 2.200.000 + 0,05% × 1 tỷ = 2.700.000 ₫.',
        resultHighlight: 'Tổng chi phí chỉ còn 2.700.000 ₫ tiền phí công chứng.',
      },
    ],
    faqs: [
      {
        question: 'Trường hợp nào được miễn thuế TNCN 2% khi bán nhà đất?',
        answer:
          'Được miễn khi chuyển nhượng/tặng cho/thừa kế giữa các mối quan hệ huyết thống gần (vợ chồng, cha mẹ - con, ông bà - cháu, anh chị em ruột) hoặc cá nhân chỉ có duy nhất một nhà ở, quyền sử dụng đất ở tại Việt Nam đủ điều kiện miễn thuế.',
      },
      {
        question: 'Giá trên hợp đồng thấp hơn bảng giá đất nhà nước thì tính thuế theo giá nào?',
        answer:
          'Cơ quan thuế sẽ lấy giá cao hơn giữa giá ghi trên hợp đồng chuyển nhượng và bảng giá đất do UBND cấp tỉnh ban hành để tính thuế TNCN 2% và lệ phí trước bạ 0,5%.',
      },
      {
        question: 'Phí công chứng mua bán nhà đất tối đa là bao nhiêu?',
        answer:
          'Theo Thông tư 257/2016/TT-BTC, mức thu phí công chứng hợp đồng chuyển nhượng bất động sản tối đa không vượt quá 70.000.000 VNĐ cho một hợp đồng.',
      },
      {
        question: 'Lệ phí trước bạ nhà đất có mức trần không?',
        answer:
          'Có. Lệ phí trước bạ là 0,5% giá trị tài sản nhưng bị khống chế trần tối đa 500.000.000 VNĐ/tài sản/lần (tương ứng bất động sản từ 100 tỷ đồng trở lên).',
      },
    ],
    relatedSlugs: [
      '/tinh-lai-suat-vay-ngan-hang/',
      '/tinh-gia-lan-banh-o-to/',
      '/doc-so-thanh-chu/',
      '/tinh-thue-thu-nhap-ca-nhan/',
    ],
  },
  {
    slug: '/tinh-gia-nhap-hang-trung-quoc/',
    siloId: 'san-tmdt',
    title: 'Công Cụ Tính Giá Nhập Hàng Taobao, 1688 Về Việt Nam',
    shortTitle: 'Tính Giá Nhập Hàng Taobao / 1688',
    cardSummary:
      'Quy đổi giá tệ (CNY) sang VNĐ, cộng ship nội địa TQ, phí mua hộ 1–3%, cước vận chuyển theo kg để ra giá vốn về tay và giá bán lẻ gợi ý.',
    seoTitle: 'Tính Giá Nhập Hàng Taobao, 1688, Tmall Về Việt Nam 2026 – Tính Nhanh VN',
    seoDescription:
      'Công cụ tính giá vốn nhập hàng Trung Quốc (Taobao, 1688, Pinduoduo): quy đổi tỷ giá CNY/VNĐ, phí mua hộ 1%–3%, phí ship nội địa, cước vận chuyển theo kg và giá bán lẻ đề xuất.',
    regulationNote: 'Tỷ giá CNY/VNĐ tùy chỉnh · Phí order 1–3% · Cước kg & giá bán lẻ gợi ý',
    keywords: [
      'tinh gia nhap hang trung quoc',
      'tinh gia order taobao 1688',
      'quy doi te sang vnd',
      'gia von nhap hang quang chau',
      'china import landed cost',
      'taobao 1688 calculator',
    ],
    formulaPoints: [
      {
        label: 'Tiền hàng quy đổi (VNĐ)',
        detail: 'Tiền hàng = Đơn giá tệ (¥) × Số lượng × Tỷ giá CNY/VNĐ (mặc định 3.650 VNĐ/tệ, tùy chỉnh theo đơn vị logistics).',
      },
      {
        label: 'Ship nội địa Trung Quốc & Phí dịch vụ mua hộ',
        detail:
          'Ship nội địa = Phí ship nội địa (¥) × Tỷ giá. Phí dịch vụ order (mua hộ) phổ biến 1% – 3% tính trên tổng tiền hàng.',
      },
      {
        label: 'Cước vận chuyển Trung Quốc → Việt Nam',
        detail:
          'Cước quốc tế = Tổng cân nặng (kg) × Đơn giá vận chuyển/kg (ví dụ 25.000 – 35.000 đ/kg tùy tuyến Hà Nội hay TP.HCM và hàng thường/hàng nặng).',
      },
      {
        label: 'Giá vốn về tay / sản phẩm & Giá bán lẻ gợi ý',
        detail:
          'Giá vốn/SP = Tổng chi phí về tay ÷ Số lượng. Giá bán lẻ mục tiêu = Giá vốn/SP ÷ (1 − Biên lợi nhuận gộp %), làm tròn lên bội số 1.000 ₫.',
      },
    ],
    legalNotes: [
      'Với hàng cồng kềnh (nhẹ nhưng thể tích lớn), nhà xe thường tính cân nặng quy đổi theo công thức (Dài × Rộng × Cao cm) / 6.000 hoặc tính theo m³.',
      'Sau khi có giá vốn về tay, hãy kiểm tra thêm phí sàn Shopee hoặc TikTok Shop (~15%–22%) trước khi chốt giá bán niêm yết.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Nhập 100 chiếc áo thun trên 1688 giá 22 ¥/chiếc',
        scenario: '100 áo × 22 ¥, ship nội địa 25 ¥, tỷ giá 3.650 đ, phí mua hộ 2%, nặng 25 kg × 28.000 đ/kg.',
        calculationSummary:
          'Tiền hàng: 8.030.000 ₫ + Ship nội địa: 91.250 ₫ + Phí mua hộ (2%): 160.600 ₫ + Cước TQ-VN: 700.000 ₫ = 8.981.850 ₫.',
        resultHighlight: 'Giá vốn về tay: 89.819 ₫/áo · Giá bán lẻ gợi ý (biên 40%): 150.000 ₫.',
        relatedLink: {
          label: 'Kiểm tra lợi nhuận thực nhận khi bán áo 150.000 ₫ trên Shopee',
          slug: '/tinh-phi-ban-hang-shopee/',
        },
      },
      {
        title: 'Ví dụ 2: Nhập 50 phụ kiện công nghệ giá 45 ¥, nặng 12 kg',
        scenario: '50 SP × 45 ¥, freeship nội địa, tỷ giá 3.650 đ, phí mua hộ 1,5%, cước 30.000 đ/kg.',
        calculationSummary:
          'Tiền hàng: 8.212.500 ₫ + Phí mua hộ: 123.188 ₫ + Cước TQ-VN: 360.000 ₫ = 8.695.688 ₫.',
        resultHighlight: 'Giá vốn về tay: 173.914 ₫/SP · Giá bán lẻ gợi ý (biên 35%): 268.000 ₫.',
      },
      {
        title: 'Ví dụ 3: Tự mua lẻ 5 món trên Taobao (phí mua hộ 0%)',
        scenario: '5 món × 68 ¥, ship nội địa 10 ¥, tỷ giá 3.680 đ, tự thanh toán Alipay (0% phí mua hộ), nặng 2,5 kg × 32.000 đ/kg.',
        calculationSummary:
          'Tiền hàng: 1.251.200 ₫ + Ship nội địa: 36.800 ₫ + Cước ký gửi: 80.000 ₫ = 1.368.000 ₫.',
        resultHighlight: 'Tổng chi phí về tay: 1.368.000 ₫ (273.600 ₫/món).',
      },
    ],
    faqs: [
      {
        question: 'Tỷ giá CNY sang VNĐ khi nhập hàng Taobao/1688 nên điền bao nhiêu?',
        answer:
          'Tỷ giá order thường cao hơn tỷ giá ngân hàng khoảng 50–150 đ/tệ (phổ biến 3.550 – 3.700 VNĐ/tệ năm 2026). Bạn nên nhập đúng tỷ giá niêm yết trong ngày của đơn vị vận chuyển bạn đang dùng.',
      },
      {
        question: 'Phí dịch vụ mua hộ (order) có tính trên tiền ship nội địa không?',
        answer:
          'Đa số công ty order tính phí dịch vụ (1%–3% tùy giá trị đơn hàng) trên tổng tiền hàng chưa bao gồm ship nội địa và cước vận chuyển quốc tế.',
      },
      {
        question: 'Làm sao để tính giá bán có lãi trên Shopee và TikTok Shop?',
        answer:
          'Sau khi tính được Giá vốn về tay ở đây, bạn hãy mở công cụ Tính phí Shopee hoặc TikTok Shop và nhập Giá vốn vào ô COGS để biết chính xác giá bán tối ưu sau khi trừ phí sàn và thuế 1,5%.',
      },
      {
        question: 'Nhập hàng chính ngạch có thêm chi phí gì ngoài bảng này?',
        answer:
          'Nhập chính ngạch sẽ cộng thêm thuế nhập khẩu (0% nếu có C/O Form E), thuế GTGT nhập khẩu (8%–10%) và phí làm thủ tục hải quan.',
      },
    ],
    relatedSlugs: [
      '/tinh-phi-ban-hang-shopee/',
      '/tinh-phi-san-tiktok-shop/',
      '/tinh-chiet-khau-phan-tram/',
      '/doc-so-thanh-chu/',
    ],
  },
  {
    slug: '/doc-so-thanh-chu/',
    siloId: 'doi-song-hoc-tap',
    title: 'Công Cụ Đọc Số Thành Chữ Tiếng Việt Online',
    shortTitle: 'Đọc Số Thành Chữ (Hóa Đơn)',
    cardSummary:
      'Chuyển đổi số tiền đến hàng nghìn tỷ thành chữ tiếng Việt chuẩn ngữ pháp cho hóa đơn, phiếu thu chi, hợp đồng; hỗ trợ lẻ/linh, mốt, lăm, tư/bốn.',
    seoTitle: 'Đọc Số Thành Chữ Tiếng Việt Online Chuẩn Hóa Đơn, Phiếu Thu Chi – Tính Nhanh VN',
    seoDescription:
      'Công cụ đọc số thành chữ tiếng Việt chính xác tuyệt đối đến hàng nghìn tỷ và số thập phân: chuẩn ngữ pháp lẻ/linh, mốt, lăm, không trăm, thêm "đồng" và sao chép 1 chạm.',
    regulationNote: 'Hỗ trợ đến nghìn tỷ & thập phân · Chuẩn viết hóa đơn, hợp đồng, phiếu thu',
    keywords: [
      'doc so thanh chu',
      'chuyen so tien thanh chu tieng viet',
      'viet so thanh chu hoa don',
      'number to vietnamese words',
      'doc so tien vnd',
    ],
    formulaPoints: [
      {
        label: 'Quy tắc tách nhóm 3 chữ số',
        detail:
          'Số nguyên được tách từ phải sang trái thành từng lớp 3 chữ số: Đơn vị → Nghìn (ngàn) → Triệu → Tỷ → Nghìn tỷ → Triệu tỷ.',
      },
      {
        label: 'Quy tắc đọc "lẻ / linh" và "không trăm"',
        detail:
          'Ở các lớp bên trong có hàng trăm bằng 0 nhưng vẫn có chữ số khác 0 (ví dụ 1.005.000), đọc đầy đủ "không trăm lẻ năm nghìn" (hoặc "linh" theo văn phong miền Bắc).',
      },
      {
        label: 'Quy tắc biến âm "mốt", "lăm", "tư / bốn"',
        detail:
          'Chữ số 1 sau hàng chục ≥ 2 đọc là "mốt" (21 → hai mươi mốt). Chữ số 5 sau hàng chục ≥ 1 đọc là "lăm" (15 → mười lăm, 25 → hai mươi lăm). Chữ số 4 sau hàng chục ≥ 2 tùy chọn "bốn" hoặc "tư".',
      },
    ],
    legalNotes: [
      'Trên hóa đơn điện tử và chứng từ kế toán tại Việt Nam, số tiền viết bằng chữ cần viết hoa chữ cái đầu tiên và kết thúc bằng chữ "đồng" (hoặc "đồng chẵn" với số tiền nguyên).',
      'Công cụ xử lý trực tiếp trên chuỗi ký tự số nên không bị sai số làm tròn (precision loss) ngay cả với các số rất lớn 15–18 chữ số.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Số tiền trên hợp đồng lao động 15.500.000 VNĐ',
        scenario: 'Chuyển 15.500.000 sang chữ viết hoa đầu câu chuẩn hóa đơn.',
        calculationSummary: 'Lớp triệu: 15 (mười lăm triệu) + Lớp nghìn: 500 (năm trăm nghìn).',
        resultHighlight: 'Mười lăm triệu năm trăm nghìn đồng',
      },
      {
        title: 'Ví dụ 2: Số có nhiều chữ số 0 xen kẽ 1.005.021 VNĐ',
        scenario: 'Kiểm tra quy tắc "không trăm lẻ" và "mốt".',
        calculationSummary: '1 (một triệu) + 005 (không trăm lẻ năm nghìn) + 021 (không trăm hai mươi mốt).',
        resultHighlight: 'Một triệu không trăm lẻ năm nghìn không trăm hai mươi mốt đồng',
      },
      {
        title: 'Ví dụ 3: Giá trị dự án lớn 2.450.000.000.000 VNĐ (nghìn tỷ)',
        scenario: 'Chuyển 2,45 nghìn tỷ sang chữ cho hồ sơ đấu thầu/hợp đồng bất động sản.',
        calculationSummary: '2 (hai nghìn) + 450 (bốn trăm năm mươi tỷ).',
        resultHighlight: 'Hai nghìn bốn trăm năm mươi tỷ đồng',
        relatedLink: {
          label: 'Tính thuế & phí công chứng hợp đồng nhà đất tại đây',
          slug: '/tinh-thue-chuyen-nhuong-nha-dat/',
        },
      },
    ],
    faqs: [
      {
        question: 'Khi viết hóa đơn nên dùng "lẻ" hay "linh", "nghìn" hay "ngàn"?',
        answer:
          'Cả hai cách viết đều hợp lệ theo chuẩn kế toán Việt Nam, tuy nhiên văn bản quy phạm pháp luật và hóa đơn điện tử phổ biến nhất dùng "nghìn" và "lẻ" (hoặc "linh"). Công cụ cho phép bật/tắt linh hoạt theo thói quen của doanh nghiệp.',
      },
      {
        question: 'Công cụ có đọc được số lớn hơn 1.000 tỷ không?',
        answer:
          'Có. Hệ thống hỗ trợ đọc chính xác đến 18 chữ số nguyên (hàng trăm triệu tỷ) mà không bị giới hạn sai số như phép tính số thực thông thường.',
      },
      {
        question: 'Có hỗ trợ đọc số thập phân như 12,75 không?',
        answer:
          'Có. Bạn có thể nhập dấu phẩy (12,75) để công cụ đọc thành "Mười hai phẩy bảy mươi lăm".',
      },
      {
        question: 'Tôi có thể sao chép nhanh để dán vào Excel hoặc Word không?',
        answer:
          'Có. Bạn chỉ cần nhấn nút "Sao chép" ngay cạnh khung kết quả chữ có "đồng" hoặc chữ thuần để dán trực tiếp vào phiếu thu, hợp đồng.',
      },
    ],
    relatedSlugs: [
      '/tinh-thue-chuyen-nhuong-nha-dat/',
      '/tinh-luong-gross-sang-net/',
      '/tinh-lai-suat-vay-ngan-hang/',
      '/tinh-lai-suat-tiet-kiem/',
    ],
  },
  {
    slug: '/tinh-lai-suat-tiet-kiem/',
    siloId: 'tai-chinh-ca-nhan',
    title: 'Công Cụ Tính Lãi Suất Gửi Tiết Kiệm Ngân Hàng Online',
    shortTitle: 'Tính Lãi Suất Tiết Kiệm Ngân Hàng',
    cardSummary:
      'Tính tiền lãi gửi tiết kiệm theo kỳ hạn 1–36 tháng hoặc theo số ngày thực tế, so sánh lĩnh lãi cuối kỳ và lĩnh lãi hàng tháng.',
    seoTitle: 'Tính Lãi Suất Gửi Tiết Kiệm Ngân Hàng Online 2026 (Cuối Kỳ & Hàng Tháng) – Tính Nhanh VN',
    seoDescription:
      'Tính nhanh tiền lãi gửi tiết kiệm ngân hàng theo kỳ hạn 1, 3, 6, 12, 24, 36 tháng hoặc số ngày thực tế; hiển thị tiền lãi hàng tháng và tổng gốc + lãi khi đáo hạn.',
    regulationNote: 'Kỳ hạn 1–36 tháng hoặc theo ngày (365 ngày) · Lĩnh lãi cuối kỳ & hàng tháng',
    keywords: [
      'tinh lai suat tiet kiem',
      'gui tiet kiem ngan hang',
      'tinh tien lai gui ngan hang 2026',
      'lai suat gui 100 trieu 1 nam',
      'vietnam savings deposit calculator',
    ],
    formulaPoints: [
      {
        label: 'Công thức tính lãi theo kỳ hạn tháng',
        detail: 'Tiền lãi = Số tiền gửi × (Lãi suất %/năm ÷ 12) × Số tháng gửi.',
      },
      {
        label: 'Công thức tính lãi theo số ngày thực tế (Quy chuẩn NHNN)',
        detail:
          'Tiền lãi = Số tiền gửi × Lãi suất %/năm × (Số ngày thực gửi ÷ 365). Áp dụng khi khách hàng gửi theo số ngày lẻ hoặc tất toán chuẩn ngày thực tế.',
      },
      {
        label: 'Lĩnh lãi cuối kỳ vs. Lĩnh lãi hàng tháng',
        detail:
          'Lĩnh lãi cuối kỳ nhận toàn bộ gốc và lãi vào ngày đáo hạn (thường có mức lãi suất niêm yết cao hơn). Lĩnh lãi hàng tháng nhận tiền lãi đều đặn mỗi tháng vào tài khoản thanh toán để chi tiêu.',
      },
    ],
    legalNotes: [
      'Tại Việt Nam, lãi tiền gửi tiết kiệm ngân hàng của cá nhân được miễn hoàn toàn thuế thu nhập cá nhân (0% thuế TNCN).',
      'Nếu rút trước hạn, phần tiền rút trước hạn thường chỉ được hưởng lãi suất không kỳ hạn (0,1% – 0,5%/năm).',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Gửi tiết kiệm 200 triệu kỳ hạn 12 tháng, lãi suất 5,5%/năm',
        scenario: 'Gửi 200.000.000 ₫ kỳ hạn 12 tháng, lĩnh lãi cuối kỳ.',
        calculationSummary: 'Tiền lãi = 200.000.000 × 5,5% × (12 / 12) = 11.000.000 ₫ (~916.667 ₫/tháng).',
        resultHighlight: 'Tổng nhận khi đáo hạn: 211.000.000 ₫ (miễn thuế TNCN).',
        relatedLink: {
          label: 'Muốn tái tục cả gốc lẫn lãi nhiều năm? Dùng Công cụ tính lãi suất kép',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
      {
        title: 'Ví dụ 2: Gửi 500 triệu kỳ hạn 6 tháng, lãi suất 4,8%/năm',
        scenario: 'Gửi ngắn hạn 6 tháng lấy vốn kinh doanh.',
        calculationSummary: 'Tiền lãi = 500.000.000 × 4,8% × (6 / 12) = 12.000.000 ₫.',
        resultHighlight: 'Tổng gốc + lãi sau 6 tháng: 512.000.000 ₫.',
      },
      {
        title: 'Ví dụ 3: Gửi 1 tỷ lấy lãi hàng tháng chi tiêu, lãi suất 5,2%/năm (12 tháng)',
        scenario: 'Khách hàng hưu trí gửi 1.000.000.000 ₫ nhận lãi định kỳ mỗi tháng.',
        calculationSummary: 'Tiền lãi hàng tháng = 1.000.000.000 × 5,2% / 12 = 4.333.333 ₫/tháng.',
        resultHighlight: 'Nhận đều 4.333.333 ₫/tháng · Tổng lãi 1 năm: 52.000.000 ₫.',
      },
    ],
    faqs: [
      {
        question: 'Gửi tiết kiệm ngân hàng ở Việt Nam có phải đóng thuế TNCN không?',
        answer:
          'Không. Theo Luật Thuế TNCN, thu nhập từ lãi tiền gửi tại các tổ chức tín dụng, ngân hàng thương mại là khoản thu nhập được miễn thuế hoàn toàn.',
      },
      {
        question: 'Vì sao tiền lãi thực nhận ở ngân hàng đôi khi chênh vài nghìn đồng so với tính theo tháng?',
        answer:
          'Do một số ngân hàng quy đổi kỳ hạn tháng sang số ngày thực tế thực gửi (ví dụ 181 ngày hoặc 184 ngày chia cho 365 ngày) theo Thông tư 14/2017/TT-NHNN. Bạn có thể chuyển sang tab "Theo số ngày thực tế" để đối chiếu chính xác đến từng ngày.',
      },
      {
        question: 'Nên chọn lĩnh lãi cuối kỳ hay lĩnh lãi hàng tháng?',
        answer:
          'Nếu không cần dòng tiền chi tiêu hàng tháng, bạn nên chọn lĩnh lãi cuối kỳ vì ngân hàng luôn niêm yết lãi suất cao hơn từ 0,1%–0,3%/năm so với lĩnh lãi hàng tháng.',
      },
      {
        question: 'Gửi tiết kiệm online có lợi hơn gửi tại quầy không?',
        answer:
          'Có. Đa số ngân hàng cộng thêm 0,1%–0,5%/năm khi mở sổ tiết kiệm trực tuyến trên ứng dụng ngân hàng và tự động tái tục rất tiện lợi.',
      },
    ],
    relatedSlugs: [
      '/tinh-lai-suat-kep-online/',
      '/tinh-lai-suat-vay-ngan-hang/',
      '/doc-so-thanh-chu/',
      '/tinh-thue-thu-nhap-ca-nhan/',
    ],
  },
  {
    slug: '/tinh-tuoi-thai-ngay-du-sinh/',
    siloId: 'doi-song-hoc-tap',
    title: 'Tính Tuổi Thai Theo Ngày Dự Sinh, Kỳ Kinh Cuối & Siêu Âm',
    shortTitle: 'Tính Tuổi Thai & Ngày Dự Sinh',
    cardSummary:
      'Tính chính xác số tuần, số ngày tuổi thai, ngày dự sinh (quy tắc Naegele +280 ngày), tam cá nguyệt hiện tại và lịch mốc khám thai 12, 22, 32 tuần.',
    seoTitle: 'Tính Tuổi Thai & Ngày Dự Sinh Online (Theo Kỳ Kinh Cuối & Siêu Âm) – Tính Nhanh VN',
    seoDescription:
      'Công cụ tính tuần thai theo ngày dự sinh, theo ngày đầu kỳ kinh cuối (LMP +280 ngày) hoặc kết quả siêu âm, kèm thanh tiến độ 40 tuần và các mốc khám thai quan trọng.',
    regulationNote: 'Quy tắc Naegele (+280 ngày) · Chỉnh chu kỳ kinh · Lịch mốc khám 12–22–32 tuần',
    keywords: [
      'tinh tuoi thai',
      'tinh ngay du sinh',
      'tinh tuan thai theo ky kinh cuoi',
      'lich kham thai 12 22 32 tuan',
      'pregnancy due date calculator',
      'gestational age calculator',
    ],
    formulaPoints: [
      {
        label: 'Quy tắc Naegele (Theo ngày đầu kỳ kinh cuối — LMP)',
        detail:
          'Với chu kỳ kinh chuẩn 28 ngày: Ngày dự sinh = Ngày đầu kỳ kinh cuối + 280 ngày (tương đương 40 tuần). Nếu chu kỳ dài/ngắn hơn 28 ngày, cộng/trừ số ngày chênh lệch (Chu kỳ − 28).',
      },
      {
        label: 'Tính ngược từ Ngày dự sinh hoặc Tuổi thai siêu âm',
        detail:
          'Khi siêu âm 3 tháng đầu (đặc biệt tuần 8–12 đo chiều dài đầu mông CRL), bác sĩ xác định tuổi thai chính xác nhất. Công cụ cho phép nhập trực tiếp ngày dự sinh hoặc tuổi thai siêu âm để theo dõi từng ngày.',
      },
      {
        label: 'Phân chia 3 Tam cá nguyệt',
        detail:
          'Tam cá nguyệt 1: Tuần 1 – 12 · Tam cá nguyệt 2: Tuần 13 – 27 · Tam cá nguyệt 3: Tuần 28 – 40.',
      },
    ],
    legalNotes: [
      'Kết quả chỉ mang tính tham khảo theo dõi thai kỳ; chỉ khoảng 5% trẻ sinh đúng ngày dự sinh và đa số mẹ bầu sinh khỏe mạnh trong khoảng tuần 38 đến tuần 41.',
      'Nếu mẹ bầu có chu kỳ kinh không đều, hãy ưu tiên sử dụng ngày dự sinh do bác sĩ sản khoa xác định qua siêu âm quý I.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Ngày đầu kỳ kinh cuối 01/05/2026 (chu kỳ 28 ngày)',
        scenario: 'Theo dõi tuổi thai tại ngày 29/11/2026 theo phương pháp LMP.',
        calculationSummary:
          'Ngày dự sinh = 01/05/2026 + 280 ngày = 05/02/2027. Tại 29/11/2026 đã được 212 ngày thai kỳ (30 tuần 2 ngày).',
        resultHighlight: 'Tuổi thai: 30 tuần 2 ngày (Tam cá nguyệt 3) · Dự sinh: 05/02/2027.',
      },
      {
        title: 'Ví dụ 2: Chu kỳ kinh dài 32 ngày (LMP 10/08/2026)',
        scenario: 'Điều chỉnh chu kỳ +4 ngày so với chuẩn 28 ngày.',
        calculationSummary:
          'Ngày dự sinh = 10/08/2026 + 280 + 4 ngày = 21/05/2027. Mốc siêu âm hình thái 22 tuần rơi vào ngày 15/01/2027.',
        resultHighlight: 'Dự sinh điều chỉnh: 21/05/2027.',
      },
      {
        title: 'Ví dụ 3: Nhập theo tuổi thai siêu âm 12 tuần 3 ngày',
        scenario: 'Đi siêu âm ngày 15/10/2026 bác sĩ ghi thai 12 tuần 3 ngày.',
        calculationSummary:
          'Hệ thống tự tính lùi 87 ngày để tìm mốc tuần 0 và cộng 280 ngày ra ngày dự sinh 26/04/2027.',
        resultHighlight: 'Tự động cập nhật đầy đủ các mốc khám 16, 22, 28, 32 và 36 tuần.',
        relatedLink: {
          label: 'Theo dõi cân nặng & chỉ số cơ thể bằng Công cụ tính BMI chuẩn Châu Á',
          slug: '/tinh-chi-so-bmi-online/',
        },
      },
    ],
    faqs: [
      {
        question: 'Tại sao tuổi thai tính từ kỳ kinh cuối thường lớn hơn tuổi thụ thai thực tế 2 tuần?',
        answer:
          'Theo quy ước sản khoa quốc tế, tuần 1 bắt đầu tính từ ngày đầu kỳ kinh cuối dù quá trình rụng trứng và thụ thai thường xảy ra khoảng ngày thứ 14 (tuần thứ 2).',
      },
      {
        question: '3 mốc siêu âm sàng lọc quan trọng nhất mẹ bầu không được bỏ lỡ là khi nào?',
        answer:
          'Đó là mốc 11–13 tuần 6 ngày (đo độ mờ da gáy, Double Test/NIPT), mốc 20–24 tuần (siêu âm hình thái học 4D chi tiết các cơ quan) và mốc 30–32 tuần (đánh giá tăng trưởng, ngôi thai và Doppler mạch máu).',
      },
      {
        question: 'Ngày dự sinh theo kỳ kinh cuối và siêu âm lệch nhau thì lấy ngày nào?',
        answer:
          'Nếu chênh lệch trên 5–7 ngày trong 3 tháng đầu (tuần 8–12), bác sĩ sản khoa thường lấy ngày dự sinh theo siêu âm quý I vì độ chính xác cao hơn.',
      },
      {
        question: 'Thai bao nhiêu tuần được xem là đủ tháng?',
        answer:
          'Theo Hiệp hội Sản phụ khoa (ACOG), thai từ 39 tuần 0 ngày đến 40 tuần 6 ngày là đủ tháng hoàn toàn; từ 37 tuần 0 ngày đến 38 tuần 6 ngày là đủ tháng sớm.',
      },
    ],
    relatedSlugs: [
      '/tinh-chi-so-bmi-online/',
      '/doi-ngay-duong-sang-am/',
      '/tinh-bao-hiem-xa-hoi-1-lan/',
      '/tinh-luong-gross-sang-net/',
    ],
  },
  {
    slug: '/tinh-diem-trung-binh-mon/',
    siloId: 'doi-song-hoc-tap',
    title: 'Cách Tính Điểm Trung Bình Môn Học Kỳ 1, Cả Năm & GPA Đại Học',
    shortTitle: 'Điểm Trung Bình Môn & GPA Đại Học',
    cardSummary:
      'Gồm 2 chế độ: Tính ĐTB môn THCS/THPT (ĐĐGtx ×1, Giữa kỳ ×2, Cuối kỳ ×3) theo Thông tư 22 và tính GPA Đại học hệ 4 theo tín chỉ + xếp loại bằng.',
    seoTitle: 'Tính Điểm Trung Bình Môn THCS/THPT & GPA Đại Học Hệ 4 Online – Tính Nhanh VN',
    seoDescription:
      'Tính điểm trung bình môn học kỳ THCS/THPT (hệ số 1-2-3 theo Thông tư 22/BGDĐT) và tính điểm trung bình tích lũy GPA Đại học hệ 4.0 theo tín chỉ, quy đổi điểm chữ A, B+, B, C+.',
    regulationNote: 'Thông tư 22/2021/TT-BGDĐT (Hệ số 1-2-3) · Quy chuẩn GPA Đại học hệ 4.0',
    keywords: [
      'tinh diem trung binh mon',
      'tinh gpa dai hoc he 4',
      'quy doi diem he 10 sang he 4',
      'diem trung binh hoc ky thpt thcs',
      'university gpa calculator vietnam',
      'subject average calculator',
    ],
    formulaPoints: [
      {
        label: 'Điểm trung bình môn THCS/THPT (Thông tư 22/2021/TT-BGDĐT)',
        detail:
          'ĐTB môn = [Tổng điểm ĐĐG thường xuyên (×1) + 2 × ĐĐG giữa kỳ + 3 × ĐĐG cuối kỳ] ÷ (Số đầu điểm thường xuyên + 5), làm tròn đến 1 chữ số thập phân.',
      },
      {
        label: 'Điểm GPA Đại học theo tín chỉ (Thang 4.0)',
        detail:
          'GPA = Σ(Điểm hệ 4 của học phần × Số tín chỉ) ÷ Tổng số tín chỉ. Bảng quy đổi phổ biến: A (8,5–10 = 4,0), B+ (8,0–8,4 = 3,5), B (7,0–7,9 = 3,0), C+ (6,5–6,9 = 2,5), C (5,5–6,4 = 2,0), D+ (5,0–5,4 = 1,5), D (4,0–4,9 = 1,0), F (<4,0 = 0,0).',
      },
      {
        label: 'Xếp loại học lực / Tốt nghiệp Đại học hệ 4.0',
        detail:
          'Xuất sắc: 3,60 – 4,00 · Giỏi: 3,20 – 3,59 · Khá: 2,50 – 3,19 · Trung bình: 2,00 – 2,49 · Yếu: dưới 2,00.',
      },
    ],
    legalNotes: [
      'Một số trường đại học có bảng quy đổi chi tiết hơn (có thêm mức A+ hoặc B−, C−); công cụ sử dụng thang điểm chữ chuẩn 8 mức phổ biến nhất theo quy chế đào tạo tín chỉ của Bộ GD&ĐT.',
      'Học sinh lớp 12 sau khi tính ĐTB học bạ có thể kết hợp với công cụ Tính điểm xét tốt nghiệp THPT.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Tính ĐTB môn Toán học kỳ THPT',
        scenario: 'Điểm thường xuyên: 8,0; 8,5; 9,0 · Giữa kỳ: 8,0 (×2) · Cuối kỳ: 8,5 (×3).',
        calculationSummary: '(8,0 + 8,5 + 9,0 + 2×8,0 + 3×8,5) ÷ (3 + 2 + 3) = 67,0 ÷ 8 = 8,375.',
        resultHighlight: 'Điểm trung bình môn Toán: 8,4 điểm.',
        relatedLink: {
          label: 'Dùng ĐTB cả năm lớp 10–12 để Tính điểm xét tốt nghiệp THPT',
          slug: '/tinh-diem-xet-tot-nghiep-thpt/',
        },
      },
      {
        title: 'Ví dụ 2: Tính GPA học kỳ Đại học 15 tín chỉ',
        scenario: '5 học phần 3 tín chỉ đạt các điểm chữ: A (4,0), A (4,0), B+ (3,5), B (3,0), C+ (2,5).',
        calculationSummary: '(3×4,0 + 3×4,0 + 3×3,5 + 3×3,0 + 3×2,5) ÷ 15 = 51,0 ÷ 15 = 3,40.',
        resultHighlight: 'GPA học kỳ: 3,40 / 4,00 — Xếp loại Giỏi.',
      },
      {
        title: 'Ví dụ 3: Quy đổi điểm hệ 10 sang hệ 4 khi có môn rớt (F)',
        scenario: '4 môn 3 tín chỉ gồm: 8,8 (A), 7,5 (B), 6,0 (C) và 3,5 (F).',
        calculationSummary: 'Tổng điểm chất lượng = 3×4,0 + 3×3,0 + 3×2,0 + 3×0 = 27,0 ÷ 12 tín chỉ = 2,25.',
        resultHighlight: 'GPA: 2,25 / 4,00 (Trung bình) · Tín chỉ tích lũy đạt: 9 / 12.',
      },
    ],
    faqs: [
      {
        question: 'Theo Thông tư 22 mới, kiểm tra miệng và 15 phút còn tách riêng không?',
        answer:
          'Không. Tất cả điểm kiểm tra miệng, 15 phút, thực hành ngắn đều được gộp chung thành điểm đánh giá thường xuyên (ĐĐGtx) với cùng hệ số 1.',
      },
      {
        question: 'Điểm trung bình cả năm môn học THCS/THPT tính thế nào?',
        answer:
          'Điểm trung bình cả năm = (ĐTB học kỳ I + 2 × ĐTB học kỳ II) ÷ 3, làm tròn đến 1 chữ số thập phân.',
      },
      {
        question: 'Môn Giáo dục thể chất và Quốc phòng có tính vào GPA Đại học không?',
        answer:
          'Theo quy chế đào tạo đại học hiện hành, hai học phần Giáo dục thể chất và Giáo dục quốc phòng – an ninh là điều kiện xét tốt nghiệp nhưng không tính vào điểm trung bình tích lũy GPA.',
      },
      {
        question: 'Cần GPA bao nhiêu để tốt nghiệp bằng Giỏi hoặc Xuất sắc?',
        answer:
          'Để đạt bằng Giỏi cần GPA tích lũy từ 3,20 đến 3,59 và bằng Xuất sắc từ 3,60 trở lên (kèm điều kiện tỷ lệ tín chỉ học lại không vượt quá 5%).',
      },
    ],
    relatedSlugs: [
      '/tinh-diem-xet-tot-nghiep-thpt/',
      '/tinh-chiet-khau-phan-tram/',
      '/tinh-chi-so-bmi-online/',
      '/doi-ngay-duong-sang-am/',
    ],
  },
  {
    slug: '/tinh-chiet-khau-phan-tram/',
    siloId: 'san-tmdt',
    title: 'Công Cụ Tính Chiết Khấu Phần Trăm & Giá Sau Giảm',
    shortTitle: 'Tính Chiết Khấu % & Giá Sau Giảm',
    cardSummary:
      'Tính giá bán sau khi giảm % chính, cộng dồn mã giảm thêm (%) hoặc voucher tiền mặt VNĐ, hiển thị tổng tiền tiết kiệm và % giảm thực tế.',
    seoTitle: 'Tính Chiết Khấu Phần Trăm & Giá Sau Giảm Chồng Voucher Online – Tính Nhanh VN',
    seoDescription:
      'Công cụ tính giá sau giảm giá phần trăm, tính chiết khấu kép chồng thêm % hoặc voucher VNĐ, tổng số tiền tiết kiệm và tỷ lệ giảm giá thực tế cho mua sắm & bán lẻ.',
    regulationNote: 'Hỗ trợ giảm giá chồng % & Voucher VNĐ · Tính % chiết khấu thực tế',
    keywords: [
      'tinh chiet khau phan tram',
      'tinh gia sau giam gia',
      'tinh phan tram giam gia',
      'chiet khau kep voucher',
      'discount calculator vietnam',
      'stacked sale price calculator',
    ],
    formulaPoints: [
      {
        label: 'Giảm giá chính (% lần 1)',
        detail: 'Giá sau giảm lần 1 = (Giá gốc × Số lượng) × (1 − % Giảm chính / 100).',
      },
      {
        label: 'Giảm giá chồng lần 2 (% thêm hoặc Voucher tiền mặt VNĐ)',
        detail:
          'Nếu áp thêm % giảm thứ hai (ví dụ giảm 20% rồi giảm thêm 10% thành viên): tính trên phần giá còn lại sau lần 1 (không cộng thẳng thành 30%, thực tế là 28%). Nếu dùng voucher VNĐ: trừ trực tiếp vào giá sau lần 1.',
      },
      {
        label: 'Tỷ lệ chiết khấu thực tế (%)',
        detail: 'Chiết khấu thực tế (%) = (Tổng tiền tiết kiệm được ÷ Tổng giá gốc) × 100%.',
      },
    ],
    legalNotes: [
      'Rất nhiều người mua nhầm lẫn giữa "giảm 30% + giảm thêm 10%" với giảm 40%. Trên thực tế giảm chồng liên tiếp chỉ tương đương mức chiết khấu 37%.',
      'Chủ shop chạy Flash Sale hoặc tung mã Voucher sàn nên kiểm tra thêm công cụ Tính phí Shopee / TikTok Shop để tránh bán lỗ sau trợ giá.',
    ],
    workedExamples: [
      {
        title: 'Ví dụ 1: Giảm giá chồng 30% + giảm thêm 10% thành viên',
        scenario: 'Sản phẩm giá gốc 1.000.000 ₫, sale 30% và áp thêm ưu đãi 10%.',
        calculationSummary:
          'Sau giảm 30%: 700.000 ₫ → Giảm tiếp 10% của 700.000 ₫ = 70.000 ₫ → Giá cuối 630.000 ₫.',
        resultHighlight: 'Giá phải trả: 630.000 ₫ · Tiết kiệm 370.000 ₫ (tương đương giảm 37%).',
      },
      {
        title: 'Ví dụ 2: Mua 2 sản phẩm giá 450.000 ₫, giảm 15% + Voucher 50.000 ₫',
        scenario: 'Tổng gốc 900.000 ₫, giảm 15% trên tổng đơn và áp voucher tiền mặt 50.000 ₫.',
        calculationSummary:
          'Giảm 15% = 135.000 ₫ (còn 765.000 ₫) → Trừ voucher 50.000 ₫ = 715.000 ₫.',
        resultHighlight: 'Tổng thanh toán: 715.000 ₫ (357.500 ₫/SP · Giảm thực tế 20,6%).',
      },
      {
        title: 'Ví dụ 3: Sale lớn 50% sản phẩm 1.290.000 ₫',
        scenario: 'Đơn hàng 1 sản phẩm giảm thẳng 50%, không dùng voucher phụ.',
        calculationSummary: 'Tiền giảm = 1.290.000 × 50% = 645.000 ₫.',
        resultHighlight: 'Giá sau giảm: 645.000 ₫ (tiết kiệm 645.000 ₫).',
        relatedLink: {
          label: 'Chủ shop? Kiểm tra biên lãi sau khuyến mãi trên Shopee tại đây',
          slug: '/tinh-phi-ban-hang-shopee/',
        },
      },
    ],
    faqs: [
      {
        question: 'Tại sao giảm 20% rồi giảm thêm 10% lại chỉ bằng 28% chứ không phải 30%?',
        answer:
          'Vì mức giảm 10% thứ hai được tính trên 80% giá trị còn lại (10% × 80% = 8% của giá gốc), nên tổng mức giảm thực tế là 20% + 8% = 28%.',
      },
      {
        question: 'Cách tính ngược giá gốc khi biết giá sau giảm và % chiết khấu?',
        answer:
          'Bạn lấy Giá sau giảm chia cho (1 − % giảm / 100). Ví dụ món đồ sau giảm 20% có giá 400.000 ₫ thì giá gốc là 400.000 ÷ 0,8 = 500.000 ₫.',
      },
      {
        question: 'Voucher tiền mặt cố định được trừ trước hay sau khi giảm phần trăm?',
        answer:
          'Hầu hết các sàn TMĐT (Shopee, Lazada, TikTok Shop) và cửa hàng bán lẻ tính giá sau khuyến mãi % của sản phẩm trước, sau đó mới trừ voucher giảm tiền mặt trên tổng đơn.',
      },
      {
        question: 'Công cụ có tính được chiết khấu cho đơn mua nhiều sản phẩm không?',
        answer:
          'Có. Bạn chỉ cần nhập ô Số lượng để xem đồng thời Tổng tiền phải thanh toán cho cả đơn và Đơn giá thực tế trên mỗi sản phẩm sau khi chia đều voucher.',
      },
    ],
    relatedSlugs: [
      '/tinh-phi-ban-hang-shopee/',
      '/tinh-phi-san-tiktok-shop/',
      '/tinh-gia-nhap-hang-trung-quoc/',
      '/doc-so-thanh-chu/',
    ],
  },
];
