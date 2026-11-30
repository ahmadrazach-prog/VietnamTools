import type { CalculatorMetaEnPatch } from './calculatorsMetaEn';

export const CALCULATORS_META_EN_PART_2: Record<string, CalculatorMetaEnPatch> = {
  '/tinh-gia-lan-banh-o-to/': {
    title: 'Vietnam 2026 Car On-The-Road Price Calculator',
    shortTitle: 'Car On-The-Road Price 2026',
    cardSummary:
      'Estimate total Vietnam car registration cost: registration fee (12% Hanoi / 10% HCMC & provinces), plate fees, road tax, inspection, and insurance.',
    seoTitle: 'Vietnam Car On-The-Road Price Calculator 2026 (ICE, Pickup & EV) – Tính Nhanh VN',
    seoDescription:
      'Calculate 2026 Vietnam on-the-road car prices across Hanoi, HCMC, and provinces including registration fee, 20M/1M plate fee, road maintenance fee, inspection, and insurance.',
    regulationNote: '12% Hanoi / 10% HCMC Reg Fee · 20M/1M Plate Fee · Optional 0% EV Reg Fee',
    keywords: [
      'vietnam car on the road price',
      'car registration fee vietnam 2026',
      'hanoi hcmc license plate fee',
      'ev zero registration fee vietnam',
      'pickup truck tax vietnam',
    ],
    formulaPoints: [
      {
        label: 'Registration Fee (Lệ phí trước bạ — based on official listed price)',
        detail:
          'Passenger cars (<9 seats): 12% in Hanoi, 10% in HCMC & most provinces. Pickup trucks/vans: 60% of passenger rate (7.2% Hanoi, 6% HCMC/provinces). Battery EVs include a 0% preferential registration fee toggle.',
      },
      {
        label: 'First-Time License Plate Fee (Phí cấp biển số)',
        detail:
          '20,000,000 VND in Hanoi and Ho Chi Minh City (Region I); 1,000,000 VND in other provinces and municipalities.',
      },
      {
        label: 'Annual Road Maintenance, Inspection & Compulsory Insurance',
        detail:
          'Road maintenance fee (1 year): 1,560,000 VND for individual <9-seat cars (2,160,000 VND for pickups). Inspection certificate fee: 90,000 VND. Compulsory civil liability insurance (BH TNDS, incl. VAT): 480,700 VND.',
      },
      {
        label: 'Optional Physical Hull Insurance (1.5%)',
        detail:
          'Optional for cash buyers (typically mandatory for bank auto loans), estimated at 1.5% of the actual vehicle purchase price.',
      },
    ],
    legalNotes: [
      'Dealer cash discounts reduce the vehicle purchase price you pay, but Vietnam tax authorities still compute registration fees on the official Ministry of Finance listed price.',
      'Certain municipalities (e.g., Hai Phong, Quang Ninh, Da Nang, Can Tho) may apply an 11%–12% local registration fee rate.',
    ],
    workedExamples: [
      {
        title: 'Example 1: 550M VND B-Segment Sedan in Ho Chi Minh City',
        scenario: 'Passenger car (<9 seats) listed at 550,000,000 VND in HCMC without optional hull insurance.',
        calculationSummary:
          '10% Reg Fee (55,000,000) + Plate Fee (20,000,000) + Road Fee (1,560,000) + Inspection (90,000) + Civil Insurance (480,700) = 77,130,700 VND.',
        resultHighlight: 'Total On-The-Road Price: 627,130,700 VND.',
        relatedLink: {
          label: 'Plan monthly car financing with the Bank Loan Calculator',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Example 2: 1B VND SUV in Hanoi (30M dealer discount + 1.5% hull insurance)',
        scenario: 'Listed at 1,000,000,000 VND, discounted by 30M to 970M VND, with 1.5% hull insurance enabled.',
        calculationSummary:
          '12% Reg Fee on 1B (120,000,000) + Plate (20,000,000) + Road/Inspection/TNDS (2,130,700) + Hull 1.5% of 970M (14,550,000).',
        resultHighlight: 'Total On-The-Road Price: 1,126,680,700 VND.',
      },
      {
        title: 'Example 3: 750M VND Battery EV in a Province (0% EV registration fee)',
        scenario: 'Battery EV listed at 750,000,000 VND with 1,000,000 VND provincial plate fee and 0% EV exemption.',
        calculationSummary:
          '0 VND Reg Fee + 1,000,000 Plate + 1,560,000 Road + 90,000 Inspection + 480,700 Civil Insurance = 3,130,700 VND.',
        resultHighlight: 'Total On-The-Road Price: 753,130,700 VND (saves 75M VND in registration tax).',
      },
    ],
    faqs: [
      {
        question: 'Does a dealer cash discount lower my registration fee in Vietnam?',
        answer:
          'No. The tax office calculates registration fees (Lệ phí trước bạ) using the official Ministry of Finance price schedule rather than discounted showroom invoice prices.',
      },
      {
        question: 'Why is the inspection fee only 90,000 VND for a brand-new car?',
        answer:
          'Brand-new vehicles are exempt from first-cycle physical safety inspection in Vietnam and only pay the 90,000 VND certificate and sticker issuance fee.',
      },
      {
        question: 'How is the registration fee calculated for pickup trucks?',
        answer:
          'Pickup trucks with payload under 950 kg pay 60% of the passenger car registration rate — 7.2% in Hanoi and 6% in HCMC and most provinces.',
      },
      {
        question: 'Is 1.5% physical hull insurance mandatory?',
        answer:
          'It is optional if you pay cash, though most Vietnamese banks require physical hull insurance throughout the loan term when financing a car.',
      },
    ],
  },
  '/tinh-thue-chuyen-nhuong-nha-dat/': {
    title: 'Vietnam 2026 Real Estate Transfer Tax & Notary Fee Calculator',
    shortTitle: 'Real Estate Transfer Tax 2026',
    cardSummary:
      'Compute 2% seller PIT, 0.5% buyer registration fee (500M cap), and Circular 257/2016/TT-BTC tiered notary fees with family-exemption support.',
    seoTitle: 'Vietnam Real Estate Transfer Tax & Notary Fee Calculator 2026 – Tính Nhanh VN',
    seoDescription:
      'Calculate Vietnam property transfer costs in 2026: 2% Personal Income Tax, 0.5% Registration Fee (capped at 500M VND), and tiered notary fees under Circular 257/2016/TT-BTC.',
    regulationNote: '2% PIT · 0.5% Reg Fee (500M cap) · Circular 257/2016/TT-BTC Notary Tiers',
    keywords: [
      'vietnam real estate transfer tax',
      'property closing costs vietnam',
      'notary fee circular 257',
      'red book transfer fee vietnam',
      '2% property pit vietnam',
    ],
    formulaPoints: [
      {
        label: 'Personal Income Tax (Thuế TNCN) — Seller: 2%',
        detail:
          '2% × Contract Transfer Value (minimum based on provincial land price tables). Exempt (0%) for transfers, gifts, or inheritances between immediate family members (spouses, parents-children, grandparents-grandchildren, siblings).',
      },
      {
        label: 'Property Registration Fee (Lệ phí trước bạ) — Buyer: 0.5%',
        detail:
          '0.5% × Assessed Property Value, capped at a maximum of 500,000,000 VND per property transfer. Exempt (0%) for qualifying immediate-family gifts/inheritances.',
      },
      {
        label: 'Tiered Notary Fee (Circular 257/2016/TT-BTC)',
        detail:
          '<50M: 50K · 50–100M: 100K · 100M–1B: 0.1% · 1–3B: 1M + 0.06% over 1B · 3–5B: 2.2M + 0.05% over 3B · 5–10B: 3.2M + 0.04% over 5B · >10B: 5.2M + 0.03% over 10B (capped at 70,000,000 VND).',
      },
    ],
    legalNotes: [
      'Provincial land registration offices also charge minor administrative dossier appraisal and Red Book issuance fees (typically 100,000–1,500,000 VND depending on the province).',
      'Buyers and sellers may contractually negotiate who pays the 2% PIT or notary fee (often called an all-inclusive "bao sang tên" price).',
    ],
    workedExamples: [
      {
        title: 'Example 1: Standard 2.5 Billion VND Apartment Sale',
        scenario: 'Standard sale contract value of 2,500,000,000 VND.',
        calculationSummary:
          'Seller 2% PIT = 50,000,000 VND · Buyer 0.5% Reg Fee = 12,500,000 VND · Notary Fee = 1,000,000 + 0.06% × 1.5B = 1,900,000 VND.',
        resultHighlight: 'Total Closing Cost: 64,400,000 VND (Seller: 50M · Buyer: 14.4M).',
        relatedLink: {
          label: 'Simulate monthly mortgage payments in the Bank Loan Calculator',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Example 2: 6 Billion VND Townhouse Transaction',
        scenario: 'Contract transfer value of 6,000,000,000 VND.',
        calculationSummary:
          '2% PIT = 120,000,000 VND · 0.5% Reg Fee = 30,000,000 VND · Notary Fee = 3,200,000 + 0.04% × 1B = 3,600,000 VND.',
        resultHighlight: 'Total Transaction Cost: 153,600,000 VND (2.56% of contract value).',
      },
      {
        title: 'Example 3: Family Gift of a 4 Billion VND Land Plot',
        scenario: 'Parents gifting property to their child (exempt from PIT and registration fee).',
        calculationSummary:
          'PIT = 0 VND (exempt) · Reg Fee = 0 VND (exempt) · Notary Fee = 2,200,000 + 0.05% × 1B = 2,700,000 VND.',
        resultHighlight: 'Total Statutory Cost: 2,700,000 VND (notary fee only).',
      },
    ],
    faqs: [
      {
        question: 'Who qualifies for the 0% real estate PIT exemption in Vietnam?',
        answer:
          'Transfers, gifts, or inheritances between spouses, biological/adoptive parents and children, grandparents and grandchildren, or siblings, as well as qualifying sole-residence sales.',
      },
      {
        question: 'What if the contract price is lower than the provincial land price table?',
        answer:
          'Tax authorities always calculate the 2% PIT and 0.5% registration fee on whichever is higher: the declared contract value or the official provincial land price schedule.',
      },
      {
        question: 'Is there a cap on Vietnam real estate notary fees?',
        answer:
          'Yes. Under Circular 257/2016/TT-BTC, notary fees for property contracts are strictly capped at 70,000,000 VND per contract.',
      },
      {
        question: 'Is the 0.5% buyer registration fee capped?',
        answer:
          'Yes. The 0.5% registration fee is capped at 500,000,000 VND per property transfer (effective on properties valued at 100 billion VND or higher).',
      },
    ],
  },
  '/tinh-gia-nhap-hang-trung-quoc/': {
    title: 'China Import Landed Cost Calculator (Taobao, 1688 to Vietnam)',
    shortTitle: 'Taobao / 1688 China Import Cost',
    cardSummary:
      'Convert CNY prices to VND with domestic China shipping, 1%–3% purchasing service fee, per-kg freight, landed unit cost, and suggested retail price.',
    seoTitle: 'Taobao & 1688 China to Vietnam Import Landed Cost Calculator – Tính Nhanh VN',
    seoDescription:
      'Calculate total landed cost in VND when importing from Taobao, 1688, or Tmall to Vietnam: CNY/VND exchange rate, purchasing agent fee, China domestic shipping, per-kg freight, and target retail pricing.',
    regulationNote: 'Custom CNY/VND Rate · 1–3% Agent Fee · Per-kg Freight & Retail Pricing',
    keywords: [
      'taobao 1688 import calculator',
      'china to vietnam landed cost',
      'cny to vnd import cost',
      'sourcing cost calculator vietnam',
      'wholesale landed unit cost',
    ],
    formulaPoints: [
      {
        label: 'Goods Cost Converted to VND',
        detail: 'Goods Cost (VND) = Unit Price (CNY ¥) × Quantity × CNY/VND Exchange Rate (default 3,650 VND, fully editable).',
      },
      {
        label: 'China Domestic Shipping & Purchasing Service Fee',
        detail:
          'Domestic China Shipping = Domestic Fee (¥) × Exchange Rate. Purchasing Agent Fee is typically 1%–3% applied to the total goods value.',
      },
      {
        label: 'China-to-Vietnam Freight',
        detail:
          'International Freight = Package Weight (kg) × Freight Rate per kg (typically 25,000–35,000 VND/kg depending on route and cargo type).',
      },
      {
        label: 'Landed Unit Cost & Suggested Retail Price',
        detail:
          'Landed Unit Cost = Total Landed Cost ÷ Quantity. Suggested Retail Price = Landed Unit Cost ÷ (1 − Target Gross Margin %), rounded up to the nearest 1,000 VND.',
      },
    ],
    legalNotes: [
      'For bulky lightweight parcels, freight forwarders may bill volumetric weight: (L × W × H cm) / 6,000 or by cubic meter (m³).',
      'Before setting your marketplace listing price, test your landed unit cost in the Shopee or TikTok Shop fee calculators to ensure healthy net margin after 15%–22% platform fees.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Importing 100 T-shirts from 1688 at 22 ¥ each',
        scenario: '100 units × 22 ¥, 25 ¥ China domestic shipping, 3,650 rate, 2% agent fee, 25 kg × 28,000 VND/kg.',
        calculationSummary:
          'Goods: 8,030,000 + Domestic Ship: 91,250 + 2% Service: 160,600 + Freight: 700,000 = 8,981,850 VND.',
        resultHighlight: 'Landed Unit Cost: 89,819 VND/unit · Suggested Retail (40% margin): 150,000 VND.',
        relatedLink: {
          label: 'Test net profit selling at 150,000 VND on Shopee',
          slug: '/tinh-phi-ban-hang-shopee/',
        },
      },
      {
        title: 'Example 2: Importing 50 Tech Accessories at 45 ¥ (12 kg)',
        scenario: '50 units × 45 ¥, free China domestic shipping, 3,650 rate, 1.5% agent fee, 30,000 VND/kg freight.',
        calculationSummary:
          'Goods: 8,212,500 + Service: 123,188 + Freight: 360,000 = 8,695,688 VND.',
        resultHighlight: 'Landed Unit Cost: 173,914 VND/unit · Suggested Retail (35% margin): 268,000 VND.',
      },
      {
        title: 'Example 3: Self-Ordered 5 Taobao Items (0% Agent Fee)',
        scenario: '5 units × 68 ¥, 10 ¥ China shipping, 3,680 rate, self-paid via Alipay (0% fee), 2.5 kg × 32,000 VND/kg.',
        calculationSummary:
          'Goods: 1,251,200 + Domestic Ship: 36,800 + Consignment Freight: 80,000 = 1,368,000 VND.',
        resultHighlight: 'Total Landed Cost: 1,368,000 VND (273,600 VND/item).',
      },
    ],
    faqs: [
      {
        question: 'What CNY/VND exchange rate should I use for Taobao/1688 orders?',
        answer:
          'Logistics & purchasing agencies typically quote 50–150 VND above bank mid-market rates (around 3,550–3,700 VND/CNY in 2026). Enter your forwarder’s live daily rate for exact results.',
      },
      {
        question: 'Is the purchasing service fee charged on shipping fees?',
        answer:
          'Most Vietnam-based order agents charge their 1%–3% service fee only on the merchandise subtotal, excluding domestic and international freight.',
      },
      {
        question: 'How do I make sure my retail price stays profitable on Shopee or TikTok Shop?',
        answer:
          'Copy your Landed Unit Cost from this tool into the COGS field of our Shopee or TikTok Shop Fee Calculator to factor in platform fees, 1.5% tax withholding, and ad spend.',
      },
      {
        question: 'What extra costs apply to formal customs-cleared (chính ngạch) imports?',
        answer:
          'Formal imports add import duty (often 0% with C/O Form E), import VAT (8%–10%), and customs brokerage fees.',
      },
    ],
  },
  '/doc-so-thanh-chu/': {
    title: 'Number to Vietnamese Words Converter (Invoices & Receipts)',
    shortTitle: 'Number to Vietnamese Words',
    cardSummary:
      'Convert integers up to quadrillions and decimals into grammatically accurate Vietnamese currency words for invoices, contracts, and receipts.',
    seoTitle: 'Number to Vietnamese Words Converter (VND Invoices & Receipts) – Tính Nhanh VN',
    seoDescription:
      'Convert any number up to quadrillions into proper Vietnamese words for invoices, receipts, and contracts with authentic grammar rules (lẻ/linh, mốt, lăm, tư/bốn, không trăm).',
    regulationNote: 'Up to Quadrillions & Decimals · Authentic Vietnamese Grammar & 1-Click Copy',
    keywords: [
      'number to vietnamese words',
      'vnd amount in words',
      'vietnamese invoice words converter',
      'doc so thanh chu',
      'vietnamese grammar le linh mot lam',
    ],
    formulaPoints: [
      {
        label: '3-Digit Grouping Scale',
        detail:
          'Digits are split right-to-left into groups of three: Units → Nghìn/Ngàn (thousand) → Triệu (million) → Tỷ (billion) → Nghìn tỷ (trillion) → Triệu tỷ (quadrillion).',
      },
      {
        label: 'Authentic "lẻ / linh" & "không trăm" Rules',
        detail:
          'Inner 3-digit groups starting with 0 hundreds still explicitly read "không trăm" and "lẻ" (or Northern "linh") before single units (e.g., 1,005,000 → "một triệu không trăm lẻ năm nghìn").',
      },
      {
        label: 'Special Endings: "mốt", "lăm", and "tư / bốn"',
        detail:
          '1 after tens ≥ 2 becomes "mốt" (21 → hai mươi mốt). 5 after tens ≥ 1 becomes "lăm" (15 → mười lăm, 25 → hai mươi lăm). 4 after tens ≥ 2 can be toggled between "bốn" and "tư".',
      },
    ],
    legalNotes: [
      'Vietnamese e-invoices and accounting vouchers require the amount in words to start with a capitalized letter and end with "đồng" (or "đồng chẵn" for whole amounts).',
      'String-based digit processing avoids floating-point rounding errors even for 15-to-18-digit amounts.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Standard 15,500,000 VND Salary / Invoice Amount',
        scenario: 'Convert 15,500,000 to capitalized Vietnamese invoice currency text.',
        calculationSummary: 'Millions: 15 (mười lăm triệu) + Thousands: 500 (năm trăm nghìn).',
        resultHighlight: 'Mười lăm triệu năm trăm nghìn đồng',
      },
      {
        title: 'Example 2: Interleaved Zeros — 1,005,021 VND',
        scenario: 'Demonstrating "không trăm lẻ" and "mốt" rules simultaneously.',
        calculationSummary: '1 (một triệu) + 005 (không trăm lẻ năm nghìn) + 021 (không trăm hai mươi mốt).',
        resultHighlight: 'Một triệu không trăm lẻ năm nghìn không trăm hai mươi mốt đồng',
      },
      {
        title: 'Example 3: Large Contract Value — 2,450,000,000,000 VND',
        scenario: 'Converting 2.45 trillion VND for procurement or real estate contracts.',
        calculationSummary: '2 (hai nghìn) + 450 (bốn trăm năm mươi tỷ).',
        resultHighlight: 'Hai nghìn bốn trăm năm mươi tỷ đồng',
        relatedLink: {
          label: 'Calculate property transfer taxes & notary fees here',
          slug: '/tinh-thue-chuyen-nhuong-nha-dat/',
        },
      },
    ],
    faqs: [
      {
        question: 'Should Vietnamese invoices use "lẻ" or "linh", and "nghìn" or "ngàn"?',
        answer:
          'Both regional variants are legally accepted on Vietnamese invoices. Most formal accounting templates use "nghìn" and "lẻ" (or "linh"). You can toggle both preferences instantly.',
      },
      {
        question: 'How large of a number can this converter handle?',
        answer:
          'It reads integers accurately up to 18 digits (hundreds of quadrillions / trăm triệu tỷ) using exact string parsing with zero floating-point loss.',
      },
      {
        question: 'Does it support decimal numbers such as 12,75?',
        answer:
          'Yes. Enter a comma (12,75) to generate "Mười hai phẩy bảy mươi lăm".',
      },
      {
        question: 'Can I copy the exact text directly into Excel, Word, or e-invoice software?',
        answer:
          'Yes. Click Copy next to either the financial ("đồng") line or the pure-number line for instant clipboard copy.',
      },
    ],
  },
  '/tinh-lai-suat-tiet-kiem/': {
    title: 'Vietnam Bank Savings Deposit Interest Calculator',
    shortTitle: 'Bank Savings Interest Calculator',
    cardSummary:
      'Calculate Vietnam bank term deposit interest across 1–36 months or custom days, comparing end-of-term vs. monthly interest payout.',
    seoTitle: 'Vietnam Bank Savings Deposit Interest Calculator Online – Tính Nhanh VN',
    seoDescription:
      'Calculate Vietnam bank savings deposit interest for 1, 3, 6, 12, 24, 36-month terms or exact days. View total interest, monthly equivalent income, and maturity balance.',
    regulationNote: '1–36 Months or Exact Days (365-Day Basis) · End-of-Term & Monthly Payout',
    keywords: [
      'vietnam savings interest calculator',
      'bank deposit interest calculator',
      'term deposit maturity vietnam',
      'monthly interest payout calculator',
      'savings account yield vnd',
    ],
    formulaPoints: [
      {
        label: 'Monthly Term Deposit Formula',
        detail: 'Total Interest = Deposit Amount × (Annual Rate % ÷ 12) × Term (Months).',
      },
      {
        label: 'Exact-Day Basis Formula (SBV Circular 14/2017/TT-NHNN)',
        detail:
          'Total Interest = Deposit Amount × Annual Rate % × (Exact Days ÷ 365). Used by Vietnamese banks when calculating interest on exact calendar days.',
      },
      {
        label: 'End-of-Term vs. Monthly Payout',
        detail:
          'End-of-term payout delivers principal + full interest at maturity (usually offering a slightly higher headline rate). Monthly payout credits interest to your checking account every month for living expenses.',
      },
    ],
    legalNotes: [
      'In Vietnam, personal bank savings interest is 100% exempt from Personal Income Tax (0% PIT).',
      'Early withdrawal before maturity typically reverts the withdrawn balance to the non-term demand rate (0.1%–0.5%/year).',
    ],
    workedExamples: [
      {
        title: 'Example 1: 200M VND Deposit for 12 Months at 5.5%/year',
        scenario: '200,000,000 VND term deposit for 12 months with end-of-term interest payout.',
        calculationSummary: 'Interest = 200,000,000 × 5.5% × (12 / 12) = 11,000,000 VND (~916,667 VND/month).',
        resultHighlight: 'Total Maturity Balance: 211,000,000 VND (tax-free).',
        relatedLink: {
          label: 'Planning to roll over principal + interest for years? Try Compound Interest',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
      {
        title: 'Example 2: 500M VND Short-Term Deposit for 6 Months at 4.8%/year',
        scenario: '6-month savings deposit while holding working capital.',
        calculationSummary: 'Interest = 500,000,000 × 4.8% × (6 / 12) = 12,000,000 VND.',
        resultHighlight: 'Total Maturity Balance: 512,000,000 VND.',
      },
      {
        title: 'Example 3: 1 Billion VND Monthly Income Deposit at 5.2%/year',
        scenario: 'Retiree depositing 1,000,000,000 VND for 12 months with monthly payout.',
        calculationSummary: 'Monthly Payout = 1,000,000,000 × 5.2% / 12 = 4,333,333 VND/month.',
        resultHighlight: 'Monthly Cashflow: 4,333,333 VND/mo · Total Annual Interest: 52,000,000 VND.',
      },
    ],
    faqs: [
      {
        question: 'Is bank savings deposit interest taxed in Vietnam?',
        answer:
          'No. Under Vietnam’s Personal Income Tax Law, interest earned on individual deposits at licensed banks and credit institutions is completely tax-exempt.',
      },
      {
        question: 'Why does actual bank interest occasionally differ slightly from monthly estimates?',
        answer:
          'Vietnamese banks calculate maturity payouts using exact calendar days divided by 365 (e.g., 181–184 days for 6 months). Switch to "Exact Days" mode to match bank statements to the day.',
      },
      {
        question: 'Should I pick end-of-term or monthly interest payout?',
        answer:
          'If you do not need monthly cashflow, end-of-term payout typically earns 0.1%–0.3%/year higher interest.',
      },
      {
        question: 'Do online savings deposits pay higher interest than branch deposits?',
        answer:
          'Yes. Most Vietnamese banks add 0.1%–0.5%/year bonus interest on online savings accounts opened via mobile banking apps.',
      },
    ],
  },
  '/tinh-tuoi-thai-ngay-du-sinh/': {
    title: 'Pregnancy Week & Due Date Calculator Online',
    shortTitle: 'Pregnancy Week & Due Date',
    cardSummary:
      'Estimate gestational age (weeks & days), due date (Naegele’s rule +280 days), trimester progress, and prenatal checkup milestones (12, 22, 32 weeks).',
    seoTitle: 'Pregnancy Week & Due Date Calculator Online (LMP & Ultrasound) – Tính Nhanh VN',
    seoDescription:
      'Calculate pregnancy weeks and days, estimated due date via Last Menstrual Period (LMP +280 days) or ultrasound scan, trimester progress bar, and key prenatal checkup dates.',
    regulationNote: 'Naegele’s Rule (+280 Days) · Cycle Adjustment · 12 / 22 / 32-Week Milestones',
    keywords: [
      'pregnancy due date calculator',
      'gestational age weeks days',
      'lmp due date calculator',
      'prenatal checkup schedule vietnam',
      'trimester calculator',
    ],
    formulaPoints: [
      {
        label: 'Naegele’s Rule (Last Menstrual Period — LMP)',
        detail:
          'For a standard 28-day cycle: Estimated Due Date = LMP + 280 days (40 weeks). For longer or shorter cycles, the calculator adjusts automatically by (Cycle Length − 28) days.',
      },
      {
        label: 'Reverse Calculation from Due Date or Ultrasound Scan',
        detail:
          'First-trimester ultrasounds (especially weeks 8–12 CRL measurements) provide the most accurate dating. Enter your scan date and gestational age or known due date directly.',
      },
      {
        label: '3 Trimesters of Pregnancy',
        detail:
          '1st Trimester: Weeks 1–12 · 2nd Trimester: Weeks 13–27 · 3rd Trimester: Weeks 28–40.',
      },
    ],
    legalNotes: [
      'This tool is for informational pregnancy tracking only; only ~5% of babies arrive on the exact due date, with most healthy deliveries occurring between weeks 38 and 41.',
      'If your menstrual cycles are irregular, follow the due date established by your OB-GYN during your first-trimester ultrasound.',
    ],
    workedExamples: [
      {
        title: 'Example 1: LMP on 01/05/2026 (28-day cycle)',
        scenario: 'Checking pregnancy status on 29/11/2026 using LMP mode.',
        calculationSummary:
          'Due Date = 01/05/2026 + 280 days = 05/02/2027. On 29/11/2026, gestational age is 212 days (30 weeks, 2 days).',
        resultHighlight: 'Gestational Age: 30 weeks 2 days (3rd Trimester) · Due Date: 05/02/2027.',
      },
      {
        title: 'Example 2: Longer 32-Day Menstrual Cycle (LMP 10/08/2026)',
        scenario: 'Applying a +4 day cycle-length adjustment.',
        calculationSummary:
          'Due Date = 10/08/2026 + 280 + 4 days = 21/05/2027. The 22-week 4D anomaly scan falls around 15/01/2027.',
        resultHighlight: 'Adjusted Estimated Due Date: 21/05/2027.',
      },
      {
        title: 'Example 3: Ultrasound Dating (12 weeks 3 days on 15/10/2026)',
        scenario: 'Entering gestational age directly from a first-trimester OB-GYN scan report.',
        calculationSummary:
          'Rewinds 87 days to establish week 0 and projects +280 days to an estimated due date of 26/04/2027.',
        resultHighlight: 'Automatically populates exact dates for Weeks 16, 22, 28, 32, and 36.',
        relatedLink: {
          label: 'Track healthy weight targets with the Asia-Pacific BMI Calculator',
          slug: '/tinh-chi-so-bmi-online/',
        },
      },
    ],
    faqs: [
      {
        question: 'Why is gestational age about 2 weeks ahead of actual conception?',
        answer:
          'By international obstetric convention, pregnancy dating starts on the first day of your last menstrual period (LMP), even though ovulation and conception usually occur around day 14.',
      },
      {
        question: 'What are the 3 most important prenatal screening milestones?',
        answer:
          'Week 11–13+6 (nuchal translucency scan & Double Test/NIPT), Week 20–24 (detailed 4D fetal anatomy scan), and Week 30–32 (Doppler growth scan & fetal position check).',
      },
      {
        question: 'Which date is more accurate if LMP and first-trimester ultrasound differ?',
        answer:
          'If there is a discrepancy of more than 5–7 days in the first trimester, obstetricians typically rely on the first-trimester ultrasound due date.',
      },
      {
        question: 'When is a pregnancy considered full-term?',
        answer:
          'Full-term is defined as 39 weeks 0 days through 40 weeks 6 days (early term is 37 weeks 0 days through 38 weeks 6 days).',
      },
    ],
  },
  '/tinh-diem-trung-binh-mon/': {
    title: 'Subject Average (10-Scale) & University 4.0 GPA Calculator',
    shortTitle: 'Subject Average & University GPA',
    cardSummary:
      'Two modes: Vietnam middle/high school subject average (1-2-3 weights per Circular 22) and University 4.0 credit GPA with letter-grade conversion.',
    seoTitle: 'Subject Average & Vietnam University 4.0 GPA Calculator Online – Tính Nhanh VN',
    seoDescription:
      'Calculate Vietnamese middle/high school subject averages (Circular 22 weights 1-2-3) and University 4.0 credit GPA from 10-scale or letter grades (A, B+, B, C+, D, F).',
    regulationNote: 'Circular 22/2021/TT-BGDĐT (Weights 1-2-3) · University 4.0 Credit GPA',
    keywords: [
      'vietnam university gpa calculator',
      '4.0 credit gpa calculator',
      'convert 10 scale to 4.0 gpa',
      'high school subject average vietnam',
      'semester gpa calculator',
    ],
    formulaPoints: [
      {
        label: 'Middle & High School Subject Average (Circular 22/2021/TT-BGDĐT)',
        detail:
          'Subject Avg = [Sum of Regular Assessments (×1) + 2 × Midterm + 3 × Final] ÷ (Regular Count + 5), rounded to 1 decimal place.',
      },
      {
        label: 'University Credit GPA (4.0 Scale)',
        detail:
          'GPA = Σ(4.0 Grade Points × Credits) ÷ Total Credits. Standard conversion: A (8.5–10 = 4.0), B+ (8.0–8.4 = 3.5), B (7.0–7.9 = 3.0), C+ (6.5–6.9 = 2.5), C (5.5–6.4 = 2.0), D+ (5.0–5.4 = 1.5), D (4.0–4.9 = 1.0), F (<4.0 = 0.0).',
      },
      {
        label: 'University Academic Classification (4.0 Scale)',
        detail:
          'Summa Cum Laude (Xuất sắc): 3.60–4.00 · Distinction (Giỏi): 3.20–3.59 · Merit (Khá): 2.50–3.19 · Average (Trung bình): 2.00–2.49 · Weak: < 2.00.',
      },
    ],
    legalNotes: [
      'Some universities add intermediate letter tiers (e.g., A+, B−, C−); this calculator uses Vietnam’s most widely adopted 8-tier MOET credit conversion scale.',
      'Grade 12 students can feed their annual transcript averages into the THPT Graduation Score Calculator.',
    ],
    workedExamples: [
      {
        title: 'Example 1: High School Math Semester Average',
        scenario: 'Regular scores: 8.0, 8.5, 9.0 · Midterm: 8.0 (×2) · Final: 8.5 (×3).',
        calculationSummary: '(8.0 + 8.5 + 9.0 + 2×8.0 + 3×8.5) ÷ (3 + 2 + 3) = 67.0 ÷ 8 = 8.375.',
        resultHighlight: 'Subject Average: 8.4 / 10.',
        relatedLink: {
          label: 'Use your Grade 10–12 GPA in the THPT Graduation Score Calculator',
          slug: '/tinh-diem-xet-tot-nghiep-thpt/',
        },
      },
      {
        title: 'Example 2: 15-Credit University Semester GPA',
        scenario: 'Five 3-credit courses with grades A (4.0), A (4.0), B+ (3.5), B (3.0), and C+ (2.5).',
        calculationSummary: '(3×4.0 + 3×4.0 + 3×3.5 + 3×3.0 + 3×2.5) ÷ 15 = 51.0 ÷ 15 = 3.40.',
        resultHighlight: 'Semester GPA: 3.40 / 4.00 — Distinction (Giỏi).',
      },
      {
        title: 'Example 3: Converting 10-Scale Scores Including a Failed Course (F)',
        scenario: 'Four 3-credit courses: 8.8 (A), 7.5 (B), 6.0 (C), and 3.5 (F).',
        calculationSummary: 'Quality points = 3×4.0 + 3×3.0 + 3×2.0 + 3×0 = 27.0 ÷ 12 credits = 2.25.',
        resultHighlight: 'GPA: 2.25 / 4.00 (Average) · Credits Passed: 9 / 12.',
      },
    ],
    faqs: [
      {
        question: 'Are oral tests and 15-minute quizzes weighted separately under Circular 22?',
        answer:
          'No. Oral checks, quizzes, and short assignments are all grouped together as Regular Assessments (ĐĐGtx) with weight ×1.',
      },
      {
        question: 'How is the full-year subject average computed in Vietnam schools?',
        answer:
          'Annual Subject Avg = (Semester 1 Avg + 2 × Semester 2 Avg) ÷ 3, rounded to 1 decimal place.',
      },
      {
        question: 'Do Physical Education and National Defense courses count toward university GPA?',
        answer:
          'Under Vietnamese university regulations, Physical Education and National Defense Education are required for graduation but excluded from cumulative 4.0 GPA.',
      },
      {
        question: 'What GPA is needed for Distinction (Giỏi) or Summa Cum Laude (Xuất sắc)?',
        answer:
          'Distinction requires 3.20–3.59 and Summa Cum Laude requires 3.60+ on the 4.0 scale (with retaken credits generally not exceeding 5% of total credits).',
      },
    ],
  },
  '/tinh-chiet-khau-phan-tram/': {
    title: 'Discount & Stacked Sale Price Calculator Online',
    shortTitle: 'Discount & Stacked Sale Price',
    cardSummary:
      'Compute final sale prices after a primary % discount plus stacked secondary % or fixed VND voucher, showing total savings and true combined % off.',
    seoTitle: 'Discount & Stacked Voucher Sale Price Calculator Online – Tính Nhanh VN',
    seoDescription:
      'Calculate final discounted price, stacked percentage + fixed VND voucher savings, unit price, and effective combined discount rate instantly.',
    regulationNote: 'Stacked % & Fixed VND Voucher · Effective Combined Discount %',
    keywords: [
      'discount calculator',
      'stacked sale price calculator',
      'percentage off calculator vnd',
      'voucher savings calculator',
      'effective discount percentage',
    ],
    formulaPoints: [
      {
        label: 'Primary Percentage Discount',
        detail: 'Price After Primary = (Original Unit Price × Quantity) × (1 − Primary % / 100).',
      },
      {
        label: 'Stacked Secondary Discount (% or Fixed VND Voucher)',
        detail:
          'A secondary percentage discount applies to the already-reduced subtotal (e.g., 20% off + extra 10% off equals 28% total, not 30%). A fixed VND voucher subtracts directly from the post-primary subtotal.',
      },
      {
        label: 'Effective Combined Discount (%)',
        detail: 'Effective Discount % = (Total Savings ÷ Original Order Subtotal) × 100%.',
      },
    ],
    legalNotes: [
      'Stacked percentage sales multiply sequentially rather than adding linearly — "30% off + extra 10% off" saves 37%, not 40%.',
      'Sellers running flash sales with vouchers should double-check net margin using our Shopee or TikTok Shop Fee Calculators.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Stacked 30% Off + Extra 10% Member Discount',
        scenario: '1,000,000 VND item marked 30% off with an additional 10% loyalty discount.',
        calculationSummary:
          'After 30% off: 700,000 VND → Extra 10% of 700,000 = 70,000 VND → Final price: 630,000 VND.',
        resultHighlight: 'Final Price: 630,000 VND · Total Saved: 370,000 VND (37% effective discount).',
      },
      {
        title: 'Example 2: 2 Items at 450,000 VND, 15% Off + 50,000 VND Voucher',
        scenario: 'Original subtotal 900,000 VND, 15% promo plus 50,000 VND fixed checkout voucher.',
        calculationSummary:
          '15% off = 135,000 VND (765,000 VND remaining) → Minus 50,000 VND voucher = 715,000 VND.',
        resultHighlight: 'Total Payable: 715,000 VND (357,500 VND/unit · 20.6% effective savings).',
      },
      {
        title: 'Example 3: Straight 50% Flash Sale on a 1,290,000 VND Item',
        scenario: 'Single item discounted by 50% with no extra voucher.',
        calculationSummary: 'Discount amount = 1,290,000 × 50% = 645,000 VND.',
        resultHighlight: 'Final Sale Price: 645,000 VND (saves 645,000 VND).',
        relatedLink: {
          label: 'Running a Shopee promo? Check net profit in the Shopee Fee Calculator',
          slug: '/tinh-phi-ban-hang-shopee/',
        },
      },
    ],
    faqs: [
      {
        question: 'Why does 20% off plus an extra 10% off equal 28% instead of 30%?',
        answer:
          'Because the extra 10% is applied to the remaining 80% price (10% × 80% = 8% of original), making total savings 20% + 8% = 28%.',
      },
      {
        question: 'How do I reverse-calculate the original price from a sale price?',
        answer:
          'Divide the sale price by (1 − discount%/100). For example, an item priced at 400,000 VND after 20% off had an original price of 400,000 ÷ 0.8 = 500,000 VND.',
      },
      {
        question: 'Are fixed VND vouchers subtracted before or after percentage discounts?',
        answer:
          'On Vietnamese e-commerce platforms (Shopee, TikTok Shop, Lazada) and retail POS systems, percentage promotions apply first and fixed cash vouchers deduct from the remaining subtotal.',
      },
      {
        question: 'Can I calculate multi-item orders with a shared voucher?',
        answer:
          'Yes. Set the Quantity field to see both the final order total and the effective discounted price per unit.',
      },
    ],
  },
};
