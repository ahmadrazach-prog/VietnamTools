import type { CalculatorMeta } from '../data/silos';

export type CalculatorMetaEnPatch = Omit<
  CalculatorMeta,
  'slug' | 'siloId' | 'relatedSlugs' | 'keywords'
> & {
  keywords?: string[];
};

export const CALCULATORS_META_EN: Record<string, CalculatorMetaEnPatch> = {
  '/tinh-luong-gross-sang-net/': {
    title: 'Vietnam 2026 Gross to Net & Net to Gross Salary Calculator',
    shortTitle: 'Gross – Net Salary 2026',
    cardSummary:
      'Two-way Gross ↔ Net salary conversion accurate to 1 VND with 2026 family deductions (15.5M / 6.2M) and 5-bracket PIT.',
    seoTitle: 'Vietnam Gross to Net & Net to Gross Salary Calculator 2026 – Tính Nhanh VN',
    seoDescription:
      'Convert Gross to Net and Net to Gross salary in Vietnam for 2026 using the 15.5M VND personal deduction, 6.2M VND dependent deduction, 10.5% compulsory insurance, and 5-bracket progressive PIT.',
    regulationNote: '2026 Deductions 15.5M / 6.2M VND · 5-Bracket PIT · 10.5% Compulsory Insurance',
    keywords: [
      'vietnam gross to net 2026',
      'net to gross salary vietnam',
      'take home pay',
      'bhxh bhyt bhtn 10.5%',
      'employer cost 21.5%',
    ],
    formulaPoints: [
      {
        label: 'Employee Compulsory Insurance (10.5% total)',
        detail:
          'Social Insurance (BHXH 8%) + Health Insurance (BHYT 1.5%) capped at 20 × base salary (50,600,000 VND from 1 July 2026, Decree 161/2026/ND-CP), plus Unemployment Insurance (BHTN 1%) capped at 20 × regional minimum wage (Region I–IV).',
      },
      {
        label: '2026 Family Circumstance Deductions',
        detail:
          'Taxpayer personal deduction: 15,500,000 VND/month. Qualified dependent deduction: 6,200,000 VND/dependent/month.',
      },
      {
        label: 'Taxable Income & 2026 5-Bracket Progressive PIT',
        detail:
          'Taxable Income = Gross Salary − Compulsory Insurance − Family Deductions. 5 progressive brackets: 5% (up to 10M), 10% (10M–30M), 20% (30M–60M), 30% (60M–100M), and 35% (over 100M).',
      },
      {
        label: 'Employer Statutory Contributions (21.5%)',
        detail:
          'On top of Gross salary, employers contribute 17.5% BHXH + 3% BHYT + 1% BHTN (21.5% total on capped insurance bases).',
      },
    ],
    legalNotes: [
      'When negotiating a Net salary offer, use Net → Gross mode to invert to the exact contractual Gross salary within 1 VND precision.',
      'If your employer declares statutory insurance on a base salary lower than actual take-home pay, switch to "Custom insurance salary base".',
    ],
    workedExamples: [
      {
        title: 'Example 1: Office specialist at 25,000,000 VND Gross, 0 dependents (Region I)',
        scenario:
          'Working in Ho Chi Minh City (Region I) with 25,000,000 VND Gross/month, full official insurance base, no registered dependents.',
        calculationSummary:
          '10.5% insurance = 2,625,000 VND → Pre-tax income = 22,375,000 VND → Minus 15.5M personal deduction leaves 6,875,000 VND taxable (Bracket 1: 5%) → PIT = 343,750 VND.',
        resultHighlight: 'Net take-home pay: 22,031,250 VND/month (Total employer cost: 30,375,000 VND).',
        relatedLink: {
          label: 'Inspect bracket-by-bracket tax in the 2026 Personal Income Tax Calculator',
          slug: '/tinh-thue-thu-nhap-ca-nhan/',
        },
      },
      {
        title: 'Example 2: Team lead at 55,000,000 VND Gross, 1 dependent (Region I)',
        scenario:
          'Working in Hanoi (Region I), Gross salary 55,000,000 VND/month with 1 registered child dependent.',
        calculationSummary:
          'BHXH + BHYT capped at 50.6M = 4,807,000 VND; BHTN 1% on 55M = 550,000 VND → Total insurance = 5,357,000 VND. Pre-tax = 49,643,000 VND. Minus 21.7M deductions → Taxable = 27,943,000 VND → PIT = 2,294,300 VND.',
        resultHighlight: 'Net take-home pay: 47,348,700 VND/month.',
        relatedLink: {
          label: 'Plan monthly investing from Net salary with Compound Interest Calculator',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
      {
        title: 'Example 3: Reverse Net 30,000,000 VND to Gross (1 dependent, Region II)',
        scenario:
          'Candidate in Da Nang (Region II) targeting 30,000,000 VND Net/month with 1 registered dependent.',
        calculationSummary:
          'Exact Net → Gross inversion accounting for 10.5% employee insurance and the 2026 5-bracket PIT table.',
        resultHighlight: 'Required contractual Gross salary: ~34,041,000 VND/month.',
        relatedLink: {
          label: 'Estimate lump-sum social insurance payout with the BHXH 1-Time Calculator',
          slug: '/tinh-bao-hiem-xa-hoi-1-lan/',
        },
      },
    ],
    faqs: [
      {
        question: 'What is the difference between Gross and Net salary in Vietnam?',
        answer:
          'Gross salary is your total contractual pay before statutory employee insurance (10.5% for BHXH, BHYT, BHTN) and Personal Income Tax (PIT). Net salary is the actual amount transferred to your bank account after all mandatory deductions.',
      },
      {
        question: 'What are the 2026 Vietnam personal and dependent tax deductions?',
        answer:
          'For 2026, the personal taxpayer deduction is 15,500,000 VND/month and each qualified dependent deduction is 6,200,000 VND/month.',
      },
      {
        question: 'Why do BHXH and BHYT deductions stop increasing above 50.6 million VND?',
        answer:
          'By law, BHXH (Social Insurance) and BHYT (Health Insurance) contribution bases are capped at 20 times the statutory base salary. From 1 July 2026 the base salary is 2,530,000 VND (Decree 161/2026/ND-CP), so the cap is 20 × 2,530,000 = 50,600,000 VND (previously 46,800,000 VND). BHTN (Unemployment Insurance) is separately capped at 20 times the regional minimum wage.',
      },
      {
        question: 'Should I negotiate a Gross or Net employment contract?',
        answer:
          'A Gross contract makes your social insurance base, maternity/sick-leave benefits, and annual tax refund transparent. If negotiating Net, always verify the equivalent Gross amount using Net → Gross mode.',
      },
    ],
  },
  '/tinh-thue-thu-nhap-ca-nhan/': {
    title: 'Vietnam 2026 Personal Income Tax (PIT / TNCN) Calculator',
    shortTitle: 'Personal Income Tax 2026',
    cardSummary:
      'Break down monthly and annual Vietnam PIT across all 5 progressive brackets (5%–35%) with 2026 deductions and effective tax rate.',
    seoTitle: 'Vietnam Personal Income Tax (PIT) Calculator 2026 – 5 Brackets – Tính Nhanh VN',
    seoDescription:
      'Calculate Vietnam Personal Income Tax (TNCN) for 2026 under the 5-bracket progressive schedule (5%, 10%, 20%, 30%, 35%) with 15.5M VND personal and 6.2M VND dependent deductions.',
    regulationNote: '2026 5-Bracket Progressive PIT · Personal 15.5M VND · Dependent 6.2M VND',
    keywords: [
      'vietnam personal income tax 2026',
      'pit calculator vietnam',
      '5 bracket tax schedule',
      'tncn 2026',
      'taxable income',
    ],
    formulaPoints: [
      {
        label: 'Taxable Income Formula',
        detail:
          'Taxable Income = Assessable Income − Compulsory Insurance (BHXH/BHYT/BHTN) − Personal Deduction (15,500,000 VND) − Dependent Deduction (6,200,000 VND × dependents) − Qualifying charitable donations.',
      },
      {
        label: '2026 5-Bracket Progressive Tax Schedule',
        detail:
          'Bracket 1 (0–10M): 5% · Bracket 2 (10M–30M): 10% · Bracket 3 (30M–60M): 20% · Bracket 4 (60M–100M): 30% · Bracket 5 (Over 100M): 35%.',
      },
      {
        label: 'Effective vs. Marginal Tax Rate',
        detail:
          'Your effective tax rate is Total PIT divided by Gross Income, showing the true average tax burden rather than only the top marginal bracket rate.',
      },
    ],
    legalNotes: [
      'Resident employees with labor contracts of 3 months or longer are taxed under the progressive 5-bracket schedule.',
      'Compliant allowances (such as statutory lunch allowance, uniform, and business travel expenses within policy limits) are excluded from assessable income.',
    ],
    workedExamples: [
      {
        title: 'Example 1: 20,000,000 VND/month income, 0 dependents',
        scenario:
          'Employee earning 20,000,000 VND/month with 10.5% compulsory insurance (2,100,000 VND) and no dependents.',
        calculationSummary:
          'Pre-tax income = 17,900,000 VND. Minus 15.5M personal deduction → Taxable income = 2,400,000 VND (entirely in Bracket 1 at 5%).',
        resultHighlight: 'Monthly PIT payable: 120,000 VND (only 0.6% effective tax rate).',
        relatedLink: {
          label: 'View full salary & employer breakdown in Gross – Net Calculator 2026',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Example 2: 45,000,000 VND/month income, 1 dependent',
        scenario:
          'Project manager earning 45,000,000 VND/month (Region I), official insurance 4,725,000 VND, 1 dependent.',
        calculationSummary:
          'Pre-tax = 40,275,000 VND. Total deductions = 21,700,000 VND → Taxable = 18,575,000 VND. Bracket 1 (10M × 5%) = 500,000 VND; Bracket 2 (8.575M × 10%) = 857,500 VND.',
        resultHighlight: 'Total monthly PIT: 1,357,500 VND.',
        relatedLink: {
          label: 'Check home loan affordability in the Bank Loan Calculator',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Example 3: Senior executive at 90,000,000 VND/month, 2 dependents',
        scenario:
          'Product director in HCMC earning 90,000,000 VND/month with 2 dependents (total deductions 27,900,000 VND).',
        calculationSummary:
          'Capped BHXH+BHYT = 4,807,000 VND; BHTN = 900,000 VND → Insurance = 5,707,000 VND. Taxable = 56,393,000 VND. B1: 500k; B2: 2M; B3 (26.393M × 20%): 5,278,600 VND.',
        resultHighlight: 'Total monthly PIT: 7,778,600 VND (8.64% effective rate on Gross).',
        relatedLink: {
          label: 'Compare with 1.5% e-commerce seller withholding tax in Shopee Fee Calculator',
          slug: '/tinh-phi-ban-hang-shopee/',
        },
      },
    ],
    faqs: [
      {
        question: 'At what monthly income do I start paying Vietnam PIT in 2026?',
        answer:
          'With 0 dependents and 10.5% official insurance, PIT begins once Gross salary exceeds ~17,318,000 VND/month (leaving over 15.5M VND pre-tax). With 1 dependent, the threshold rises to ~24,246,000 VND/month.',
      },
      {
        question: 'How does the 2026 5-bracket schedule improve on the old 7-bracket table?',
        answer:
          'Wider bracket intervals (10M, 30M, 60M, 100M) combined with higher deductions (15.5M / 6.2M) substantially lower monthly tax liabilities for most salaried workers.',
      },
      {
        question: 'Who qualifies as a registered dependent for the 6.2M VND deduction?',
        answer:
          'Children under 18, university students with low income, and non-working spouses or parents past retirement age (or unable to work) once registered for a dependent tax code.',
      },
      {
        question: 'Do I need to file annual PIT finalization myself?',
        answer:
          'If you have income from a single employer all year, you may authorize your company to finalize on your behalf. If you have multiple income sources or overpaid tax to reclaim, file directly via eTax Mobile or the Tax Portal.',
      },
    ],
  },
  '/tinh-bao-hiem-xa-hoi-1-lan/': {
    title: 'Vietnam One-Time Social Insurance (BHXH 1 Lần) Calculator 2026',
    shortTitle: 'Social Insurance Payout 2026',
    cardSummary:
      'Estimate lump-sum BHXH withdrawal across multiple contribution periods with statutory odd-month rounding under the 2024 Social Insurance Law.',
    seoTitle: 'Vietnam One-Time Social Insurance (BHXH) Payout Calculator 2026 – Tính Nhanh VN',
    seoDescription:
      'Calculate Vietnam lump-sum Social Insurance (BHXH 1 lần) payout for 2026 across multiple salary periods with official odd-month rounding and 2024 Social Insurance Law rules.',
    regulationNote: '2024 Social Insurance Law (41/2024/QH15) · Odd-month rounding (1–6m = 0.5y, 7–11m = 1y)',
    keywords: [
      'vietnam social insurance lump sum',
      'bhxh 1 lan 2026',
      'social insurance law 2024',
      'mbqtl average salary',
    ],
    formulaPoints: [
      {
        label: 'Average Monthly Contribution Salary (Mbqtl)',
        detail:
          'Mbqtl = Sum of (Months in each period × Monthly BHXH salary × Inflation adjustment factor) / Total contribution months.',
      },
      {
        label: 'Lump-Sum Payout Multiplier',
        detail:
          'Payout = (1.5 × Mbqtl × years before 2014) + (2.0 × Mbqtl × years from 2014 onward). Under 1 full year: 22% of total contributed salary, capped at 2 × Mbqtl.',
      },
      {
        label: 'Statutory Odd-Month Rounding Rule',
        detail:
          '1 to 6 odd months round to 0.5 year; 7 to 11 odd months round up to 1 full year. Odd months prior to 2014 are carried forward into the post-2014 period (2.0 multiplier).',
      },
    ],
    legalNotes: [
      'Under the 2024 Social Insurance Law (effective 01/07/2025): Workers enrolled before 01/07/2025 remain eligible for lump-sum withdrawal after 12 months of non-contribution if under 20 years of total contributions.',
      'Workers joining BHXH for the first time from 01/07/2025 onward may only withdraw lump-sum under special qualifying cases (reaching retirement age with under 15 years contributed, emigrating abroad, terminal illness, ≥ 81% disability, etc.).',
      'Disclaimer: This calculator provides an estimate based on your entered factors. Final payout is officially determined by the Vietnam Social Security agency (BHXH Việt Nam) using annual inflation adjustment coefficients.',
    ],
    workedExamples: [
      {
        title: 'Example 1: 3 years 4 months contributed between 2022 and 2025',
        scenario:
          '24 months (01/2022–12/2023) at 7,000,000 VND and 16 months (01/2024–04/2025) at 9,000,000 VND (factor 1.0).',
        calculationSummary:
          'Total = 40 months = 3y 4m → 4 odd months round to 0.5 year → 3.5 years. Mbqtl = 7,800,000 VND.',
        resultHighlight: 'Estimated lump-sum payout: 2 × 7,800,000 × 3.5 = 54,600,000 VND.',
        relatedLink: {
          label: 'Verify monthly BHXH deductions in Gross – Net Salary Calculator 2026',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Example 2: 4 years 8 months (rounding 7–11 odd months up to 1 year)',
        scenario:
          '56 consecutive months (01/2021–08/2025) with adjusted Mbqtl of 10,500,000 VND.',
        calculationSummary:
          '56 months = 4 years 8 months. Since 8 odd months fall in 7–11 months, it rounds up to 5 full years.',
        resultHighlight: 'Estimated payout: 2 × 10,500,000 × 5 = 105,000,000 VND.',
        relatedLink: {
          label: 'Project long-term growth of your payout in Compound Interest Calculator',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
      {
        title: 'Example 3: Contributions spanning both pre-2014 and post-2014',
        scenario:
          '2 years 3 months before 2014 and 5 years 5 months from 2014 onward with Mbqtl of 8,000,000 VND.',
        calculationSummary:
          'The 3 pre-2014 odd months carry over to post-2014 → 2 years at 1.5x plus 5y 8m (rounds to 6 years) at 2.0x.',
        resultHighlight: 'Estimated payout: (1.5 × 8M × 2) + (2 × 8M × 6) = 120,000,000 VND.',
        relatedLink: {
          label: 'Check 2026 Personal Income Tax when returning to salaried work',
          slug: '/tinh-thue-thu-nhap-ca-nhan/',
        },
      },
    ],
    faqs: [
      {
        question: 'Is a one-time BHXH payout subject to Personal Income Tax?',
        answer:
          'No. Lump-sum social insurance payouts are exempt from Vietnam Personal Income Tax (PIT).',
      },
      {
        question: 'How does the annual inflation adjustment coefficient affect the final payout?',
        answer:
          'Each year, the Ministry issues inflation adjustment coefficients (typically > 1.0 for older years) to revalue past salaries, so official payouts from the BHXH agency are generally higher than unadjusted 1.0 estimates.',
      },
      {
        question: 'Why is there a big jump between 6 odd months and 7 odd months?',
        answer:
          '6 odd months count as 0.5 year (1 month of Mbqtl), whereas 7 odd months round up to 1 full year (2 months of Mbqtl) — meaning just 1 extra month adds a full month of average salary.',
      },
      {
        question: 'Can I check my exact BHXH contribution history online?',
        answer:
          'Yes. You can view every contribution period and salary base inside the official VssID mobile app before submitting your claim via the National Public Service Portal or local BHXH office.',
      },
    ],
  },
  '/tinh-phi-ban-hang-shopee/': {
    title: 'Shopee Vietnam 2026 Seller Fee & Net Profit Calculator',
    shortTitle: 'Shopee Seller Fees 2026',
    cardSummary:
      'Calculate 2026 Shopee fixed fees, 6% payment fee, 3,000 VND infrastructure fee, Voucher Xtra, PiShip, 1.5% tax withholding, Break-even ROAS & target price.',
    seoTitle: 'Shopee Vietnam Seller Fee, Profit & Break-even ROAS Calculator 2026 – Tính Nhanh VN',
    seoDescription:
      'Calculate 2026 Shopee Vietnam seller fees: category fixed fee, 6% transaction fee, 3,000 VND infrastructure fee, Voucher Xtra 5.5%, PiShip 2,700 VND, 1.5% withheld tax, Break-even ROAS and recommended selling price.',
    regulationNote: '6% Payment Fee · 3,000 VND Infra Fee · 1.5% Tax Withholding · Reverse Target Pricing',
    keywords: [
      'shopee vietnam fees 2026',
      'shopee seller profit calculator',
      'voucher xtra 5.5%',
      'piship 2700',
      'break even roas shopee',
    ],
    formulaPoints: [
      {
        label: 'Fee Base Revenue = Selling Price − Shop Voucher',
        detail:
          'Category fixed fees (2%–17% depending on Normal Shop vs. Shopee Mall) and the 6% payment processing fee are charged on net order revenue after Shop vouchers.',
      },
      {
        label: 'Per-Order Fees & Optional Seller Programs',
        detail:
          'Infrastructure fee: 3,000 VND/order · PiShip (optional): 2,700 VND/order · Voucher Xtra (optional): 5.5% capped at 50,000 VND/item · Freeship Xtra Plus (optional): 7.85%.',
      },
      {
        label: 'Platform Tax Withholding (1.5%) & Break-Even ROAS',
        detail:
          'Individual/household sellers incur 1.5% tax withholding (1% VAT + 0.5% PIT) on revenue. Break-even ROAS = Net Revenue / Profit Before Ads.',
      },
    ],
    legalNotes: [
      'Switch to "Recommended Selling Price" mode to enter your COGS, packaging, fee toggles, and target net margin (%) to solve the exact listing price automatically.',
      'If your live Shopee Ads ROAS drops below Break-even ROAS, ad-driven orders are generating a net loss.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Normal Fashion Shop selling at 250,000 VND (COGS 110,000 VND)',
        scenario:
          'Fashion category (13.5% fixed fee), Voucher Xtra (5.5%), PiShip (2,700 VND), 1.5% tax withholding, 5,000 VND packaging, 0% Ads.',
        calculationSummary:
          'Fixed 33,750 + Payment 6% (15,000) + Infra 3,000 + Voucher Xtra 13,750 + PiShip 2,700 = 68,200 VND platform fees (27.28%). Tax 1.5% = 3,750 VND.',
        resultHighlight: 'Net wallet payout: 178,050 VND → Net profit: 63,050 VND (25.22% margin) · Break-even ROAS: 3.97x.',
        relatedLink: {
          label: 'Compare margin for the same item on the TikTok Shop 2026 Fee Calculator',
          slug: '/tinh-phi-san-tiktok-shop/',
        },
      },
      {
        title: 'Example 2: Beauty product at 400,000 VND (17% fixed fee) with 10% Shopee Ads',
        scenario:
          'Listing 400,000 VND, 20,000 VND Shop voucher (380,000 VND net revenue), COGS 140,000 VND, packaging 8,000 VND, 10% Ads.',
        calculationSummary:
          'Fixed 17% (64,600) + Payment 6% (22,800) + Infra 3,000 = 90,400 VND. Tax 1.5% = 5,700 VND. Ads 10% = 38,000 VND.',
        resultHighlight: 'Wallet payout: 283,900 VND → Net profit after Ads: 97,900 VND (25.76% margin).',
        relatedLink: {
          label: 'Calculate inventory working-capital loan costs in Bank Loan Calculator',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Example 3: Reverse "Recommended Price" for Home & Living (COGS 150,000 VND)',
        scenario:
          'Home category (10%), Voucher Xtra + 1.5% tax + 8% planned Ads, packaging 10,000 VND, targeting ≥ 20% net profit margin.',
        calculationSummary:
          'Total variable rates + target margin = 51%, solved backwards alongside the fixed 3,000 VND infrastructure fee.',
        resultHighlight: 'Recommended listing price: ~333,000 VND/item to secure a ≥ 20% net margin.',
        relatedLink: {
          label: 'Compare individual seller tax with salaried PIT in 2026 PIT Calculator',
          slug: '/tinh-thue-thu-nhap-ca-nhan/',
        },
      },
    ],
    faqs: [
      {
        question: 'Why is Shopee Voucher Xtra capped at 50,000 VND per item?',
        answer:
          'Voucher Xtra charges 5.5% of item revenue up to a hard cap of 50,000 VND/item so higher-ticket items (above ~910,000 VND) are not overly penalized by percentage fees.',
      },
      {
        question: 'What taxes are included in the 1.5% platform withholding rate?',
        answer:
          'For goods sold by household or individual sellers in Vietnam, the 1.5% revenue withholding comprises 1.0% Value Added Tax (VAT / GTGT) and 0.5% Personal Income Tax (PIT / TNCN).',
      },
      {
        question: 'How should I interpret Break-even ROAS?',
        answer:
          'Break-even ROAS is the minimum revenue required per 1 VND spent on ads to break even. A Break-even ROAS of 4.0x means your ads only become profitable once actual ROAS exceeds 4.0x.',
      },
      {
        question: 'How do Shopee Mall fees differ from Normal Shop fees?',
        answer:
          'Shopee Mall stores typically pay 1.5%–2.0% higher category fixed fees than Normal Shops in exchange for official Mall badging, traffic priority, and buyer trust.',
      },
    ],
  },
  '/tinh-phi-san-tiktok-shop/': {
    title: 'TikTok Shop Vietnam 2026 Fee & Creator Affiliate Calculator',
    shortTitle: 'TikTok Shop Fees 2026',
    cardSummary:
      'Break down TikTok Shop category commission, 6% transaction fee, 3,000 VND order processing fee, Creator Affiliate %, 1.5% tax, and return-adjusted profit.',
    seoTitle: 'TikTok Shop Vietnam Fee, Affiliate & Return-Adjusted Profit 2026 – Tính Nhanh VN',
    seoDescription:
      'Calculate 2026 TikTok Shop Vietnam fees: Normal/Mall category commission, 6% transaction fee, 3,000 VND processing fee, Creator Affiliate commission, 1.5% tax withholding, return rate impact, and Break-even ROAS.',
    regulationNote: '6% Transaction Fee · 3,000 VND Order Fee · Creator Affiliate · Return-Adjusted Profit',
    keywords: [
      'tiktok shop vietnam fees 2026',
      'tiktok affiliate commission',
      'return rate profit calculator',
      'tiktok shop roas',
    ],
    formulaPoints: [
      {
        label: 'Seller Revenue vs. Buyer Payment',
        detail:
          'Seller Revenue = Listing Price − Shop Discount. Buyer Payment = Seller Revenue − TikTok Platform Voucher (platform vouchers are funded by TikTok and do not reduce seller revenue).',
      },
      {
        label: '2026 TikTok Shop Vietnam Fee Stack',
        detail:
          'Category commission (% by Normal/Mall tier) + 6% transaction fee + 3,000 VND order processing fee + Creator Affiliate commission (%) + 1.5% individual/household seller tax withholding.',
      },
      {
        label: 'Return-Adjusted Expected Profit',
        detail:
          'Returned orders incur unrecoverable packaging and ad costs. Expected Profit/Order = (1 − Return Rate) × Profit on Delivered Order − Return Rate × (Packaging + Ads).',
      },
    ],
    legalNotes: [
      'When offering 10%–15% Creator Affiliate commissions on livestreams or short videos, verify total stacked deductions to avoid negative contribution margins.',
      'Return/failed-delivery rates on TikTok Shop typically range from 5%–15% depending on category; always price with a realistic return buffer.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Fashion item at 299,000 VND with 10% Creator Affiliate',
        scenario:
          'Normal Fashion shop (9% commission), 30,000 VND TikTok platform voucher, COGS 115,000 VND, packaging 6,000 VND, 8% return rate, 1.5% tax.',
        calculationSummary:
          'Commission 9% (26,910) + Transaction 6% on 269k (16,140) + Processing 3,000 + Affiliate 10% (29,900) + Tax 1.5% (4,485) = 80,435 VND total deductions.',
        resultHighlight: 'Delivered payout: 218,565 VND → Delivered profit: 97,565 VND → Return-adjusted profit: 89,280 VND.',
        relatedLink: {
          label: 'Compare fees on the same SKU in the Shopee 2026 Fee Calculator',
          slug: '/tinh-phi-ban-hang-shopee/',
        },
      },
      {
        title: 'Example 2: TikTok Shop Mall Beauty SKU at 450,000 VND with 15% Video Ads',
        scenario:
          'TikTok Shop Mall (12.5% commission), 20,000 VND shop discount, COGS 150,000 VND, 8% Affiliate, 15% Ads, 6% return rate.',
        calculationSummary:
          'Seller revenue 430,000 VND. Platform + Affiliate + Tax = 123,300 VND. Ads = 64,500 VND.',
        resultHighlight: 'Remains profitable after returns with pre-return Break-even ROAS around 2.85x.',
        relatedLink: {
          label: 'Calculate working-capital financing in Bank Loan Calculator',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Example 3: Low-ticket 99,000 VND accessory — impact of 3,000 VND fee & 15% returns',
        scenario:
          '99,000 VND accessory, COGS 42,000 VND, packaging 5,000 VND, 9% commission, 10% Affiliate, 15% returns.',
        calculationSummary:
          'The flat 3,000 VND processing fee equals 3.03% of revenue, and a 15% return rate sharply compresses unit profit.',
        resultHighlight: 'Bundle 2–3 items into combos to dilute fixed per-order processing and packaging costs.',
        relatedLink: {
          label: 'Reinvest store profits with the Compound Interest Calculator',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
    ],
    faqs: [
      {
        question: 'Does a TikTok-funded platform voucher reduce my seller revenue?',
        answer:
          'No. Platform-subsidized vouchers lower the buyer checkout total while TikTok reimburses the seller upon completed delivery. Only Shop discounts reduce seller revenue.',
      },
      {
        question: 'Do sellers pay Creator Affiliate commission on returned orders?',
        answer:
          'No — Creator Affiliate commissions only settle on completed, non-returned orders. However, sellers still absorb packaging labor, materials, and ad spend on returned parcels.',
      },
      {
        question: 'Why monitor Return-Adjusted Break-even ROAS?',
        answer:
          'Because ad spend is charged on all orders including returned ones. Return-Adjusted Break-even ROAS gives you a safer ROAS floor before scaling paid campaigns.',
      },
      {
        question: 'When does the 1.5% tax withholding apply on TikTok Shop Vietnam?',
        answer:
          'Under Vietnam e-commerce tax withholding rules for household and individual goods sellers, 1.5% (1% VAT + 0.5% PIT) is withheld on gross goods revenue.',
      },
    ],
  },
  '/tinh-lai-suat-vay-ngan-hang/': {
    title: 'Vietnam Bank Loan & Installment Interest Calculator',
    shortTitle: 'Bank Loan & Installments',
    cardSummary:
      'Compare Reducing Balance vs. Flat Rate loans with optional 0% promotional grace periods and a complete monthly amortization schedule.',
    seoTitle: 'Bank Loan & Monthly Installment Calculator (Reducing vs. Flat) – Tính Nhanh VN',
    seoDescription:
      'Calculate bank loan payments, total interest, and full monthly amortization schedules comparing Reducing Balance (Dư nợ giảm dần) and Flat Rate (Lãi phẳng) methods with optional 0% grace months.',
    regulationNote: 'Reducing Balance & Flat Rate · Optional 0% Promo Period · Full Monthly Schedule',
    keywords: [
      'vietnam bank loan calculator',
      'reducing balance vs flat rate',
      'mortgage amortization vietnam',
      'installment calculator',
    ],
    formulaPoints: [
      {
        label: 'Reducing Balance Method (Dư nợ giảm dần)',
        detail:
          'Monthly Principal = Loan / Months. Monthly Interest = Remaining Balance × (Annual Rate / 12). Total monthly payment decreases steadily every month.',
      },
      {
        label: 'Flat Rate Method (Lãi phẳng)',
        detail:
          'Monthly Principal = Loan / Months. Fixed Monthly Interest = Original Loan × (Annual Rate / 12). Total interest is nearly double that of a reducing balance loan at the same nominal %.',
      },
      {
        label: '0% Promotional Grace Period',
        detail:
          'During 0% promotional months, only monthly principal is paid; interest begins accruing on the remaining balance once the promo period ends.',
      },
    ],
    legalNotes: [
      'Vietnamese mortgages and auto loans typically offer fixed preferential rates for the first 12–24 months before switching to a floating rate (12-month deposit rate + 3%–4% margin).',
      'Aim to keep total monthly debt service below 35%–45% of household Net income for cash-flow resilience.',
    ],
    workedExamples: [
      {
        title: 'Example 1: 1.5B VND home mortgage over 15 years (180 months) at 8.5%/year',
        scenario: 'Reducing balance loan of 1,500,000,000 VND at 8.5%/year, no promo period.',
        calculationSummary:
          'Monthly principal = 8,333,333 VND. First-month interest = 10,625,000 VND → Month 1 payment = 18,958,333 VND, dropping ~59,000 VND each subsequent month.',
        resultHighlight: 'Total 15-year interest: ~961,562,500 VND · Total repayment: ~2,461,562,500 VND.',
        relatedLink: {
          label: 'Compare against take-home pay in Gross – Net Salary Calculator 2026',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Example 2: 100M VND consumer loan (24 months, 12%/year) — Reducing vs. Flat Rate',
        scenario: 'Same 12% nominal annual rate over 24 months under both calculation methods.',
        calculationSummary:
          'Reducing balance total interest = 12,500,000 VND. Flat rate interest = 1,000,000 VND/month × 24 = 24,000,000 VND.',
        resultHighlight: 'Flat rate costs +11,500,000 VND extra (almost 2x) for the exact same nominal rate.',
        relatedLink: {
          label: 'Compare borrowing vs. saving in Compound Interest Calculator',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
      {
        title: 'Example 3: 36M VND appliance installment (12 months) with 3 promo months at 0%',
        scenario: 'Reducing balance over 12 months: first 3 months at 0%, remaining 9 months at 14%/year.',
        calculationSummary:
          'Principal drops to 27,000,000 VND during the 3 interest-free months before interest starts in month 4.',
        resultHighlight: 'Total interest drops to ~1,575,000 VND (nearly half compared to no promo).',
        relatedLink: {
          label: 'Estimate monthly electricity cost in the EVN 5-Tier Electricity Calculator',
          slug: '/tinh-tien-dien-sinh-hoat/',
        },
      },
    ],
    faqs: [
      {
        question: 'What is the main difference between Reducing Balance and Flat Rate?',
        answer:
          'Under Reducing Balance, interest is charged strictly on unpaid remaining principal so interest shrinks every month. Under Flat Rate, interest stays fixed on the original loan amount until the final month.',
      },
      {
        question: 'Do Vietnamese banks charge early repayment penalties?',
        answer:
          'Most banks charge a 1%–3% prepayment penalty on prepaid principal during the first 3–5 years, often waiving the fee after year 5.',
      },
      {
        question: 'What is a 1%/month flat rate equivalent to on a reducing balance basis?',
        answer:
          'A 1%/month flat rate (12% nominal) translates to roughly 21%–22%/year in true effective reducing-balance APR.',
      },
      {
        question: 'Is a longer or shorter mortgage tenure better?',
        answer:
          'A longer tenure (15–20 years) lowers mandatory monthly outflows and protects against income shocks; you can still make voluntary early principal repayments once penalty periods end.',
      },
    ],
  },
  '/tinh-lai-suat-kep-online/': {
    title: 'Compound Interest & Wealth Accumulation Calculator',
    shortTitle: 'Compound Interest Calculator',
    cardSummary:
      'Project long-term wealth with initial capital, monthly contributions, flexible compounding frequency, interactive growth chart, and yearly ledger.',
    seoTitle: 'Compound Interest & Savings Growth Calculator Online – Tính Nhanh VN',
    seoDescription:
      'Calculate compound interest with initial principal, monthly contributions, annual return rate, and compounding frequency, complete with an interactive yearly chart and breakdown table.',
    regulationNote: 'Daily / Monthly / Quarterly / Annual Compounding · Interactive Yearly Chart',
    keywords: [
      'compound interest calculator',
      'savings plan vietnam',
      'wealth growth chart',
      'monthly investment pmt',
    ],
    formulaPoints: [
      {
        label: 'Compound Growth on Initial Principal',
        detail:
          'A = P × (1 + r / n)^(n × t), where P is initial principal, r is annual rate, n is compounding periods per year, and t is years invested.',
      },
      {
        label: 'Monthly Recurring Contributions (PMT)',
        detail:
          'Regular monthly additions compound over every remaining period, accelerating balance growth exponentially in the second half of your timeline.',
      },
      {
        label: 'Rule of 72 Quick Doubling Estimate',
        detail:
          'Years to double ≈ 72 / Annual Interest Rate (%). At 10%/year, invested capital doubles approximately every 7.2 years.',
      },
    ],
    legalNotes: [
      'In Vietnam, bank term deposits typically yield 5%–7%/year, balanced bond/open-ended funds 8%–11%/year, and long-term equity/ETF portfolios higher with short-term volatility.',
      'Subtract expected inflation (~3%–4%/year) to estimate real purchasing power for long-term retirement goals.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Saving 5,000,000 VND/month for 10 years (50M start, 8%/year)',
        scenario:
          'Starting with 50M VND and contributing 5M VND monthly at 8%/year compounded monthly.',
        calculationSummary:
          'Total self-contributed principal = 650,000,000 VND. Accumulated compound interest reaches ~375,700,000 VND.',
        resultHighlight: 'Ending balance after 10 years: ~1,025,700,000 VND (crossing the 1 billion VND milestone).',
        relatedLink: {
          label: 'Budget your monthly savings from Net pay in Gross – Net Calculator 2026',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Example 2: 20-year retirement fund with 8M VND/month at 10%/year',
        scenario: '100M VND initial capital plus 8M VND/month for 20 years compounded monthly.',
        calculationSummary:
          'Total principal contributed = 2,020,000,000 VND. Compound returns exceed 2.3x your contributed cash.',
        resultHighlight: 'Ending balance after 20 years: ~6,807,000,000 VND (>70% generated by interest).',
        relatedLink: {
          label: 'Review statutory retirement benefits in the BHXH 1-Time Calculator',
          slug: '/tinh-bao-hiem-xa-hoi-1-lan/',
        },
      },
      {
        title: 'Example 3: Starting 5 years earlier at 3M VND/month (9%/year)',
        scenario: 'Investor A invests for 20 years vs. Investor B for 15 years (starting from 0 VND).',
        calculationSummary:
          '15 years reaches ~1.135B VND (540M principal). 20 years reaches ~2.004B VND (720M principal).',
        resultHighlight: 'Adding just 180M VND over 5 extra years creates nearly +870M VND more final wealth.',
        relatedLink: {
          label: 'Compare investing vs. loan interest cost in Bank Loan Calculator',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
    ],
    faqs: [
      {
        question: 'How much difference does monthly vs. annual compounding make?',
        answer:
          'At a 10% nominal rate, monthly compounding yields a 10.47% effective annual return (+0.47% higher than annual compounding), growing significantly over 10–20 years.',
      },
      {
        question: 'Which variable matters most: starting amount, return rate, or time?',
        answer:
          'Time sits in the exponent of compound interest. Starting earlier with smaller consistent contributions frequently beats waiting to invest a larger lump sum later.',
      },
      {
        question: 'Is bank deposit interest taxed under Vietnam Personal Income Tax?',
        answer:
          'No. Interest earned on savings deposits at licensed commercial banks and credit institutions in Vietnam is exempt from PIT.',
      },
      {
        question: 'How can I stay consistent with monthly investing?',
        answer:
          'Automate transferring 15%–25% of your Net salary into a recurring savings or open-ended fund account on payday before discretionary spending.',
      },
    ],
  },
  '/tinh-tien-dien-sinh-hoat/': {
    title: 'EVN Vietnam Household Electricity Bill Calculator (New 5-Tier Tariff)',
    shortTitle: 'EVN 5-Tier Electricity Bill',
    cardSummary:
      'Calculate household EVN electricity bills under the new 5-tier tariff effective 01/11/2026 (Decision 2892/QĐ-BCT) with meter readings & 8% VAT.',
    seoTitle: 'EVN Vietnam 5-Tier Household Electricity Bill Calculator (Nov 2026) – Tính Nhanh VN',
    seoDescription:
      'Calculate Vietnam EVN household electricity bills using the new 5-tier tariff effective 01/11/2026 (Decision 2892/QĐ-BCT) with direct kWh or meter readings, shared household quotas, and 8% VAT.',
    regulationNote: 'Decision 2892/QĐ-BCT · Effective 01/11/2026 · New 5-Tier Structure · 8% VAT',
    keywords: [
      'evn electricity bill vietnam 2026',
      'new 5 tier electricity tariff',
      'decision 2892 qd-bct',
      'vietnam kwh calculator',
    ],
    formulaPoints: [
      {
        label: 'New 5-Tier EVN Household Tariff (before VAT, effective 01/11/2026)',
        detail:
          'Tier 1 (0–100 kWh): 1,901 VND/kWh · Tier 2 (101–200 kWh): 2,289 VND/kWh · Tier 3 (201–400 kWh): 2,894 VND/kWh · Tier 4 (401–700 kWh): 3,456 VND/kWh · Tier 5 (701+ kWh): 3,844 VND/kWh.',
      },
      {
        label: 'Shared Meter Household Quota Scaling',
        detail:
          'When multiple registered households (or registered student/tenant quotas) share 1 EVN meter, each tier limit multiplies by the number of registered households.',
      },
      {
        label: 'Value Added Tax (8% VAT)',
        detail:
          'Total Payable = Sum of all 5 tiers before VAT + 8% VAT (toggleable if you only need pre-tax electricity cost).',
      },
    ],
    legalNotes: [
      'The new 5-tier tariff replaces the old 6-tier structure and expands Tier 1 from 50 kWh to 100 kWh, making bills easier to track for low and medium usage households.',
      'For rented rooms where the landlord has not registered tenant household quotas, EVN regulations specify applying the flat Tier 3 retail rate (2,894 VND/kWh before VAT).',
    ],
    workedExamples: [
      {
        title: 'Example 1: Standard apartment using 250 kWh/month (1 household, 8% VAT)',
        scenario: 'Two-person apartment with nightly AC, fridge, and washer totaling 250 kWh.',
        calculationSummary:
          'T1 (100 × 1,901 = 190,100) + T2 (100 × 2,289 = 228,900) + T3 (50 × 2,894 = 144,700) = 563,700 VND pre-VAT + 45,096 VND VAT (8%).',
        resultHighlight: 'Total bill: 608,796 VND (average ~2,435 VND/kWh incl. VAT).',
        relatedLink: {
          label: 'Budget household utilities alongside Net income in Gross – Net 2026',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Example 2: Summer peak usage of 520 kWh/month (1 household, 8% VAT)',
        scenario: 'Family of four running two air conditioners during hot summer months.',
        calculationSummary:
          'T1: 190,100 + T2: 228,900 + T3 (200 kWh): 578,800 + T4 (120 × 3,456): 414,720 = 1,412,520 VND pre-VAT + 113,002 VND VAT.',
        resultHighlight: 'Total bill: 1,525,522 VND (average ~2,934 VND/kWh incl. VAT).',
        relatedLink: {
          label: 'Calculate installment payments for Inverter AC upgrades in Bank Loan Calculator',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Example 3: Two households sharing 1 meter consuming 500 kWh',
        scenario: 'Meter registered for 2 households doubles Tier 1 to 200 kWh and Tier 2 to 200 kWh.',
        calculationSummary:
          '200 kWh T1 (380,200) + 200 kWh T2 (457,800) + 100 kWh T3 (289,400) = 1,127,400 VND pre-VAT + 8% VAT (90,192 VND).',
        resultHighlight: 'Total payable: 1,217,592 VND — saving over 235,000 VND vs. single-household quota.',
        relatedLink: {
          label: 'Check billing dates & lunar dates in the Vietnamese Lunar Calendar Converter',
          slug: '/doi-ngay-duong-sang-am/',
        },
      },
    ],
    faqs: [
      {
        question: 'When does EVN’s new 5-tier household electricity tariff take effect?',
        answer:
          'Decision 2892/QĐ-BCT introduces the streamlined 5-tier retail household tariff effective November 1, 2026, replacing the prior 6-tier schedule.',
      },
      {
        question: 'What changed most between the old 6-tier and new 5-tier tariff?',
        answer:
          'The former 0–50 kWh and 51–100 kWh tiers merged into a single Tier 1 (0–100 kWh at 1,901 VND/kWh), while the highest tier now starts at 701+ kWh (3,844 VND/kWh) to encourage energy conservation among very high consumers.',
      },
      {
        question: 'Why might my actual EVN bill vary slightly if the billing cycle is not 30 days?',
        answer:
          'EVN prorates each tier’s kWh threshold proportionally to the exact number of calendar days between meter readings.',
      },
      {
        question: 'How can renters ensure fair electricity pricing?',
        answer:
          'Tenants with lease contracts of 12+ months and temporary residence registration can request landlords to register household quotas with EVN (every 4 tenants count as 1 household quota).',
      },
    ],
  },
  '/doi-ngay-duong-sang-am/': {
    title: 'Gregorian to Vietnamese Lunar Calendar Converter (UTC+7)',
    shortTitle: 'Vietnamese Lunar Calendar',
    cardSummary:
      'Accurate Gregorian → Vietnamese Lunar date conversion (UTC+7, 1900–2100) displaying Leap Months, Can Chi (Heavenly Stems & Earthly Branches), Zodiac, and Five Elements.',
    seoTitle: 'Gregorian to Vietnamese Lunar Calendar Converter (UTC+7, 1900–2100) – Tính Nhanh VN',
    seoDescription:
      'Convert any Gregorian date (1900–2100) to the Vietnamese Lunar Calendar (UTC+7) with accurate Leap Month detection, Can Chi year/month/day, Vietnamese Zodiac animal, and Five Elements (Ngũ Hành).',
    regulationNote: 'Astronomical Vietnam Time (UTC+7) · 1900–2100 · Leap Month, Can Chi & Ngũ Hành',
    keywords: [
      'vietnamese lunar calendar converter',
      'solar to lunar date vietnam',
      'can chi calculator',
      'tet nguyen dan 2027',
      'leap lunar month',
    ],
    formulaPoints: [
      {
        label: 'Vietnam Standard Time (UTC+7) Astronomy',
        detail:
          'New Moon (Sóc) and Solar Term longitudes are computed strictly at 105°E (UTC+7), preventing 1-day discrepancies against Beijing-time (UTC+8) calendars.',
      },
      {
        label: 'Leap Months (Tháng Nhuận) & 29/30-Day Months',
        detail:
          'Each lunar month spans 29 days (short) or 30 days (full). A leap month occurs in a lunar cycle between Winter Solstices that contains no major solar term.',
      },
      {
        label: 'Sexagenary Cycle (Can Chi) & Five Elements (Ngũ Hành)',
        detail:
          'Maps 10 Heavenly Stems (Thiên Can) and 12 Earthly Branches (Địa Chi) for Year, Month, and Day alongside the 60-year Nạp Âm Five Elements table.',
      },
    ],
    legalNotes: [
      'Covers every calendar date accurately across 201 years from January 1, 1900 to December 31, 2100.',
      'Ideal for checking Lunar birthdays, Tet Nguyen Dan dates, family anniversaries, and traditional Vietnamese festivals.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Tet Nguyen Dan 2026 (Year of the Fire Horse – Bính Ngọ)',
        scenario: 'Convert February 17, 2026 (Gregorian) to the Vietnamese Lunar Calendar.',
        calculationSummary:
          'Under UTC+7 New Moon calculations, 17/02/2026 marks the first day of Lunar Month 1 in Bính Ngọ.',
        resultHighlight: '17/02/2026 = Lunar 01/01/2026 (Year Bính Ngọ · Element: Thiên Hà Thủy).',
        relatedLink: {
          label: 'Calculate Tet bonus tax impact in the Gross – Net Salary Calculator 2026',
          slug: '/tinh-luong-gross-sang-net/',
        },
      },
      {
        title: 'Example 2: Upcoming Tet Nguyen Dan 2027 (Year of the Goat – Đinh Mùi)',
        scenario: 'Verify February 6, 2027 (Gregorian) to plan holiday travel bookings.',
        calculationSummary:
          'The first New Moon of Lunar Year Đinh Mùi falls on 06/02/2027 in Vietnam UTC+7.',
        resultHighlight: '06/02/2027 = Lunar 01/01/2027 (Year Đinh Mùi · Zodiac: Goat).',
        relatedLink: {
          label: 'Plan holiday financing or savings in the Bank Loan Calculator',
          slug: '/tinh-lai-suat-vay-ngan-hang/',
        },
      },
      {
        title: 'Example 3: Checking a Leap Lunar Month (25/07/2025)',
        scenario: 'Vietnamese Lunar Year Ất Tỵ (2025) includes a Leap Month 6 (Tháng 6 nhuận).',
        calculationSummary:
          'Solar term analysis flags the lunar month starting 25/07/2025 as Leap Month 6.',
        resultHighlight: '25/07/2025 = Lunar 01/06 (Leap) / 2025 (Year Ất Tỵ).',
        relatedLink: {
          label: 'Check personal wellness metrics in the Asia-Pacific BMI Calculator',
          slug: '/tinh-chi-so-bmi-online/',
        },
      },
    ],
    faqs: [
      {
        question: 'Why does the Vietnamese Lunar Calendar occasionally differ by 1 day from the Chinese calendar?',
        answer:
          'Vietnam observes UTC+7 whereas China uses UTC+8. Whenever an astronomical New Moon occurs between 23:00 and 23:59 Vietnam time (00:00–00:59 next day Beijing time), the first day of the lunar month differs by 1 day.',
      },
      {
        question: 'Why do Lunar Leap Months occur every 2–3 years?',
        answer:
          'A standard 12-month lunar year is ~354 days, roughly 11 days shorter than a solar year. Inserting a 13th leap month every 2–3 years keeps Lunar festivals aligned with the seasons.',
      },
      {
        question: 'Does the Vietnamese Zodiac differ from the Chinese Zodiac?',
        answer:
          'In Vietnam, the 4th Earthly Branch (Mão) represents the Cat (Mèo) rather than the Rabbit, and the 2nd branch (Sửu) is commonly represented by the Water Buffalo (Trâu).',
      },
      {
        question: 'Can I look up Lunar birthdays from past decades like 1960–2005?',
        answer:
          'Yes — simply pick or type any Gregorian date between 1900 and 2100 for instant conversion.',
      },
    ],
  },
  '/tinh-diem-xet-tot-nghiep-thpt/': {
    title: 'Vietnam High School (THPT) Graduation Score Calculator',
    shortTitle: 'THPT Graduation Score',
    cardSummary:
      'Compute Vietnam THPT graduation score (ĐXTN) combining 4 exam subjects, weighted Grade 10–12 GPA (1–2–3), priority & incentive points, and pass checks.',
    seoTitle: 'Vietnam THPT High School Graduation Score Calculator (ĐXTN) – Tính Nhanh VN',
    seoDescription:
      'Calculate Vietnam High School (THPT) graduation scores under MOET Circular 24/2024: 4 exam subjects, Grade 10–12 weighted GPA (1-2-3), priority & incentive points, failing-score (>1.0) and ≥5.00 pass checks.',
    regulationNote: 'MOET Circular 24/2024/TT-BGDĐT · 50% Exam + 50% Grade 10–12 GPA · Pass ≥ 5.00',
    keywords: [
      'vietnam thpt graduation score',
      'dxtn calculator',
      'high school exam vietnam',
      'weighted gpa grade 10 11 12',
    ],
    formulaPoints: [
      {
        label: 'Weighted High School GPA (Grades 10, 11, 12)',
        detail: 'Weighted GPA = (GPA_10 × 1 + GPA_11 × 2 + GPA_12 × 3) / 6.',
      },
      {
        label: 'Official THPT Graduation Score Formula (ĐXTN)',
        detail:
          'ĐXTN = [ ((Sum of 4 Exam Scores + Incentive Points) / 4 + Weighted GPA) / 2 ] + Priority Points, rounded to 2 decimal places.',
      },
      {
        label: 'Two Mandatory Graduation Thresholds',
        detail:
          'Every single exam subject must be strictly above 1.0 (no failing score ≤ 1.0) AND final ĐXTN must be ≥ 5.00.',
      },
    ],
    legalNotes: [
      'Under the updated MOET curriculum rules, transcript GPA accounts for 50% of the final score across all 3 high school years (weighted 1–2–3).',
      'Inputs accept both comma (8,25) and dot (8.25) decimal formats.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Solid student with 7.25 exam average and steady 3-year GPA',
        scenario:
          'Math 7.5 · Literature 7.0 · English 7.5 · Physics 7.0. GPA 10 = 7.6, GPA 11 = 7.8, GPA 12 = 8.2. No bonus points.',
        calculationSummary:
          'Exam avg = 7.25. Weighted GPA = (7.6 + 2×7.8 + 3×8.2) / 6 = 7.967. ĐXTN = (7.25 + 7.967) / 2 = 7.608.',
        resultHighlight: 'Final ĐXTN: 7.61 → Eligible to graduate THPT.',
        relatedLink: {
          label: 'Track study-season wellness in the Asia-Pacific BMI Calculator',
          slug: '/tinh-chi-so-bmi-online/',
        },
      },
      {
        title: 'Example 2: Student with 1.5 incentive points (ĐKK) and 0.25 priority points (ĐƯT)',
        scenario:
          '4-subject total = 22.0 (avg 5.50), all subjects > 1.0; weighted GPA = 6.80; ĐKK = 1.5; ĐƯT = 0.25.',
        calculationSummary:
          '(22.0 + 1.5) / 4 = 5.875. Average with GPA 6.80 = 6.3375. Plus 0.25 priority = 6.5875.',
        resultHighlight: 'Final ĐXTN: 6.59 → Eligible to graduate THPT.',
        relatedLink: {
          label: 'Check exam dates on the Vietnamese Lunar Calendar Converter',
          slug: '/doi-ngay-duong-sang-am/',
        },
      },
      {
        title: 'Example 3: Failing-score trap (1.0 in one subject despite ĐXTN ≥ 5.00)',
        scenario:
          'Literature 7.5 · History 7.0 · Geography 7.5 but Math = 1.0; 3-year GPA = 7.5.',
        calculationSummary:
          'Even though the numeric formula outputs 6.63 (≥ 5.00), Math = 1.0 triggers the failing-score disqualification rule (≤ 1.0).',
        resultHighlight: 'Status: Not eligible to graduate due to failing score in Math.',
        relatedLink: {
          label: 'Plan student savings goals in the Compound Interest Calculator',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
    ],
    faqs: [
      {
        question: 'What counts as a failing score (điểm liệt) on the THPT exam?',
        answer:
          'Any exam score of 1.0 or below (≤ 1.0) is a disqualifying failing score. Scoring 1.0 in even one subject prevents graduation regardless of your overall average.',
      },
      {
        question: 'Why is Grade 12 weighted 3x while Grade 10 is weighted 1x?',
        answer:
          'Circular 24/2024/TT-BGDĐT weights Grades 10, 11, and 12 as 1–2–3 to reward consistent effort across all three years while placing greatest emphasis on senior-year performance.',
      },
      {
        question: 'What is the maximum Incentive Point (ĐKK) allowance?',
        answer:
          'Qualified academic competition awards or vocational certificates add up to 4.0 incentive points, divided by 4 in the exam component of the formula.',
      },
      {
        question: 'Is ĐXTN the same as my University Admission score?',
        answer:
          'No. ĐXTN only determines high school graduation eligibility; university admissions use specific 3-subject combinations (e.g., A00, D01), aptitude tests, or institutional admissions criteria.',
      },
    ],
  },
  '/tinh-chi-so-bmi-online/': {
    title: 'Asia-Pacific BMI Calculator Online (IDI & WPRO Standard)',
    shortTitle: 'Asia-Pacific BMI Calculator',
    cardSummary:
      'Evaluate body mass index using Asia-Pacific (IDI & WPRO) thresholds tailored for Vietnamese adults, with healthy weight range and target kg delta.',
    seoTitle: 'Asia-Pacific BMI Calculator Online (IDI & WPRO) – Tính Nhanh VN',
    seoDescription:
      'Calculate BMI online using Asia-Pacific (IDI & WPRO) thresholds ideal for Vietnamese adults: body category gauge, healthy weight range for your height, and recommended weight adjustment.',
    regulationNote: 'IDI & WPRO Asia-Pacific Thresholds (<18.5 / 18.5–22.9 / 23.0–24.9 / ≥25.0)',
    keywords: [
      'asia pacific bmi calculator',
      'bmi vietnam standard',
      'healthy weight range',
      'idi wpro bmi',
    ],
    formulaPoints: [
      {
        label: 'Body Mass Index (BMI) Formula',
        detail: 'BMI = Weight (kg) / [ Height (m) × Height (m) ], rounded to 1 decimal place.',
      },
      {
        label: 'Asia-Pacific Classification (IDI & WPRO)',
        detail:
          'Under 18.5: Underweight · 18.5–22.9: Normal · 23.0–24.9: Overweight (At Risk) · 25.0–29.9: Obese Class I · 30.0+: Obese Class II.',
      },
      {
        label: 'Healthy Weight Range for Your Height',
        detail:
          'Minimum healthy weight = 18.5 × (Height in m)² · Maximum healthy weight = 22.9 × (Height in m)².',
      },
    ],
    legalNotes: [
      'The Asia-Pacific standard sets lower overweight (23.0) and obesity (25.0) cutoffs than the global WHO scale (25.0 / 30.0) because Asian populations face higher metabolic risk at lower BMI levels.',
      'BMI applies primarily to adults aged 18+; it should not be used alone for pregnant women, competitive bodybuilders with high muscle mass, or growing children.',
    ],
    workedExamples: [
      {
        title: 'Example 1: Adult male 170 cm tall weighing 62 kg',
        scenario: '28-year-old office worker, height 1.70 m, weight 62 kg.',
        calculationSummary:
          'BMI = 62 / (1.70²) = 21.45 → 21.5. Healthy weight range for 170 cm is 53.5–66.2 kg.',
        resultHighlight: 'BMI = 21.5 → Normal (Healthy), right inside the ideal range.',
        relatedLink: {
          label: 'Look up lunar birthday & elements in Vietnamese Lunar Calendar Converter',
          slug: '/doi-ngay-duong-sang-am/',
        },
      },
      {
        title: 'Example 2: Adult female 158 cm tall weighing 44 kg',
        scenario: 'University student, 1.58 m tall, 44 kg checking for underweight risk.',
        calculationSummary:
          'BMI = 44 / (1.58²) = 17.6 (< 18.5). Minimum healthy weight is 18.5 × 2.4964 = 46.2 kg.',
        resultHighlight: 'BMI = 17.6 → Underweight. Aim to gain at least 2.2 kg.',
        relatedLink: {
          label: 'Calculate high school graduation scores in THPT Score Calculator',
          slug: '/tinh-diem-xet-tot-nghiep-thpt/',
        },
      },
      {
        title: 'Example 3: Male 172 cm weighing 76 kg — Asia-Pacific vs. WHO cutoff',
        scenario: '1.72 m tall, 76 kg checking cardiometabolic weight classification.',
        calculationSummary:
          'BMI = 76 / (1.72²) = 25.7. Under Asia-Pacific cutoffs (≥ 25.0), this enters Obese Class I; max normal weight is 67.7 kg.',
        resultHighlight: 'BMI = 25.7 → Obese Class I. Losing ~8.3 kg returns to the normal range.',
        relatedLink: {
          label: 'Plan a long-term health emergency fund in Compound Interest Calculator',
          slug: '/tinh-lai-suat-kep-online/',
        },
      },
    ],
    faqs: [
      {
        question: 'Why should Vietnamese adults use the Asia-Pacific BMI scale instead of global WHO cutoffs?',
        answer:
          'Clinical studies show Asian populations tend to carry higher visceral fat and face elevated type-2 diabetes and cardiovascular risk at lower BMI values, making 18.5–22.9 a safer normal range.',
      },
      {
        question: 'Does BMI use different cutoffs for men vs. women?',
        answer:
          'The BMI formula and IDI & WPRO cutoffs are identical for adult men and women, though pairing BMI with waist circumference (Asian guidelines: <90 cm for men, <80 cm for women) adds valuable accuracy.',
      },
      {
        question: 'What is a safe weekly pace for weight loss or gain?',
        answer:
          'Nutritionists generally recommend gradual adjustments of 0.4–0.7 kg per week through balanced calorie targets and regular resistance/cardio exercise.',
      },
      {
        question: 'Can muscular athletes have a high BMI without excess body fat?',
        answer:
          'Yes. BMI cannot distinguish muscle from fat mass; strength athletes should also track body fat percentage and waist-to-hip ratio.',
      },
    ],
  },
};
