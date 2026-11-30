import type { CalculatorMetaEnPatch } from './calculatorsMetaEn';

export const CALCULATORS_META_EN_PART_3: Record<string, CalculatorMetaEnPatch> = {
  '/tao-ma-qr-ngan-hang/': {
    title: 'Free Vietnam Bank Transfer QR Code Generator (VietQR)',
    shortTitle: 'VietQR Bank Transfer QR Generator',
    cardSummary:
      'Generate EMVCo / NAPAS 247 VietQR payment codes for top 10 Vietnamese banks with optional preset amount, transfer note, and downloadable PNG card.',
    seoTitle: 'Free VietQR Bank Transfer QR Generator – Download NAPAS PNG',
    seoDescription:
      'Create scannable EMVCo / NAPAS 247 VietQR transfer QR codes for Vietcombank, Techcombank, MB Bank, BIDV, VietinBank, ACB & more directly in your browser.',
    regulationNote: 'EMVCo / NAPAS 247 Standard (QRIBFTTA) · 100% Client-Side Generation',
    formulaPoints: [
      {
        label: 'EMVCo & NAPAS 247 TLV Structure (QRIBFTTA)',
        detail:
          'Encodes Tag 38 with NAPAS GUID A000000727, official 6-digit bank BIN (e.g., Vietcombank 970436, MB Bank 970422), account number, and currency code 704 (VND).',
      },
      {
        label: 'Static QR (11) vs. Dynamic QR (12)',
        detail:
          'Leave amount and note blank to generate a reusable Static QR (Tag 01 = 11) for retail counters, or fill them in to create a Dynamic QR (Tag 01 = 12) for exact order totals.',
      },
      {
        label: 'CRC-16/CCITT-FALSE Checksum Verification',
        detail:
          'Appends a standard 4-character CRC-16 checksum (polynomial 0x1021) under Tag 63 so every Vietnamese banking app validates the QR payload immediately.',
      },
      {
        label: 'Private Browser-Only Canvas Rendering',
        detail:
          'Both the EMVCo payload and the printable PNG payment card are generated locally in your browser without sending bank account details to any server.',
      },
    ],
    legalNotes: [
      'Always test-scan the generated QR code with your banking app to verify the recipient name before printing or sharing.',
      'Transfer notes are automatically stripped of accents (up to 50 ASCII characters) for universal NAPAS 247 compatibility.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Countertop Static QR for a Coffee Shop',
        scenario: 'Store owner uses MB Bank (970422) without a preset amount so customers enter each bill manually.',
        calculationSummary: 'Select MB Bank, enter account number & holder name, leave amount empty, pick Store Counter template.',
        resultHighlight: 'Outputs a Static VietQR (Tag 01=11) PNG card ready to print and display at checkout.',
      },
      {
        title: 'Example 2: Exact Invoice Payment QR (450,000 VND)',
        scenario: 'Online seller collects 450,000 VND via Vietcombank (970436) with memo "THANH TOAN DON 8821".',
        calculationSummary: 'Encodes Tag 54 = 450000 and Tag 62.08 = THANH TOAN DON 8821 plus CRC-16.',
        resultHighlight: 'Buyers scan and confirm immediately with zero typing errors.',
        relatedLink: { label: 'Calculate 2026 Shopee Seller Fees', slug: '/tinh-phi-ban-hang-shopee/' },
      },
      {
        title: 'Example 3: Splitting a Group Dinner Bill via Techcombank',
        scenario: 'Each friend transfers 185,000 VND to Techcombank (970407) with note "CHIA TIEN AN TOI".',
        calculationSummary: 'Generate the Dynamic QR and share the downloaded PNG straight into a Zalo group.',
        resultHighlight: 'Everyone pays the exact split in seconds without copying account digits.',
      },
    ],
    faqs: [
      {
        question: 'Does this VietQR code work with all Vietnamese banking apps?',
        answer:
          'Yes. It strictly follows the EMVCo / NAPAS 247 (QRIBFTTA + CRC-16) specification supported by VCB Digibank, Techcombank Mobile, MB, BIDV, VietinBank, ACB, VPBank, TPBank, and VietQR-compatible wallets.',
      },
      {
        question: 'Why isn’t the account holder name encoded inside the QR string?',
        answer:
          'Under NAPAS 247, the scanning bank app looks up the official account holder name live using the Bank BIN and Account Number. Your entered name is displayed on the downloadable PNG card for visual verification.',
      },
      {
        question: 'Is there any fee or usage limit?',
        answer:
          'No. You can generate unlimited static or dynamic VietQR codes and download high-resolution PNG cards completely free.',
      },
    ],
  },
  '/chuyen-chu-thuong-sang-chu-hoa/': {
    title: 'Vietnamese Case Converter & Diacritic Remover Online',
    shortTitle: 'Text Case & Diacritic Remover',
    cardSummary:
      'One-click Vietnamese text tools: UPPERCASE, lowercase, Title Case, Sentence case, remove accents (khong dau), clean extra spaces, and export .txt.',
    seoTitle: 'Vietnamese Case Converter & Remove Diacritics Online (Free)',
    seoDescription:
      'Convert Vietnamese text to UPPERCASE, lowercase, Title Case, Sentence case, strip Vietnamese accents (khong dau), and clean extra whitespace instantly.',
    regulationNote: 'Full Vietnamese Unicode Support (ă, â, đ, ê, ô, ơ, ư)',
    formulaPoints: [
      {
        label: 'Vietnamese Locale-Aware Case Conversion',
        detail:
          'Uses vi-VN Unicode rules to convert all accented vowels (ă, â, ê, ô, ơ, ư) and đ/Đ accurately without garbled characters.',
      },
      {
        label: 'Clean Vietnamese Diacritic Removal (khong dau)',
        detail:
          'Decomposes Unicode NFD marks and converts đ → d / Đ → D, ideal for bank transfer notes, URL slugs, CSV imports, and international forms.',
      },
      {
        label: 'Smart Title Case & Sentence Case',
        detail:
          'Standardizes ALL-CAPS name lists into proper Title Case or fixes accidentally typed Caps Lock paragraphs in one click.',
      },
      {
        label: 'Whitespace Cleanup & .txt Download',
        detail:
          'Removes duplicate spaces and messy line breaks copied from PDFs, with instant clipboard copy, Undo, and .txt file export.',
      },
    ],
    legalNotes: [
      'All text processing happens 100% locally in your browser — safe for contracts and confidential lists.',
      'Use Undo at any time to revert your latest transformation.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Formatting an ALL-CAPS Name List',
        scenario: 'Convert "NGUYỄN THỊ MINH ANH" copied from a spreadsheet into proper Title Case.',
        calculationSummary: 'Paste text and click "Title Case".',
        resultHighlight: 'Instant output: "Nguyễn Thị Minh Anh".',
      },
      {
        title: 'Example 2: Stripping Accents for Bank Notes or Slugs',
        scenario: 'Convert "Thanh toán hợp đồng xây dựng" into plain ASCII.',
        calculationSummary: 'Click "Remove Vietnamese Accents (khong dau)".',
        resultHighlight: 'Output: "Thanh toan hop dong xay dung" with đ cleanly mapped to d.',
        relatedLink: { label: 'Generate VietQR Bank Transfer Code', slug: '/tao-ma-qr-ngan-hang/' },
      },
      {
        title: 'Example 3: Cleaning Text Copied from a PDF',
        scenario: 'Text pasted from PDF contains double spaces and broken capitalization.',
        calculationSummary: 'Click "Clean Extra Spaces" followed by "Sentence case".',
        resultHighlight: 'Clean, properly punctuated text ready for Word or email.',
      },
    ],
    faqs: [
      {
        question: 'Does the accent remover correctly convert "đ" and "Đ"?',
        answer:
          'Yes. Alongside removing all Unicode combining marks, it explicitly converts lowercase đ to d and uppercase Đ to D.',
      },
      {
        question: 'Is there any text length limit?',
        answer:
          'No hard limit. Because processing runs locally in your browser, you can transform tens of thousands of characters instantaneously.',
      },
      {
        question: 'Can I download the transformed text as a file?',
        answer:
          'Yes. Click "Download .txt" to save the converted text straight to your device.',
      },
    ],
  },
  '/dem-so-tu-online/': {
    title: 'Vietnamese Word Counter, Character Counter & Keyword Density Tool',
    shortTitle: 'Word & Character Counter',
    cardSummary:
      'Count words, characters (with/without spaces), sentences, paragraphs, estimated reading time, and Top 5 Vietnamese keywords & 2-word phrases live.',
    seoTitle: 'Vietnamese Word & Character Counter + Keyword Density Online',
    seoDescription:
      'Real-time Vietnamese word counter, character count with/without spaces, sentence & paragraph metrics, reading time, and Top 5 keyword density analyzer.',
    regulationNote: 'Unicode Vietnamese Tokenization · Built for SEO & Academic Writing',
    formulaPoints: [
      {
        label: 'Unicode Word & Character Counting',
        detail:
          'Accurately counts Vietnamese accented words, numbers, and both total characters and characters excluding whitespace.',
      },
      {
        label: 'Sentence & Paragraph Structure Metrics',
        detail:
          'Detects sentence boundaries (., !, ?, …) and paragraph breaks to help check essay or social post formatting.',
      },
      {
        label: 'Reading & Speaking Time Estimates',
        detail:
          'Calculates silent reading duration at ~200 words/min and presentation speaking time at ~130 words/min.',
      },
      {
        label: 'Top 5 Single Words & 2-Word Phrases (Bigrams)',
        detail:
          'Tracks word frequency and keyword density (%) with optional Vietnamese stopword filtering — tailored for Vietnamese compound terms.',
      },
    ],
    legalNotes: [
      'Helpful length benchmarks: SEO Title (50–60 chars), Meta Description (120–160 chars), X/Threads post (280–500 chars).',
      'Your text stays strictly on your device and is never sent to a remote server.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Checking SEO Meta Description Length',
        scenario: 'Verify a page snippet fits within Google’s 160-character display window.',
        calculationSummary: 'Paste snippet and inspect "Characters (with spaces)".',
        resultHighlight: '148 characters — fits cleanly without search result truncation.',
      },
      {
        title: 'Example 2: Checking a 1,500-Word Academic Essay',
        scenario: 'Verify minimum word count and presentation time before submission.',
        calculationSummary: 'Counts Unicode tokens and estimates speaking time at 130 wpm.',
        resultHighlight: '1,560 words · ~7 min 48 sec reading · ~12 min presentation.',
        relatedLink: { label: 'Convert Text Case & Remove Accents', slug: '/chuyen-chu-thuong-sang-chu-hoa/' },
      },
      {
        title: 'Example 3: Auditing SEO Keyword Density',
        scenario: 'Paste a 1,000-word article with stopword filtering enabled.',
        calculationSummary: 'Inspect the Top 5 2-word phrases table to check repetition.',
        resultHighlight: 'Main phrase density sits at 2.1% — natural and safe from keyword stuffing.',
      },
    ],
    faqs: [
      {
        question: 'Does this word count match Microsoft Word and Google Docs?',
        answer:
          'Yes, closely. It tokenizes Unicode letters and digits across word boundaries just like standard desktop word processors.',
      },
      {
        question: 'Why show Top 5 2-word phrases in addition to single words?',
        answer:
          'Most meaningful Vietnamese concepts are 2-syllable compound words (e.g., "lãi suất", "ngân hàng"). Bigram analysis makes Vietnamese SEO auditing far more useful.',
      },
      {
        question: 'How is reading time estimated?',
        answer:
          'Reading time uses an average Vietnamese adult web reading speed of 200 words per minute.',
      },
    ],
  },
  '/tinh-tuoi-online/': {
    title: 'Exact Age, Vietnamese Zodiac (Con Giáp) & Cung Mệnh Calculator',
    shortTitle: 'Age, Zodiac & Cung Mệnh',
    cardSummary:
      'Compute exact age (years, months, days), total days lived, birthday countdown, Western zodiac, Lunar Can Chi & Con Giáp, Five Elements, and Bát Trạch Cung Mệnh.',
    seoTitle: 'Exact Age Calculator, Vietnamese Con Giáp & Cung Mệnh 2026',
    seoDescription:
      'Calculate exact age in years, months & days, days until next birthday, Western zodiac, Vietnamese Lunar Can Chi, Five Elements (Ngũ Hành), and Bát Trạch Cung Mệnh.',
    regulationNote: 'Vietnam UTC+7 Lunar Conversion · 60 Hoa Giáp & Bát Trạch',
    formulaPoints: [
      {
        label: 'Exact Calendar Age & Birthday Countdown',
        detail:
          'Handles variable month lengths and leap years accurately to return exact years, months, days, total days lived, and days remaining until your next birthday.',
      },
      {
        label: 'Accurate Lunar Year & Can Chi Around Tết',
        detail:
          'Converts your solar birth date to Vietnamese Lunar Calendar (UTC+7) first so births in January/early February before Tết match the true Lunar zodiac year.',
      },
      {
        label: 'Five Elements (Ngũ Hành Nạp Âm)',
        detail:
          'Maps your Lunar Can Chi year to the exact 60-year Nạp Âm element (Metal, Wood, Water, Fire, Earth).',
      },
      {
        label: 'Gender-Specific Bát Trạch Cung Mệnh (Kua)',
        detail:
          'Calculates the traditional Male/Female Kua Palace (East vs. West Life Group) along with the 4 auspicious directions.',
      },
    ],
    legalNotes: [
      'Vietnamese "Tuổi mụ" (Lunar age) equals Current Lunar Year − Lunar Birth Year + 1.',
      'Five Elements and Bát Trạch outputs are provided for traditional cultural reference.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Born 15/08/1995 (Male)',
        scenario: 'Look up exact age, zodiac signs, Five Elements, and Bát Trạch Cung Mệnh.',
        calculationSummary: 'Lunar 20/07/1995 (Ất Hợi) → Mountain Peak Fire · Male Kua 5 maps to Kun (Khôn - Earth).',
        resultHighlight: 'Pig (Ất Hợi) · Fire Element · West Life Group (Khôn) · Leo.',
      },
      {
        title: 'Example 2: Born 20/01/1998 (Female) Before Tết',
        scenario: 'Solar Jan 20, 1998 falls before Lunar New Year (Jan 28, 1998).',
        calculationSummary: 'Lunar conversion resolves to 22/12/1997 (Đinh Sửu) instead of 1998.',
        resultHighlight: 'Accurate Ox (Đinh Sửu) · Stream Water Element · Aquarius.',
        relatedLink: { label: 'Open Solar to Lunar Calendar Converter', slug: '/doi-ngay-duong-sang-am/' },
      },
      {
        title: 'Example 3: Baby Born in 2026 (Bính Ngọ)',
        scenario: 'Parents check the element and zodiac for a child born 10/05/2026.',
        calculationSummary: 'Year Bính Ngọ 2026 maps to Celestial Water (Thiên Hà Thủy).',
        resultHighlight: 'Horse (Bính Ngọ) · Water Element · Taurus.',
      },
    ],
    faqs: [
      {
        question: 'Why do people born in January sometimes belong to the previous year’s animal sign?',
        answer:
          'Vietnamese zodiac years begin on Tết (Lunar New Year), which falls in late January or February. This tool converts your solar birth date to the Lunar calendar before calculating Can Chi.',
      },
      {
        question: 'How does Bát Trạch Cung Mệnh differ from the Five Elements birth sign?',
        answer:
          'The Nạp Âm Five Element is shared by everyone born in the same Lunar year, whereas Bát Trạch Cung Mệnh depends on both Lunar birth year and gender (Male/Female).',
      },
      {
        question: 'How is Vietnamese Lunar Age ("Tuổi mụ") calculated?',
        answer:
          'Traditionally a newborn starts at age 1 and gains a year each Lunar New Year: Lunar Age = Current Lunar Year − Birth Lunar Year + 1.',
      },
    ],
  },
  '/tinh-so-ngay-giua-hai-ngay/': {
    title: 'Date Difference & Working Days Calculator Online',
    shortTitle: 'Date Difference & Working Days',
    cardSummary:
      'Count exact calendar days, weeks, months, and business days (Mon–Fri) between two dates, or add/subtract N calendar or working days.',
    seoTitle: 'Date Difference & Working Days Calculator Online (2026)',
    seoDescription:
      'Calculate exact days, weeks, months, and business days (excluding weekends) between two dates, or add and subtract days from any start date.',
    regulationNote: '2 Modes: Date Span Counter & Add/Subtract Working Days',
    formulaPoints: [
      {
        label: 'UTC-Safe Calendar Day Counting',
        detail:
          'Computes exact day spans across leap years and month lengths without timezone or DST drift.',
      },
      {
        label: 'Business Days (Mon–Fri) vs. Weekend Breakdown',
        detail:
          'Automatically separates weekdays, Saturdays, and Sundays for project timelines, payroll, and contract deadlines.',
      },
      {
        label: 'Optional End-Date Inclusion (+1 Day)',
        detail:
          'Toggle inclusive counting when both the start and end dates count as full days (e.g., leave requests or warranty spans).',
      },
      {
        label: 'Add / Subtract Calendar or Business Days',
        detail:
          'Quickly find due dates 30, 45, 60, or N working days before or after any reference date.',
      },
    ],
    legalNotes: [
      'Working days exclude Saturdays and Sundays. Deduct applicable Vietnamese public holidays (Tết, Apr 30, Sep 2) manually if needed.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Working Days in Q1 2026 (Jan 1 – Mar 31)',
        scenario: 'HR checks total calendar days and Mon–Fri business days in Q1 (inclusive).',
        calculationSummary: '01/01/2026 to 31/03/2026 with "Include end date" enabled.',
        resultHighlight: '90 calendar days (12 weeks 6 days) · 64 weekdays · 26 weekend days.',
      },
      {
        title: 'Example 2: Contract Deadline 45 Working Days Ahead',
        scenario: 'Contract signed 02/03/2026 requires delivery within 45 business days.',
        calculationSummary: 'Switch to Add/Subtract mode → Add 45 days → Enable "Business days only".',
        resultHighlight: 'Exact due date: Monday, 04/05/2026 (63 calendar days).',
        relatedLink: { label: 'Calculate Bank Savings Deposit Interest', slug: '/tinh-lai-suat-tiet-kiem/' },
      },
      {
        title: 'Example 3: Countdown to Year-End 2026',
        scenario: 'Measure remaining days and working days before December 31, 2026.',
        calculationSummary: 'Select today as start date and 31/12/2026 as end date.',
        resultHighlight: 'Displays remaining calendar days, weeks, hours, and weekdays instantly.',
      },
    ],
    faqs: [
      {
        question: 'When should I enable "Include end date (+1 day)"?',
        answer:
          'Enable it for inclusive periods like paid leave or workdays (Monday to Wednesday = 3 days). Leave it off for hotel nights or bank deposit interest spans.',
      },
      {
        question: 'How does Add/Subtract Business Days work?',
        answer:
          'It steps forward or backward skipping every Saturday and Sunday until the exact number of weekdays is reached.',
      },
      {
        question: 'What if the end date is earlier than the start date?',
        answer:
          'The calculator automatically computes the absolute span and notes that the end date precedes the start date.',
      },
    ],
  },
  '/tinh-cong-suat-dieu-hoa/': {
    title: 'Air Conditioner BTU & HP Sizing Calculator by Room Area',
    shortTitle: 'AC BTU / HP Sizing Calculator',
    cardSummary:
      'Calculate exact cooling capacity (BTU/h) from room size, ceiling height, sun exposure, occupants & appliances, with HP tier recommendation and monthly kWh.',
    seoTitle: 'AC BTU & HP Sizing Calculator by Room Size & Monthly kWh (2026)',
    seoDescription:
      'Calculate required air conditioner BTU/h and HP (1 HP, 1.5 HP, 2 HP, 2.5 HP) by room area, ceiling height, west sun exposure, occupants, and estimated kWh/month.',
    regulationNote: '200 BTU/m³ Standard (600 BTU/m² at 3m ceiling) · Linked to EVN Electricity Bill',
    formulaPoints: [
      {
        label: 'Room Volume Baseline (200 BTU/m³)',
        detail:
          'Base BTU = Floor Area (m²) × Ceiling Height (m) × 200 BTU/m³ (equals 600 BTU/m² for standard 3.0m ceilings).',
      },
      {
        label: 'Sun Exposure & Heat Load Multiplier',
        detail:
          'Shaded rooms apply ×0.95; standard rooms ×1.0; west-facing, sunlit glass, or top-floor rooms apply ×1.2 to prevent under-sizing.',
      },
      {
        label: 'Occupants & Heat-Generating Appliances',
        detail:
          'Adds +600 BTU/h per extra person beyond 2 occupants and +500 BTU/h per heat-emitting device (PC, TV, fridge, kitchen gear).',
      },
      {
        label: 'HP Recommendation & Monthly kWh Estimate',
        detail:
          'Maps required BTU to standard Vietnam split AC sizes (1 HP = 9,000 BTU, 1.5 HP = 12,000, 2 HP = 18,000, 2.5 HP = 24,000) and estimates Inverter vs. standard kWh/month.',
      },
    ],
    legalNotes: [
      'Sizing slightly above your exact load helps Inverter compressors run efficiently at lower RPMs and last longer.',
      'Use the estimated monthly kWh directly in the EVN 5-Tier Electricity Calculator to forecast summer bills.',
    ],
    workedExamples: [
      {
        title: 'Example 1: 14 m² Shaded Bedroom (3.5m × 4m, 3m ceiling)',
        scenario: '2 sleepers, low sun exposure, Inverter unit running 8 hours/night.',
        calculationSummary: '42 m³ × 200 = 8,400 BTU × 0.95 = 7,980 BTU/h.',
        resultHighlight: 'Recommended: 1 HP (9,000 BTU) · Est. ~132 kWh/month.',
        relatedLink: { label: 'Estimate EVN 5-Tier Electricity Bill', slug: '/tinh-tien-dien-sinh-hoat/' },
      },
      {
        title: 'Example 2: 16 m² West-Facing Bedroom with PC',
        scenario: 'Intense afternoon sun, 2 occupants, 1 desktop computer.',
        calculationSummary: '48 m³ × 200 × 1.2 + 500 = 12,020 BTU/h.',
        resultHighlight: 'Recommended: 1.5 HP (12,000 BTU) to avoid compressor strain.',
      },
      {
        title: 'Example 3: 28 m² Family Living Room (3.2m ceiling)',
        scenario: '4 people, moderate sun, large TV.',
        calculationSummary: '89.6 m³ × 200 + 1,200 + 500 = 19,620 BTU/h.',
        resultHighlight: 'Recommended: 2.5 HP (24,000 BTU) for fast, even cooling.',
      },
    ],
    faqs: [
      {
        question: 'How many BTU is 1 HP?',
        answer:
          'In Vietnam residential AC sizing, 1 HP ≈ 9,000 BTU/h, 1.5 HP ≈ 12,000 BTU/h, 2 HP ≈ 18,000 BTU/h, and 2.5 HP ≈ 24,000 BTU/h.',
      },
      {
        question: 'Should a 15 m² room use 1 HP or 1.5 HP?',
        answer:
          'A shaded 15 m² room with a 3m ceiling works with 1 HP, but if it faces West, sits on the top floor, or hosts more than 2 people, upgrading to 1.5 HP cools faster and uses less power over time.',
      },
      {
        question: 'How much electricity does an Inverter AC save?',
        answer:
          'For continuous usage of 6–8+ hours per day in a properly sized room, Inverter models typically save 25%–35% electricity compared to non-Inverter units.',
      },
    ],
  },
  '/tinh-chi-phi-xay-nha/': {
    title: 'Vietnam Home Construction Cost Estimator by m² (2026)',
    shortTitle: 'Home Construction Cost 2026',
    cardSummary:
      'Estimate 2026 residential building budgets using standard Vietnamese converted area coefficients (Foundation 30–50%, Floors 100%, Roof 30–70%) and editable VND/m² rates.',
    seoTitle: 'Vietnam Home Construction Cost Estimator per m² (2026)',
    seoDescription:
      'Estimate 2026 Vietnam house construction budgets by plot area, floors, foundation type (30–50%), roof type (30–70%), and shell vs. turnkey VND/m² unit rates.',
    regulationNote: '2026 Vietnam Residential Contractor Area-Conversion Standards',
    formulaPoints: [
      {
        label: 'Foundation Area Conversion Coefficients',
        detail:
          'Single footing (Móng đơn) = 30%, Pile foundation (Móng cọc) = 40% (excluding pile driving), Strip foundation (Móng băng) = 50% of footprint area.',
      },
      {
        label: 'Main Structure Floor Area (100% per Floor)',
        detail:
          'Each full story (ground floor + upper stories) counts as 100% of floor area.',
      },
      {
        label: 'Roof Area Conversion Coefficients',
        detail:
          'Metal roof = 30%, Flat reinforced concrete roof = 50%, Thai or Japanese tiled roof = 70% of footprint area.',
      },
      {
        label: '2026 Shell vs. Turnkey Unit Rates (VND/m²)',
        detail:
          'Shell & finishing labor averages 3.4M–4.0M VND/m²; Standard Turnkey 5.8M–6.8M VND/m²; Premium Turnkey 7.2M–9.0M VND/m² (fully editable).',
      },
    ],
    legalNotes: [
      'Per-m² contractor estimates typically exclude deep pile driving, old-house demolition, loose furniture, and building permit fees.',
      'Set aside a 5%–10% contingency buffer for finishing material upgrades during construction.',
    ],
    workedExamples: [
      {
        title: 'Example 1: 2-Story Townhouse (80 m², Strip Foundation, Flat Roof)',
        scenario: 'Standard Turnkey package at 6,200,000 VND/m².',
        calculationSummary: 'Foundation 40 m² + 2 Floors 160 m² + Flat Roof 40 m² = 240 m² × 6.2M.',
        resultHighlight: 'Total estimated budget: 1,488,000,000 VND (~1.49B VND).',
        relatedLink: { label: 'Estimate Home Construction Bank Loan', slug: '/tinh-lai-suat-vay-ngan-hang/' },
      },
      {
        title: 'Example 2: Single-Story Thai-Roof House (100 m², Single Footing)',
        scenario: 'Shell & finishing labor package at 3,650,000 VND/m².',
        calculationSummary: 'Foundation 30 m² + 1 Floor 100 m² + Thai Roof 70 m² = 200 m² × 3.65M.',
        resultHighlight: 'Shell & labor estimate: 730,000,000 VND.',
      },
      {
        title: 'Example 3: 3-Story Urban Townhouse (60 m², Pile Foundation, Premium)',
        scenario: 'Premium Turnkey package at 7,800,000 VND/m².',
        calculationSummary: 'Foundation 24 m² + 3 Floors 180 m² + Flat Roof 30 m² = 234 m² × 7.8M.',
        resultHighlight: 'Total estimated budget: 1,825,200,000 VND (~1.83B VND).',
      },
    ],
    faqs: [
      {
        question: 'What does a Turnkey ("Trọn gói") construction package include?',
        answer:
          'It covers structural materials (rebar, cement, bricks, MEP rough-in), all construction labor, and standard finishing materials (tiles, paint, sanitary fixtures, doors, basic lighting). Loose furniture is usually quoted separately.',
      },
      {
        question: 'Does the 40% pile foundation coefficient include concrete pile driving?',
        answer:
          'No. The 40% factor covers pile caps, ground beams, and excavation. Concrete piles and driving machinery are usually itemized separately depending on soil depth.',
      },
      {
        question: 'Should I choose Shell-only or Turnkey construction?',
        answer:
          'Choose Shell & labor if you want to source finishing materials yourself and have time to supervise. Choose Turnkey with a detailed material schedule for simpler budget control.',
      },
    ],
  },
  '/tao-mat-khau-ngau-nhien/': {
    title: 'Secure Random Password Generator (Web Crypto CSPRNG)',
    shortTitle: 'Random Password Generator',
    cardSummary:
      'Generate strong cryptographic passwords (8–64 chars) locally with window.crypto.getRandomValues, custom character sets, ambiguous character filter, and entropy meter.',
    seoTitle: 'Secure Random Password Generator – Web Crypto CSPRNG & Entropy',
    seoDescription:
      'Create strong random passwords (8–64 characters) locally using window.crypto.getRandomValues with real-time entropy bits, ambiguous filter, and 1-click copy.',
    regulationNote: 'Web Crypto CSPRNG (window.crypto.getRandomValues) · 100% Client-Side',
    formulaPoints: [
      {
        label: 'Cryptographically Secure Randomness (CSPRNG)',
        detail:
          'Uses browser window.crypto.getRandomValues with unbiased rejection sampling instead of Math.random() so generated passwords cannot be predicted.',
      },
      {
        label: 'Real-Time Shannon Entropy (Bits)',
        detail:
          'Entropy = Length × log₂(Pool Size). Passwords ≥ 65 bits are Strong for banking and email; ≥ 90 bits are Very Strong for long-term security.',
      },
      {
        label: 'Exclude Ambiguous Characters',
        detail:
          'Optionally strips visually confusing glyphs (0, O, o, l, 1, I) for easier manual entry on phones and smart TVs.',
      },
      {
        label: 'Zero Server Transmission',
        detail:
          'Passwords are generated exclusively inside local browser memory and never leave your device.',
      },
    ],
    legalNotes: [
      'Use at least 14–16 characters across all 4 character sets for primary email, banking, and admin logins.',
      'Never reuse passwords across sites — store unique passwords in a reputable password manager.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Banking & Primary Email Password (16 chars)',
        scenario: 'All 4 sets enabled with ambiguous characters excluded.',
        calculationSummary: 'Pool size 79 · Length 16 → Entropy = 16 × log₂(79) ≈ 100.9 bits.',
        resultHighlight: 'Rated Very Strong — practically impervious to brute-force attacks.',
      },
      {
        title: 'Example 2: Readable Home Wi-Fi Password (12 chars, alphanumeric)',
        scenario: 'Uppercase + Lowercase + Numbers, symbols off, ambiguous filter on.',
        calculationSummary: 'Pool size 56 · Length 12 → Entropy ≈ 69.7 bits.',
        resultHighlight: 'Rated Strong while staying easy for guests to read without 0/O confusion.',
      },
      {
        title: 'Example 3: Production API Secret / Admin Token (32 chars)',
        scenario: 'Length set to 32 with all character groups active.',
        calculationSummary: 'Pool size 85 · Length 32 → Entropy ≈ 205.1 bits.',
        resultHighlight: 'Enterprise-grade cryptographic secret strength.',
      },
    ],
    faqs: [
      {
        question: 'Are generated passwords sent or stored anywhere?',
        answer:
          'Never. All generation runs 100% locally in your browser using Web Crypto API and disappears as soon as you close the page.',
      },
      {
        question: 'Why does password length matter more than complex substitutions?',
        answer:
          'Each extra character multiplies possible combinations exponentially. A 16-character random password is millions of times harder to crack than an 8-character password with symbols.',
      },
      {
        question: 'What entropy score is considered safe?',
        answer:
          '65+ bits is Strong for banking and personal accounts; 90+ bits is Very Strong for high-security vaults and admin credentials.',
      },
    ],
  },
};
