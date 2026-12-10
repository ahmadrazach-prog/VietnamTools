import React from 'react';

/**
 * Extra, page-specific SEO sections (Vietnamese only), targeting real Search Console queries:
 * - Điểm trung bình môn: "cách tính điểm trung bình môn học kỳ 1", "… cả năm cấp 2"
 * - BHXH 1 lần: "cách tính bảo hiểm xã hội 1 lần 2024 / 2026"
 * - Shopee: "phí cố định shopee (mới nhất)"
 * - VietQR: "in mã qr tài khoản ngân hàng"
 * - Tuổi thai: "tính tuần thai theo ngày dự sinh"
 */

interface ExtraTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

interface ExtraContent {
  heading: string;
  intro?: string[];
  formulas?: { label: string; value: string }[];
  table?: ExtraTable;
  bulletsTitle?: string;
  bullets?: string[];
  steps?: string[];
  note?: string;
}

const EXTRA_SECTIONS: Record<string, ExtraContent> = {
  '/tinh-diem-trung-binh-mon/': {
    heading: 'Cách tính điểm trung bình môn học kỳ 1 và cả năm cấp 2, cấp 3',
    intro: [
      'Học sinh THCS (cấp 2) và THPT (cấp 3) đều tính điểm trung bình môn theo Thông tư 22/2021/TT-BGDĐT. Mỗi môn đánh giá bằng điểm số có 3 loại điểm: đánh giá thường xuyên (ĐĐGtx, hệ số 1), giữa kỳ (ĐĐGgk, hệ số 2) và cuối kỳ (ĐĐGck, hệ số 3).',
    ],
    formulas: [
      {
        label: 'Điểm trung bình môn học kỳ 1 (hoặc học kỳ 2)',
        value: 'ĐTBmhk = (Tổng ĐĐGtx + 2 × ĐĐGgk + 3 × ĐĐGck) ÷ (Số bài ĐĐGtx + 5)',
      },
      {
        label: 'Điểm trung bình môn cả năm',
        value: 'ĐTBmcn = (ĐTB học kỳ 1 + 2 × ĐTB học kỳ 2) ÷ 3',
      },
    ],
    table: {
      caption: 'Ví dụ môn Toán: 3 bài thường xuyên 8, 7, 9; giữa kỳ 7; cuối kỳ 8',
      headers: ['Bước', 'Cách tính', 'Kết quả'],
      rows: [
        ['Tổng điểm thường xuyên', '8 + 7 + 9', '24'],
        ['ĐTB môn học kỳ 1', '(24 + 2 × 7 + 3 × 8) ÷ (3 + 5) = 62 ÷ 8', '7,75 → 7,8'],
        ['ĐTB môn cả năm (học kỳ 2 đạt 8,4)', '(7,8 + 2 × 8,4) ÷ 3', '8,2'],
      ],
    },
    bulletsTitle: 'Lưu ý khi tính điểm trung bình môn',
    bullets: [
      'Điểm trung bình môn được làm tròn đến 1 chữ số thập phân (7,75 → 7,8).',
      'Học kỳ 2 có hệ số 2 khi tính điểm cả năm, nên điểm học kỳ 2 ảnh hưởng nhiều hơn học kỳ 1.',
      'Các môn đánh giá bằng nhận xét (Giáo dục thể chất, Nghệ thuật, Âm nhạc, Mỹ thuật, Hoạt động trải nghiệm…) chỉ xếp Đạt / Chưa đạt, không tính vào điểm trung bình.',
      'Kết quả học tập loại Tốt: các môn nhận xét đều Đạt, tất cả môn tính điểm có ĐTB từ 6,5 trở lên và ít nhất 6 môn đạt từ 8,0 trở lên.',
    ],
  },

  '/tinh-bao-hiem-xa-hoi-1-lan/': {
    heading: 'Rút BHXH 1 lần theo Luật BHXH 2024: điều kiện và mức hưởng',
    intro: [
      'Luật Bảo hiểm xã hội 2024 (Luật số 41/2024/QH15) có hiệu lực từ 01/07/2025 và là căn cứ tính BHXH 1 lần trong năm 2026. Vì vậy, nếu bạn đang tìm "cách tính bảo hiểm xã hội 1 lần 2024", công thức áp dụng hiện nay chính là công thức trong công cụ này.',
    ],
    formulas: [
      {
        label: 'Tiền BHXH 1 lần',
        value: '= Mức bình quân tiền lương đã điều chỉnh trượt giá × (1,5 × số năm đóng trước 2014 + 2 × số năm đóng từ 2014)',
      },
    ],
    bulletsTitle: 'Điều kiện và lưu ý chính',
    bullets: [
      'Áp dụng cho người bắt đầu tham gia BHXH trước 01/07/2025, sau 12 tháng không còn đóng BHXH bắt buộc, không tham gia BHXH tự nguyện và có thời gian đóng dưới 20 năm.',
      'Người bắt đầu tham gia từ 01/07/2025 không được rút 1 lần, trừ một số trường hợp đặc biệt (đủ tuổi nghỉ hưu nhưng chưa đủ 15 năm đóng, ra nước ngoài định cư, mắc bệnh hiểm nghèo…).',
      'Tiền lương từng năm được nhân hệ số trượt giá trước khi tính bình quân; tháng lẻ được làm tròn (1–6 tháng tính là nửa năm, 7–11 tháng tính là 1 năm).',
      'Nếu tổng thời gian đóng chưa đủ 1 năm, mức hưởng bằng số tiền đã đóng nhưng tối đa 2 tháng mức bình quân tiền lương.',
    ],
    note: 'Mức hưởng chính thức do cơ quan BHXH tính khi giải quyết hồ sơ. Kết quả trên trang dùng để ước tính.',
  },

  '/tinh-phi-ban-hang-shopee/': {
    heading: 'Phí cố định Shopee mới nhất 2026 theo ngành hàng',
    intro: [
      'Từ 23/05/2026 (shop thường) và 29/05/2026 (Shopee Mall), phí cố định Shopee được tính theo từng ngành hàng cấp 3: shop thường từ 1,5% đến 17%, Shopee Mall từ 1,5% đến 20,8% giá trị đơn hàng.',
    ],
    table: {
      caption: 'Mức phí cố định tham khảo một số nhóm ngành phổ biến (2026)',
      headers: ['Nhóm ngành', 'Shop thường', 'Shopee Mall'],
      rows: [
        ['Điện thoại & máy tính bảng', '2%', '2,5% – 3,8%'],
        ['Laptop, màn hình, máy tính bàn', '2% – 2,5%', '3,8% – 9,5%'],
        ['Linh kiện, phụ kiện máy tính', '6% – 12%', '8,3% – 17,7%'],
        ['Mẹ & Bé', '10,5% – 16%', '12,5% – 19,1%'],
        ['Giày dép nam', '15,5%', '18%'],
        ['Sắc đẹp (mỹ phẩm)', '17%', '16,5% – 20,8%'],
      ],
    },
    bulletsTitle: 'Các khoản phí khác trên mỗi đơn Shopee',
    bullets: [
      'Phí xử lý giao dịch (phí thanh toán): 6% cho đơn tạo từ 09/05/2026.',
      'Phí hạ tầng: 3.000 ₫ cho mỗi đơn giao thành công.',
      'Thuế khấu trừ 1,5% (1% GTGT + 0,5% TNCN) với hộ kinh doanh, cá nhân bán hàng.',
      'Phí dịch vụ tùy chọn: Voucher Xtra, Freeship Xtra, PiShip nếu shop đăng ký.',
    ],
    note: 'Phí cố định khác nhau theo từng ngành cấp 3 và có thể thay đổi. Hãy kiểm tra mức chính xác cho sản phẩm của bạn trong Kênh Người Bán, rồi nhập vào ô "Tùy chỉnh % phí cố định" của công cụ.',
  },

  '/tao-ma-qr-ngan-hang/': {
    heading: 'Cách in mã QR tài khoản ngân hàng để dán quầy thu ngân',
    intro: [
      'Mã QR VietQR quét được bằng ứng dụng của hầu hết ngân hàng và ví điện tử tại Việt Nam. Bạn có thể tạo, tải và in mã QR tài khoản ngân hàng miễn phí ngay trên trang này, không cần đăng ký.',
    ],
    steps: [
      'Chọn ngân hàng, nhập số tài khoản và tên chủ tài khoản.',
      'Để trống số tiền nếu muốn khách tự nhập (dùng lâu dài), hoặc nhập số tiền và nội dung cho từng đơn hàng.',
      'Chọn mẫu "Quầy thu ngân", bấm tải ảnh PNG.',
      'In khổ A5 hoặc A6, ép plastic; mã QR nên rộng từ 5 cm trở lên để dễ quét.',
      'Quét thử bằng ứng dụng ngân hàng, kiểm tra đúng tên và số tài khoản trước khi dán ở quầy.',
    ],
    note: 'Công cụ tạo mã ngay trên trình duyệt của bạn; số tài khoản không được gửi về máy chủ.',
  },

  '/tinh-tuoi-thai-ngay-du-sinh/': {
    heading: 'Tính tuần thai theo ngày dự sinh',
    intro: [
      'Nếu bác sĩ đã ghi ngày dự sinh trong sổ khám thai, hãy chọn chế độ "Ngày dự sinh" để biết thai được bao nhiêu tuần. Công cụ quy đổi ngày dự sinh về ngày đầu kỳ kinh cuối tương ứng (trừ 280 ngày), rồi đếm đến hôm nay.',
    ],
    formulas: [
      { label: 'Ngày đầu kỳ kinh cuối quy đổi', value: '= Ngày dự sinh − 280 ngày' },
      { label: 'Tuổi thai', value: '= Hôm nay − Ngày đầu kỳ kinh cuối quy đổi (tính theo tuần + ngày)' },
    ],
    table: {
      caption: 'Ví dụ: ngày dự sinh 15/05/2027, tính vào ngày 10/12/2026',
      headers: ['Bước', 'Cách tính', 'Kết quả'],
      rows: [
        ['Ngày đầu kỳ kinh cuối quy đổi', '15/05/2027 − 280 ngày', '08/08/2026'],
        ['Tuổi thai', '10/12/2026 − 08/08/2026 = 124 ngày', '17 tuần 5 ngày'],
      ],
    },
    note: 'Kết quả chỉ để tham khảo. Ngày dự sinh theo siêu âm 3 tháng đầu thường chính xác nhất; hãy luôn theo hướng dẫn của bác sĩ sản khoa.',
  },
};

export function PageExtraSection({ slug }: { slug: string }) {
  const c = EXTRA_SECTIONS[slug];
  if (!c) return null;

  return (
    <section id="sec-page-guide" aria-labelledby="sec-page-guide-heading" className="scroll-mt-24">
      <h2 id="sec-page-guide-heading" className="text-xl font-bold text-slate-900">
        {c.heading}
      </h2>

      {c.intro?.map((p, i) => (
        <p key={i} className="mt-3 text-sm leading-relaxed text-slate-700">
          {p}
        </p>
      ))}

      {c.formulas && (
        <div className="mt-4 space-y-3">
          {c.formulas.map((f) => (
            <div key={f.label} className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
              <p className="text-xs font-semibold text-emerald-800">{f.label}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-slate-900">{f.value}</p>
            </div>
          ))}
        </div>
      )}

      {c.table && (
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            {c.table.caption && (
              <caption className="px-4 pt-3 text-left text-xs font-medium text-slate-500">{c.table.caption}</caption>
            )}
            <thead>
              <tr className="border-b border-slate-200">
                {c.table.headers.map((h) => (
                  <th key={h} scope="col" className="px-4 py-2.5 text-xs font-semibold text-slate-600">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {c.table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={`px-4 py-2.5 ${i === 0 ? 'font-medium text-slate-900' : 'tabular-nums text-slate-700'}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {c.steps && (
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          {c.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      )}

      {c.bullets && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-100/70 p-5">
          {c.bulletsTitle && <h3 className="text-sm font-bold text-slate-900">{c.bulletsTitle}</h3>}
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
            {c.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      )}

      {c.note && <p className="mt-3 text-xs leading-relaxed text-slate-500">{c.note}</p>}
    </section>
  );
}
