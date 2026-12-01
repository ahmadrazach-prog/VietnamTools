import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cookie,
  ExternalLink,
  FileText,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  CEO_NAME,
  CONTACT_EMAIL,
  SITE_URL_WITH_SLASH,
} from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS, getLocalizedAllCalculators } from '../i18n/translations';
import { AppLink } from '../router/RouterContext';
import { getRouteSeoConfig } from '../seo/seoConfig';

export { CONTACT_EMAIL };

interface TrustPageShellProps {
  routePath: string;
  eyebrowVi: string;
  eyebrowEn: string;
  h1Vi: string;
  h1En: string;
  updatedDateVi?: string;
  updatedDateEn?: string;
  children: React.ReactNode;
}

function TrustPageShell({
  routePath,
  eyebrowVi,
  eyebrowEn,
  h1Vi,
  h1En,
  updatedDateVi,
  updatedDateEn,
  children,
}: TrustPageShellProps) {
  const { lang, tr } = useLanguage();
  const t = UI_TRANSLATIONS[lang];
  const seo = getRouteSeoConfig(routePath);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const lastCrumb = seo.breadcrumbs[seo.breadcrumbs.length - 1];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Contextual Breadcrumbs */}
      <nav
        aria-label={tr('Đường dẫn', 'Breadcrumb')}
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
      >
        <AppLink
          to="/"
          className="inline-flex min-h-[44px] sm:min-h-0 items-center py-2 sm:py-0 hover:text-slate-900 transition-colors"
        >
          {t.breadcrumbHome}
        </AppLink>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        <span className="font-medium text-slate-800">
          {lang === 'en' ? lastCrumb?.nameEn : lastCrumb?.name}
        </span>
      </nav>

      {/* Header */}
      <header className="mb-8 border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold text-emerald-700">{tr(eyebrowVi, eyebrowEn)}</p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl leading-tight">
          {tr(h1Vi, h1En)}
        </h1>
        {updatedDateVi && (
          <p className="mt-3 text-xs font-medium text-slate-500">
            {tr(`Ngày cập nhật lần cuối: ${updatedDateVi}`, `Last updated: ${updatedDateEn ?? updatedDateVi}`)}
          </p>
        )}
      </header>

      {/* Main Article */}
      <article className="space-y-6 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
        {children}
      </article>

      {/* Page FAQ Accordion */}
      {seo.faqs.length > 0 && (
        <section className="mt-12 border-t border-slate-200 pt-8" aria-labelledby="trust-faq-title">
          <h2 id="trust-faq-title" className="text-lg font-bold text-slate-900">
            {t.sectionFaq}
          </h2>
          <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {seo.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                  >
                    <span className="text-sm font-semibold text-slate-900">{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

export function AboutPage() {
  const { tr } = useLanguage();

  return (
    <TrustPageShell
      routePath="/gioi-thieu/"
      eyebrowVi="Giới thiệu về Tính Nhanh VN"
      eyebrowEn="About Tính Nhanh VN"
      h1Vi="Giới Thiệu Về Tính Nhanh VN – Nền Tảng Công Cụ Tính Toán & Tiện Ích Trực Tuyến Chuẩn Việt Nam 2026"
      h1En="About Tính Nhanh VN – Vietnam 2026 Financial Calculators & Online Utilities Platform"
      updatedDateVi="01/12/2026"
      updatedDateEn="December 1, 2026"
    >
      <p className="text-base leading-relaxed text-slate-700">
        {tr(
          'Tính Nhanh VN là nền tảng độc lập tổng hợp các công cụ tính toán tài chính, thuế, thương mại điện tử, học tập, sức khỏe và tiện ích văn phòng trực tuyến miễn phí dành riêng cho người dùng tại Việt Nam. Được phát triển với mục tiêu "Nhanh – Chính xác – Minh bạch – Bảo mật", chúng tôi giúp cá nhân, người lao động, chủ shop online và học sinh – sinh viên giải quyết các bài toán thực tế hàng ngày chỉ trong vài giây mà không cần cài đặt phần mềm hay đăng ký tài khoản.',
          'Tính Nhanh VN is an independent Vietnamese online utility and financial calculation resource providing free tax, salary, e-commerce, education, health, and digital office tools. Built around "Fast – Accurate – Transparent – Private", we help individuals, employees, online sellers, and students solve everyday Vietnamese calculations in seconds with zero software installs or sign-ups.'
        )}
      </p>
      <p className="text-xs sm:text-sm text-slate-600">
        <strong className="text-slate-900">{tr('Địa chỉ website chính thức:', 'Official website:')}</strong>{' '}
        <a
          href={SITE_URL_WITH_SLASH}
          className="font-mono font-semibold text-blue-700 underline hover:text-blue-800"
        >
          {SITE_URL_WITH_SLASH}
        </a>
        {' · '}
        <strong className="text-slate-900">{tr('Giám đốc điều hành (CEO):', 'CEO:')}</strong>{' '}
        <span className="font-semibold text-slate-800">{CEO_NAME}</span>
      </p>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          {tr('1. Sứ Mệnh & Giá Trị Cốt Lõi', '1. Mission & Core Values')}
        </h2>
        <ul className="space-y-3 list-disc pl-5">
          <li>
            <strong>{tr('Chuẩn hóa theo quy định Việt Nam năm 2026:', 'Localized to Vietnam 2026 Statutory Rules:')}</strong>{' '}
            {tr(
              'Khác với các công cụ tính toán quốc tế chung chung, mọi thuật toán trên Tính Nhanh VN đều được thiết kế bám sát bối cảnh và văn bản hiện hành tại Việt Nam — từ biểu thuế Thu nhập cá nhân 5 bậc mới, mức giảm trừ gia cảnh 15,5 triệu đồng, quy định bảo hiểm xã hội (Luật BHXH 2024), biểu giá điện sinh hoạt 5 bậc của EVN áp dụng từ 01/11/2026, biểu phí sàn Shopee/TikTok Shop cho đến lệ phí trước bạ và biển số xe năm 2026.',
              'Unlike generic international calculators, every formula on Tính Nhanh VN follows current 2026 Vietnamese regulations — including the 5-bracket PIT schedule, 15.5M VND personal deduction, 2024 Social Insurance Law, EVN’s 5-tier electricity tariff (effective 01/11/2026), Shopee/TikTok Shop seller fees, and 2026 auto registration & license plate rules.'
            )}
          </li>
          <li>
            <strong>{tr('Diễn giải minh bạch từng bước:', 'Transparent Step-by-Step Breakdowns:')}</strong>{' '}
            {tr(
              'Thay vì chỉ trả về một con số cuối cùng, mỗi công cụ đều hiển thị Bảng diễn giải chi tiết từng bước, công thức áp dụng và 3 ví dụ thực tế giúp người dùng hiểu rõ bản chất và tự kiểm chứng kết quả.',
              'Instead of returning an opaque final number, every calculator presents a step-by-step calculation breakdown, formula reference, and 3 real-world worked examples so users can audit every line item.'
            )}
          </li>
          <li>
            <strong>{tr('Bảo mật tuyệt đối trên trình duyệt (100% Client-Side):', '100% Client-Side Browser Privacy:')}</strong>{' '}
            {tr(
              'Toàn bộ dữ liệu thu nhập, doanh thu, số tài khoản ngân hàng hay thông tin cá nhân bạn nhập vào đều được xử lý trực tiếp ngay trên thiết bị của bạn và không bao giờ lưu trữ trên máy chủ của chúng tôi.',
              'All salary, store revenue, bank account, and personal inputs execute strictly inside your own browser and are never stored on our servers.'
            )}
          </li>
          <li>
            <strong>{tr('Hỗ trợ song ngữ Việt – Anh (VI | EN):', 'Bilingual Vietnamese & English (VI | EN):')}</strong>{' '}
            {tr(
              'Giao diện thân thiện, tốc độ tải siêu nhanh trên cả điện thoại và máy tính, hỗ trợ chuyển đổi linh hoạt giữa Tiếng Việt và Tiếng Anh cho người dùng trong nước lẫn chuyên gia nước ngoài làm việc tại Việt Nam.',
              'Fast, mobile-friendly interface supporting instant switching between Vietnamese and English for both local users and expats working in Vietnam.'
            )}
          </li>
        </ul>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          {tr('2. Hệ Sinh Thái Công Cụ Tại Tính Nhanh VN', '2. The Tính Nhanh VN Tool Ecosystem')}
        </h2>
        <p>
          {tr(
            'Hiện tại, hệ thống cung cấp bộ công cụ chuyên sâu được phân thành 5 nhóm chủ đề chính:',
            'Our platform organizes specialized calculation and utility tools across 5 clear topical silos:'
          )}
        </p>
        <ul className="space-y-2.5 list-disc pl-5">
          <li>
            <strong>{tr('Lương, Thuế & Bảo Hiểm Xã Hội:', 'Salary, Tax & Social Insurance:')}</strong>{' '}
            {tr(
              'Tính lương Gross sang Net & Net sang Gross, thuế TNCN 5 bậc, giảm trừ gia cảnh và tính tiền rút BHXH 1 lần.',
              'Gross-to-Net & Net-to-Gross salary conversion, 5-bracket Personal Income Tax, and lump-sum BHXH payouts.'
            )}
          </li>
          <li>
            <strong>{tr('Sàn TMĐT & Nhập Hàng Kinh Doanh:', 'E-Commerce & China Imports:')}</strong>{' '}
            {tr(
              'Tính phí bán hàng Shopee, phí sàn TikTok Shop & hoa hồng Affiliate, giá vốn nhập hàng Taobao/1688 và chiết khấu khuyến mãi.',
              'Shopee & TikTok Shop seller fees with affiliate/ROAS, Taobao/1688 China import landed cost, and stacked voucher discounts.'
            )}
          </li>
          <li>
            <strong>{tr('Tài Chính Cá Nhân, Ô Tô & Bất Động Sản:', 'Personal Finance, Cars & Real Estate:')}</strong>{' '}
            {tr(
              'Tính lãi suất vay ngân hàng (dư nợ giảm dần / lãi phẳng), lãi suất kép, lãi tiết kiệm, giá lăn bánh ô tô 2026, thuế phí chuyển nhượng nhà đất và chi phí xây nhà theo m².',
              'Bank loan schedules, compound interest line charts, savings deposits, 2026 car on-the-road prices, property transfer taxes, and home construction estimates.'
            )}
          </li>
          <li>
            <strong>{tr('Học Tập & Sức Khỏe:', 'Education & Health:')}</strong>{' '}
            {tr(
              'Tính điểm xét tốt nghiệp THPT, điểm trung bình môn THCS/THPT & GPA Đại học hệ 4, chỉ số BMI chuẩn Châu Á – Thái Bình Dương và tính tuổi thai – ngày dự sinh.',
              'THPT graduation scores, Circular 22 subject averages & 4.0 University GPA, Asia-Pacific BMI, and pregnancy due-date milestones.'
            )}
          </li>
          <li>
            <strong>{tr('Tiện Ích Đời Sống & Văn Phòng Số:', 'Everyday & Digital Office Utilities:')}</strong>{' '}
            {tr(
              'Tính tiền điện sinh hoạt EVN 5 bậc, đổi ngày Dương lịch sang Âm lịch Việt Nam (UTC+7), tạo mã QR chuyển khoản ngân hàng VietQR, đọc số thành chữ tiếng Việt chuẩn hóa đơn, đếm số từ và tạo mật khẩu bảo mật.',
              'EVN 5-tier electricity bills, UTC+7 Solar-to-Lunar calendar, EMVCo VietQR payment cards, Vietnamese currency words, word counters, and Web Crypto passwords.'
            )}
          </li>
        </ul>
      </section>

      <section className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-6 space-y-3">
        <div className="flex items-center gap-2 text-emerald-800 font-bold">
          <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h2 className="text-lg">
            {tr('3. Cam Kết Chất Lượng & Cập Nhật Liên Tục', '3. Quality & Continuous Update Commitment')}
          </h2>
        </div>
        <p className="text-slate-700">
          {tr(
            'Đội ngũ biên tập và kỹ thuật của Tính Nhanh VN thường xuyên rà soát các thông tư, nghị định mới của Bộ Tài chính, Bộ Công Thương, Bộ GD&ĐT cũng như cập nhật biểu phí từ các sàn thương mại điện tử để đảm bảo công thức luôn giữ độ tin cậy cao nhất. Mọi phản hồi từ cộng đồng đều được tiếp nhận qua email ',
            'Our editorial and engineering team continuously reviews circulars and decrees from Vietnam’s ministries as well as marketplace fee announcements so every formula stays reliable. Community feedback sent to '
          )}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-blue-700 underline hover:text-blue-800"
          >
            {CONTACT_EMAIL}
          </a>
          {tr(' và kiểm tra trong vòng 24–48 giờ làm việc.', ' is reviewed within 24–48 business hours.')}
        </p>
        <p className="text-xs text-slate-600">
          {tr(
            'Xem thêm: ',
            'See also: '
          )}
          <AppLink to="/chinh-sach-bao-mat/" className="font-semibold text-blue-700 underline">
            {tr('Chính sách bảo mật', 'Privacy Policy')}
          </AppLink>
          {' · '}
          <AppLink to="/dieu-khoan-su-dung/" className="font-semibold text-blue-700 underline">
            {tr('Điều khoản sử dụng', 'Terms of Use')}
          </AppLink>
          {' · '}
          <AppLink to="/lien-he/" className="font-semibold text-blue-700 underline">
            {tr('Liên hệ & Góp ý', 'Contact Us')}
          </AppLink>
        </p>
      </section>
    </TrustPageShell>
  );
}

export function PrivacyPolicyPage() {
  const { tr } = useLanguage();

  return (
    <TrustPageShell
      routePath="/chinh-sach-bao-mat/"
      eyebrowVi="Chính sách bảo mật"
      eyebrowEn="Privacy Policy"
      h1Vi="Chính Sách Bảo Mật Dữ Liệu Người Dùng – Tính Nhanh VN"
      h1En="User Data Privacy Policy – Tính Nhanh VN"
      updatedDateVi="01/12/2026"
      updatedDateEn="December 1, 2026"
    >
      <p className="text-base leading-relaxed text-slate-700">
        {tr(
          'Tại Tính Nhanh VN (',
          'At Tính Nhanh VN ('
        )}
        <a
          href={SITE_URL_WITH_SLASH}
          className="font-mono text-sm font-semibold text-blue-700 underline hover:text-blue-800"
        >
          {SITE_URL_WITH_SLASH}
        </a>
        {tr(
          '), chúng tôi tôn trọng tuyệt đối quyền riêng tư và sự an toàn dữ liệu tài chính của bạn. Chính sách bảo mật này giải thích cách chúng tôi xử lý thông tin khi bạn truy cập và sử dụng các công cụ tính toán trực tuyến trên hệ thống.',
          '), we deeply respect your privacy and the security of your financial data. This Privacy Policy explains how information is handled when you visit and use our online calculators and utilities.'
        )}
      </p>

      <section className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-6 space-y-3">
        <div className="flex items-center gap-2 text-emerald-800 font-bold">
          <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h2 className="text-base sm:text-lg">
            {tr(
              '1. Nguyên Tắc Xử Lý Dữ Liệu Trực Tiếp Trên Trình Duyệt (Client-Side)',
              '1. 100% Client-Side Browser Processing'
            )}
          </h2>
        </div>
        <ul className="space-y-2.5 list-disc pl-5 text-slate-700">
          <li>
            <strong>{tr('Không lưu trữ dữ liệu nhập vào:', 'No Input Storage:')}</strong>{' '}
            {tr(
              'Toàn bộ các phép tính trên Tính Nhanh VN (bao gồm mức lương Gross/Net, thuế TNCN, số người phụ thuộc, doanh thu bán hàng Shopee/TikTok Shop, số tài khoản tạo mã VietQR, ngày sinh hay chỉ số sức khỏe BMI) đều được thực thi 100% trực tiếp trên trình duyệt web của thiết bị bạn đang sử dụng (JavaScript Client-Side).',
              'Every calculation on Tính Nhanh VN (including Gross/Net salary, PIT, dependents, Shopee/TikTok Shop revenue, VietQR bank account numbers, birthdates, and BMI metrics) runs 100% locally in your browser via client-side JavaScript.'
            )}
          </li>
          <li>
            <strong>{tr('Không gửi về máy chủ:', 'Never Sent to Our Servers:')}</strong>{' '}
            {tr(
              'Các con số tài chính và thông tin cá nhân bạn nhập vào biểu mẫu tính toán không bao giờ được gửi, lưu trữ hoặc ghi nhận trên cơ sở dữ liệu máy chủ của chúng tôi. Khi bạn tải lại trang hoặc nhấn nút "Đặt lại", dữ liệu sẽ tự động xóa khỏi bộ nhớ tạm của trình duyệt.',
              'Financial figures and personal inputs entered into calculators are never transmitted to or stored on our servers. Reloading the page or clicking "Reset" clears temporary browser memory immediately.'
            )}
          </li>
          <li>
            <strong>{tr('Không yêu cầu đăng ký tài khoản:', 'No Account Registration Required:')}</strong>{' '}
            {tr(
              'Bạn có thể sử dụng miễn phí toàn bộ công cụ mà không cần cung cấp họ tên, số điện thoại, email hay mật khẩu.',
              'You can use every tool completely free without providing a name, phone number, email, or password.'
            )}
          </li>
        </ul>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
        <h2 className="text-lg font-bold text-slate-900">
          {tr('2. Dữ Liệu Kỹ Thuật & Bộ Nhớ Cục Bộ (localStorage)', '2. Technical Data & Browser Local Storage (localStorage)')}
        </h2>
        <p>
          {tr(
            'Để nâng cao trải nghiệm sử dụng, trình duyệt của bạn có thể lưu trữ một số tùy chọn giao diện cơ bản trong bộ nhớ cục bộ (localStorage), chẳng hạn như ngôn ngữ hiển thị bạn đã chọn (Tiếng Việt VI hoặc Tiếng Anh EN), chế độ giao diện Sáng/Tối và danh sách 3 công cụ bạn vừa mở gần nhất. Bạn có thể xóa dữ liệu này bất cứ lúc nào thông qua phần cài đặt lịch sử/bộ nhớ đệm của trình duyệt.',
            'To improve usability, your browser stores lightweight interface preferences in localStorage—such as selected language (VI / EN), Light/Dark theme, and your 3 most recently visited tools. You may clear this anytime via browser settings.'
          )}
        </p>
        <p>
          {tr(
            'Máy chủ web có thể ghi nhận nhật ký truy cập kỹ thuật tiêu chuẩn (địa chỉ IP ẩn danh, loại trình duyệt, thời gian phản hồi trang) nhằm mục đích bảo mật hệ thống, chống tấn công từ chối dịch vụ (DDoS) và duy trì tốc độ tải trang ổn định.',
            'Standard web server access logs (anonymized IP, user agent, response latency) may be recorded solely for infrastructure security, DDoS mitigation, and performance stability.'
          )}
        </p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
        <div className="flex items-center gap-2 text-slate-900 font-bold">
          <Cookie className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
          <h2 className="text-lg">
            {tr('3. Cookie & Dịch Vụ Quảng Cáo Google AdSense', '3. Cookies & Google AdSense Advertising')}
          </h2>
        </div>
        <p>
          {tr(
            'Tính Nhanh VN sử dụng dịch vụ quảng cáo của bên thứ ba (Google AdSense) để duy trì hoạt động miễn phí cho cộng đồng:',
            'Tính Nhanh VN uses Google AdSense, a third-party advertising service, to keep all tools free for everyone:'
          )}
        </p>
        <ul className="space-y-2.5 list-disc pl-5">
          <li>
            <strong>{tr('Cookie của bên thứ ba (Google & Đối tác):', 'Third-Party Cookies (Google & Partners):')}</strong>{' '}
            {tr(
              'Google và các đối tác quảng cáo sử dụng cookie (bao gồm cookie DoubleClick / DART) để phân phát quảng cáo dựa trên lượt truy cập trước đây của người dùng vào trang web này hoặc các trang web khác trên Internet.',
              'Google and third-party ad partners use cookies (including DoubleClick / DART cookies) to serve ads based on a user’s prior visits to this website or other websites on the Internet.'
            )}
          </li>
          <li>
            <strong>{tr('Quảng cáo được cá nhân hóa & Không cá nhân hóa:', 'Personalized & Non-Personalized Ads:')}</strong>{' '}
            {tr(
              'Việc sử dụng cookie quảng cáo cho phép Google và các đối tác hiển thị những quảng cáo phù hợp hơn với nhu cầu của người dùng, hoặc hiển thị quảng cáo không cá nhân hóa theo ngữ cảnh trang khi bạn từ chối cá nhân hóa.',
              'Advertising cookies allow Google and its partners to show personalized ads tailored to user interests, or contextual non-personalized ads when personalization is disabled.'
            )}
          </li>
          <li>
            <strong>{tr('Quyền từ chối (Opt-out):', 'Opt-Out Controls:')}</strong>{' '}
            {tr(
              'Bạn có thể tắt tính năng quảng cáo được cá nhân hóa bất cứ lúc nào bằng cách truy cập trang ',
              'You can opt out of personalized advertising at any time by visiting '
            )}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 underline hover:text-blue-800"
            >
              {tr('Cài đặt Quảng cáo của Google (Google Ads Settings)', 'Google Ads Settings (adssettings.google.com)')}
            </a>
            {tr(' hoặc tìm hiểu tùy chọn từ chối cookie bên thứ ba tại ', ' or manage third-party vendor choices at ')}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 underline hover:text-blue-800"
            >
              www.aboutads.info
            </a>
            {tr(', cũng như quản lý tùy chọn cookie trực tiếp trong trình duyệt của bạn.', ', or directly via your browser cookie settings.')}
          </li>
        </ul>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-2.5">
        <h2 className="text-lg font-bold text-slate-900">
          {tr('4. Công Cụ Đo Lường Hiệu Năng Truy Cập', '4. Anonymous Traffic & Performance Analytics')}
        </h2>
        <p>
          {tr(
            'Chúng tôi có thể sử dụng các công cụ phân tích lưu lượng truy cập ẩn danh (như Google Analytics / Google Search Console) để thống kê tổng số lượt truy cập và mức độ phổ biến của từng công cụ tính toán, qua đó cải thiện giao diện trên điện thoại và máy tính. Các báo cáo này chỉ phản ánh dữ liệu tổng hợp, không định danh cá nhân từng người dùng.',
            'We may use aggregated analytics tools (such as Google Analytics / Google Search Console) to measure overall page visits and tool usefulness so we can improve mobile and desktop usability. Reports are strictly aggregated and do not personally identify individual users.'
          )}
        </p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-2.5">
        <h2 className="text-lg font-bold text-slate-900">
          {tr('5. Liên Kết Đến Trang Web Bên Thứ Ba', '5. Links to Third-Party Websites')}
        </h2>
        <p>
          {tr(
            'Website có thể chứa liên kết tham chiếu đến cổng thông tin văn bản pháp luật nhà nước, ngân hàng hoặc các nguồn tài liệu chính thức. Chúng tôi không chịu trách nhiệm về nội dung hoặc chính sách bảo mật của các trang web bên ngoài này.',
            'This website may link to government legal portals, banks, or official documentation. We are not responsible for the content or privacy practices of external third-party websites.'
          )}
        </p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-2.5">
        <h2 className="text-lg font-bold text-slate-900">
          {tr('6. Thay Đổi Chính Sách & Liên Hệ', '6. Policy Updates & Contact')}
        </h2>
        <p>
          {tr(
            'Chính sách bảo mật này có thể được cập nhật định kỳ để phù hợp với các tiêu chuẩn kỹ thuật và quy định pháp luật hiện hành. Nếu có bất kỳ câu hỏi nào liên quan đến quyền riêng tư, vui lòng liên hệ với chúng tôi qua ',
            'This Privacy Policy may be updated periodically to stay aligned with technical standards and applicable regulations. For any privacy questions, please reach out via our '
          )}
          <AppLink to="/lien-he/" className="font-semibold text-blue-700 underline">
            {tr('trang Liên hệ', 'Contact page')}
          </AppLink>
          {tr(' hoặc gửi email tới ', ' or email ')}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-blue-700 underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </TrustPageShell>
  );
}

export function TermsOfUsePage() {
  const { tr } = useLanguage();

  return (
    <TrustPageShell
      routePath="/dieu-khoan-su-dung/"
      eyebrowVi="Điều khoản sử dụng"
      eyebrowEn="Terms of Use"
      h1Vi="Điều Khoản Sử Dụng & Miễn Trừ Trách Nhiệm – Tính Nhanh VN"
      h1En="Terms of Use & Legal Disclaimer – Tính Nhanh VN"
      updatedDateVi="01/12/2026"
      updatedDateEn="December 1, 2026"
    >
      <p className="text-base leading-relaxed text-slate-700">
        {tr('Chào mừng bạn đến với Tính Nhanh VN (', 'Welcome to Tính Nhanh VN (')}
        <a
          href={SITE_URL_WITH_SLASH}
          className="font-mono text-sm font-semibold text-blue-700 underline hover:text-blue-800"
        >
          {SITE_URL_WITH_SLASH}
        </a>
        {tr(
          '). Khi truy cập và sử dụng các công cụ tính toán trực tuyến trên website này, bạn đồng ý tuân thủ các điều khoản và điều kiện dưới đây.',
          '). By accessing and using the online calculators and utilities on this website, you agree to the following terms and conditions.'
        )}
      </p>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
        <div className="flex items-center gap-2 text-slate-900 font-bold">
          <FileText className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
          <h2 className="text-lg">
            {tr('1. Mục Đích Cung Cấp Công Cụ', '1. Purpose of Tools')}
          </h2>
        </div>
        <p>
          {tr(
            'Tính Nhanh VN cung cấp miễn phí các công cụ tính toán, quy đổi và tiện ích văn phòng phục vụ nhu cầu tra cứu, ước tính và lập kế hoạch cá nhân, học tập và kinh doanh tại Việt Nam (như tính lương Gross – Net, thuế TNCN, BHXH 1 lần, phí sàn TMĐT, tiền điện sinh hoạt, lịch Âm Dương, điểm thi và chỉ số BMI).',
            'Tính Nhanh VN provides free calculators, converters, and office utilities for quick lookup, estimation, and planning in Vietnam (including Gross–Net salary, PIT, BHXH lump-sum, e-commerce fees, electricity bills, Lunar calendar, exam scores, and BMI).'
          )}
        </p>
        <p className="font-medium text-slate-800">
          {tr(
            'Mọi kết quả hiển thị trên website chỉ mang tính chất tham khảo và hỗ trợ ước tính nhanh.',
            'All results displayed on this website are for informational reference and rapid estimation only.'
          )}
        </p>
      </section>

      <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-6 space-y-3">
        <h2 className="text-lg font-bold text-amber-950">
          {tr('2. Miễn Trừ Trách Nhiệm Pháp Lý, Tài Chính & Y Tế', '2. Legal, Financial & Medical Disclaimer')}
        </h2>
        <ul className="space-y-3 list-disc pl-5 text-slate-800">
          <li>
            <strong>{tr('Về thuế, bảo hiểm và pháp lý:', 'Tax, Insurance & Legal Matters:')}</strong>{' '}
            {tr(
              'Dù đội ngũ phát triển luôn nỗ lực cập nhật công thức bám sát các văn bản quy phạm pháp luật Việt Nam hiện hành trong năm 2026 (như biểu thuế TNCN 5 bậc, Luật BHXH 2024, biểu giá điện bậc thang EVN, lệ phí trước bạ và biểu phí công chứng), kết quả tính toán tự động không thay thế cho thông báo quyết toán chính thức của Cơ quan Thuế, Cơ quan Bảo hiểm xã hội (BHXH), Ngân hàng, Điện lực hoặc ý kiến tư vấn của luật sư/kế toán chuyên nghiệp.',
              'While we strive to keep all formulas aligned with 2026 Vietnamese legislation (5-bracket PIT, 2024 BHXH Law, EVN tiered electricity tariffs, vehicle/property taxes, and notary schedules), automated estimates never replace official tax assessments, BHXH notices, bank statements, or licensed legal/accounting advice.'
            )}
          </li>
          <li>
            <strong>{tr('Về phí sàn thương mại điện tử:', 'E-Commerce Marketplace Fees:')}</strong>{' '}
            {tr(
              'Biểu phí Shopee, TikTok Shop và tỷ giá quy đổi nhập hàng có thể thay đổi theo từng chương trình khuyến mãi, ngành hàng chi tiết hoặc chính sách riêng của từng gian hàng. Người bán nên đối chiếu lại trên kênh quản lý người bán chính thức trước khi chốt giá bán hàng loạt.',
              'Shopee, TikTok Shop fee schedules, and China import exchange rates may vary by campaign, sub-category, or seller tier. Always confirm current rates inside your official Seller Center before bulk pricing.'
            )}
          </li>
          <li>
            <strong>{tr('Về sức khỏe và thai kỳ:', 'Health & Pregnancy Tools:')}</strong>{' '}
            {tr(
              'Các công cụ như Tính chỉ số BMI và Tính tuổi thai – ngày dự sinh chỉ phục vụ mục đích theo dõi sức khỏe phổ thông, không thay thế cho chẩn đoán, chỉ định hoặc tư vấn chuyên môn của bác sĩ và cơ sở y tế.',
              'BMI and pregnancy due-date calculators are intended solely for general wellness tracking and do not replace medical diagnosis, ultrasound exams, or professional physician advice.'
            )}
          </li>
        </ul>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
        <h2 className="text-lg font-bold text-slate-900">
          {tr('3. Quyền Sở Hữu Trí Tuệ', '3. Intellectual Property')}
        </h2>
        <p>
          {tr(
            'Toàn bộ mã nguồn giao diện, thuật toán tính toán, cấu trúc nội dung hướng dẫn, ví dụ minh họa và thiết kế trên Tính Nhanh VN thuộc quyền sở hữu của đội ngũ phát triển website.',
            'All UI source code, calculation engines, instructional guides, worked examples, and design assets on Tính Nhanh VN belong to the website’s development team.'
          )}
        </p>
        <p>
          {tr(
            'Bạn được phép sử dụng miễn phí các công cụ cho mục đích cá nhân và công việc, trích dẫn kết quả tính toán kèm nguồn Tính Nhanh VN, nhưng nghiêm cấm hành vi sao chép hàng loạt mã nguồn, cào dữ liệu tự động (scraping) hoặc nhân bản toàn bộ website dưới tên miền khác khi chưa có sự đồng ý bằng văn bản.',
            'You may freely use our tools for personal or business reference and cite Tính Nhanh VN as a source, but bulk copying of source code, automated scraping, or cloning the website under another domain without written consent is prohibited.'
          )}
        </p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-2.5">
        <h2 className="text-lg font-bold text-slate-900">
          {tr('4. Quy Tắc Sử Dụng Hợp Lệ', '4. Acceptable Use')}
        </h2>
        <p>
          {tr(
            'Người dùng cam kết không sử dụng website vào các mục đích vi phạm pháp luật, không thực hiện các hành vi tấn công mạng, gửi yêu cầu tự động gây quá tải máy chủ hoặc can thiệp trái phép vào hệ thống hiển thị quảng cáo.',
            'Users agree not to use this website for unlawful purposes, launch cyberattacks, send abusive automated traffic, or interfere with advertisement delivery systems.'
          )}
        </p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-2.5">
        <h2 className="text-lg font-bold text-slate-900">
          {tr('5. Cập Nhật Điều Khoản', '5. Changes to Terms')}
        </h2>
        <p>
          {tr(
            'Chúng tôi có quyền điều chỉnh, bổ sung hoặc nâng cấp tính năng các công cụ và nội dung điều khoản sử dụng bất cứ lúc nào mà không cần thông báo trước. Phiên bản cập nhật sẽ có hiệu lực ngay khi được đăng tải công khai trên trang này.',
            'We reserve the right to update, enhance, or revise tool features and these Terms of Use at any time without prior notice. Revised terms take effect immediately upon publication on this page.'
          )}
        </p>
      </section>
    </TrustPageShell>
  );
}

const CONTACT_TOPICS = [
  {
    value: 'formula_update',
    labelVi: 'Góp ý / Cập nhật công thức',
    labelEn: 'Feedback / Formula Update',
  },
  {
    value: 'bug_report',
    labelVi: 'Báo lỗi kỹ thuật',
    labelEn: 'Technical Bug Report',
  },
  {
    value: 'new_tool',
    labelVi: 'Đề xuất công cụ mới',
    labelEn: 'Request a New Calculator',
  },
  {
    value: 'partnership',
    labelVi: 'Hợp tác & Quảng cáo',
    labelEn: 'Partnership & Advertising',
  },
  {
    value: 'other',
    labelVi: 'Khác',
    labelEn: 'Other',
  },
] as const;

export function ContactPage() {
  const { lang, tr } = useLanguage();
  const calculators = useMemo(() => getLocalizedAllCalculators(lang), [lang]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>('formula_update');
  const [relatedTool, setRelatedTool] = useState<string>('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedTopicLabel = useMemo(() => {
    const found = CONTACT_TOPICS.find((item) => item.value === topic) ?? CONTACT_TOPICS[0];
    return lang === 'en' ? found.labelEn : found.labelVi;
  }, [topic, lang]);

  const mailtoHref = useMemo(() => {
    const subject = `[Tính Nhanh VN] ${selectedTopicLabel}${relatedTool ? ` - ${relatedTool}` : ''}`;
    const bodyLines = [
      name.trim() ? `${lang === 'en' ? 'Name' : 'Họ và tên'}: ${name.trim()}` : '',
      email.trim() ? `${lang === 'en' ? 'Reply Email' : 'Email phản hồi'}: ${email.trim()}` : '',
      relatedTool ? `${lang === 'en' ? 'Related Tool' : 'Công cụ liên quan'}: ${relatedTool}` : '',
      '',
      message.trim(),
    ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  }, [selectedTopicLabel, relatedTool, name, email, message, lang]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <TrustPageShell
      routePath="/lien-he/"
      eyebrowVi="Liên hệ & Góp ý"
      eyebrowEn="Contact & Feedback"
      h1Vi="Liên Hệ & Góp Ý Cập Nhật Công Thức – Tính Nhanh VN"
      h1En="Contact Us & Formula Update Feedback – Tính Nhanh VN"
    >
      <p className="text-base leading-relaxed text-slate-700">
        {tr(
          'Đội ngũ phát triển Tính Nhanh VN luôn trân trọng mọi ý kiến đóng góp, báo cáo sai số công thức, đề xuất bổ sung công cụ tính toán mới hoặc trao đổi hợp tác từ người dùng. Sự phản hồi của bạn là cơ sở quan trọng giúp chúng tôi hoàn thiện hệ thống ngày một chính xác và hữu ích hơn.',
          'The Tính Nhanh VN team welcomes your feedback, formula update reports, new calculator suggestions, and partnership inquiries. Community input helps keep every tool accurate and practical.'
        )}
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold">
              <Mail className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
              <h2 className="text-base">
                {tr('1. Các Kênh Liên Hệ Chính Thức', '1. Official Contact Channels')}
              </h2>
            </div>
            <div className="space-y-2.5 text-sm text-slate-600">
              <p>
                <strong className="text-slate-900">
                  {tr('Giám đốc điều hành (CEO):', 'Name of CEO:')}
                </strong>{' '}
                <span className="font-semibold text-slate-900">{CEO_NAME}</span>
              </p>
              <p>
                <strong className="text-slate-900">
                  {tr('Website chính thức:', 'Official Website:')}
                </strong>{' '}
                <a
                  href={SITE_URL_WITH_SLASH}
                  className="font-mono font-semibold text-blue-700 underline hover:text-blue-800 break-all"
                >
                  {SITE_URL_WITH_SLASH}
                </a>
              </p>
              <p>
                <strong className="text-slate-900">
                  {tr('Email hỗ trợ & góp ý kỹ thuật:', 'Support & Technical Email:')}
                </strong>{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-mono font-semibold text-blue-700 underline hover:text-blue-800 break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
              <p>
                <strong className="text-slate-900">
                  {tr('Thời gian phản hồi dự kiến:', 'Expected Response Time:')}
                </strong>{' '}
                {tr(
                  'Trong vòng 24 – 48 giờ (từ Thứ Hai đến Thứ Bảy, trừ ngày lễ Tết).',
                  'Within 24 – 48 hours (Monday to Saturday, excluding public holidays).'
                )}
              </p>
              <p>
                <strong className="text-slate-900">
                  {tr('Ngôn ngữ hỗ trợ:', 'Supported Languages:')}
                </strong>{' '}
                {tr('Tiếng Việt & Tiếng Anh (Vietnamese / English).', 'Vietnamese & English.')}
              </p>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              {tr('2. Những Nội Dung Bạn Có Thể Gửi Cho Chúng Tôi', '2. What You Can Send Us')}
            </h2>
            <ul className="space-y-2.5 list-disc pl-5 text-xs sm:text-sm text-slate-600">
              <li>
                <strong className="text-slate-800">
                  {tr('Báo lỗi hoặc cập nhật quy định mới:', 'Formula or Statutory Updates:')}
                </strong>{' '}
                {tr(
                  'Thông báo nếu bạn phát hiện thay đổi mới về biểu phí sàn Shopee/TikTok Shop, mức lương tối thiểu vùng, tỷ giá tham chiếu hoặc văn bản pháp luật liên quan.',
                  'Let us know about changes to Shopee/TikTok Shop fees, regional minimum wages, reference rates, or Vietnamese tax regulations.'
                )}
              </li>
              <li>
                <strong className="text-slate-800">
                  {tr('Đề xuất công cụ mới:', 'New Tool Requests:')}
                </strong>{' '}
                {tr(
                  'Gửi yêu cầu về một công cụ tính toán hoặc tiện ích quy đổi mà bạn thường xuyên cần dùng trong công việc, học tập hoặc đời sống.',
                  'Suggest a calculator or everyday converter you frequently need for work, study, or personal finance.'
                )}
              </li>
              <li>
                <strong className="text-slate-800">
                  {tr('Phản hồi trải nghiệm giao diện:', 'UX & Mobile Feedback:')}
                </strong>{' '}
                {tr(
                  'Góp ý về lỗi hiển thị trên thiết bị di động, trình duyệt hoặc đề xuất cải thiện tính năng xuất kết quả.',
                  'Report layout issues on mobile devices/browsers or suggest improvements to result exports.'
                )}
              </li>
            </ul>
          </section>
        </div>

        {/* Right Interactive Contact Form */}
        <div className="lg:col-span-7">
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-bold text-slate-900">
              {tr('3. Biểu Mẫu Gửi Tin Nhắn Nhanh', '3. Quick Feedback Form')}
            </h2>

            {submitted ? (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 space-y-4">
                <div className="flex items-center gap-2 text-emerald-800 font-bold">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>
                    {tr(
                      'Đã chuẩn bị nội dung phản hồi của bạn!',
                      'Your feedback message is ready to send!'
                    )}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {tr(
                    `Cảm ơn bạn đã đóng góp cho Tính Nhanh VN. Vì website vận hành tĩnh hoàn toàn phía trình duyệt để bảo vệ quyền riêng tư, vui lòng nhấn nút bên dưới để mở ứng dụng email mặc định gửi thẳng tới ${CONTACT_EMAIL}.`,
                    `Thank you for contributing to Tính Nhanh VN. Because our site runs statically for maximum privacy, click the button below to open your email app with your pre-filled message addressed to ${CONTACT_EMAIL}.`
                  )}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[48px] sm:min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
                  >
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{tr(`Mở Email gửi tới ${CONTACT_EMAIL}`, `Open Email to ${CONTACT_EMAIL}`)}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {tr('Soạn tin nhắn khác', 'Write another message')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                      {tr('Họ và tên (Tùy chọn)', 'Full Name (Optional)')}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={tr('Nhập tên của bạn', 'Enter your name')}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                      {tr('Email nhận phản hồi', 'Reply Email')}{' '}
                      <span className="text-rose-600" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tenban@gmail.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-semibold text-slate-700">
                      {tr('Chủ đề liên hệ', 'Subject / Topic')}
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    >
                      {CONTACT_TOPICS.map((item) => (
                        <option key={item.value} value={item.value}>
                          {lang === 'en' ? item.labelEn : item.labelVi}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-tool" className="block text-xs font-semibold text-slate-700">
                      {tr('Công cụ liên quan (Tùy chọn)', 'Related Tool (Optional)')}
                    </label>
                    <select
                      id="contact-tool"
                      value={relatedTool}
                      onChange={(e) => setRelatedTool(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    >
                      <option value="">
                        {tr('— Chọn công cụ (nếu có) —', '— Select a tool (optional) —')}
                      </option>
                      {calculators.map((calc) => (
                        <option key={calc.slug} value={calc.shortTitle}>
                          {calc.shortTitle}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                    {tr('Nội dung chi tiết', 'Detailed Message')}{' '}
                    <span className="text-rose-600" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={tr(
                      'Mô tả cụ thể yêu cầu, số liệu đầu vào hoặc đường dẫn văn bản quy định cần cập nhật...',
                      'Describe your request, calculation inputs, or link to an updated regulation...'
                    )}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] sm:min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{tr('Gửi phản hồi ngay', 'Send Feedback Now')}</span>
                  </button>

                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{tr('Gửi qua ứng dụng Email', 'Open Email App')}</span>
                  </a>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </TrustPageShell>
  );
}
