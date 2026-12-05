import type { SharedBuyerOrder } from './sharedDemoStore';

export type AreaUnit = 'bigha' | 'acre';

export interface StaticRiskNoteItem {
  id: string;
  title: string;
  whyItMatters: string;
  supportingInfo: string;
  recommendedAction: string;
}

export interface StaticLoanPreviewData {
  badgeLabel: string;
  authorityNotice: string;
  requestedLoanBDT: number;
  illustrativeNeedBDT: number;
  expenseBreakdown: {
    seedsAndInputsBDT: number;
    laborAndIrrigationBDT: number;
    harvestAndHandlingBDT: number;
  };
  repaymentNotes: string[];
  missingInfoNotes: string[];
  riskNotes: StaticRiskNoteItem[];
  officerChecklistQuestions: string[];
}

export interface StaticYieldPreviewData {
  badgeLabel: string;
  normalizedBigha: number;
  equivalentAcres: number;
  sampleMinKg: number;
  sampleMaxKg: number;
  sampleHarvestKg: number;
  sampleMetricTons: number;
  contextNotes: string[];
  limitations: string[];
}

export interface StaticPricePreviewData {
  badgeLabel: string;
  sampleMinPricePerKgBDT: number;
  sampleMaxPricePerKgBDT: number;
  farmerAskingPriceBDT: number;
  agreedBuyerPriceBDT: number | null;
  sampleTotalValueBDT: number;
  notes: string[];
}

export interface BanglaAssistantFaq {
  id: string;
  questionBn: string;
  answerBn: string;
}

export const STATIC_YIELD_PREVIEW_MOCK: StaticYieldPreviewData = {
  badgeLabel: 'Static Demo Fixture',
  normalizedBigha: 2,
  equivalentAcres: 0.66,
  sampleMinKg: 920,
  sampleMaxKg: 1160,
  sampleHarvestKg: 1040,
  sampleMetricTons: 1.04,
  contextNotes: [
    'Static sample display for Rice in Bogura (Demo fixture only).',
    'Illustrative cultivation stage and field notes shown for UI walkthrough.',
  ],
  limitations: [
    'Static frontend demo data only — no live sensors, ML models, or yield prediction.',
  ],
};

export const STATIC_LOAN_PREVIEW_MOCK: StaticLoanPreviewData = {
  badgeLabel: 'Static Demo Fixture',
  authorityNotice:
    'Static demo preview only. Final loan approval and financing terms belong to the authorized financial institution.',
  requestedLoanBDT: 20000,
  illustrativeNeedBDT: 20400,
  expenseBreakdown: {
    seedsAndInputsBDT: 10800,
    laborAndIrrigationBDT: 8400,
    harvestAndHandlingBDT: 4800,
  },
  repaymentNotes: [
    'Static demo display showing post-harvest settlement concept (illustrative only).',
    'Second tranche verification status is shown as a static demo status.',
  ],
  missingInfoNotes: [
    'Demo note: Additional repayment history details can be entered manually for display review.',
  ],
  riskNotes: [
    {
      id: 'DEMO-NOTE-1',
      title: 'Sample input cost & verification status note (Static Demo)',
      whyItMatters:
        'Static mockup card illustrating how officers review crop verification and expense notes manually.',
      supportingInfo: 'Sample demo record for Shyampur, Bogura.',
      recommendedAction: 'Manual officer review only in static demo.',
    },
  ],
  officerChecklistQuestions: [
    'Confirm input cost items during standard officer review (Demo).',
    'Confirm expected harvest window and delivery plan with the farmer (Demo).',
  ],
};

export const STATIC_PRICE_PREVIEW_MOCK: StaticPricePreviewData = {
  badgeLabel: 'Static Demo Fixture',
  sampleMinPricePerKgBDT: 39,
  sampleMaxPricePerKgBDT: 45,
  farmerAskingPriceBDT: 42,
  agreedBuyerPriceBDT: null,
  sampleTotalValueBDT: 42000,
  notes: [
    'Static sample price display for demo comparison only — not live or official market data.',
  ],
};

export const BANGLA_ASSISTANT_FAQS: BanglaAssistantFaq[] = [
  {
    id: 'faq-1',
    questionBn: 'কীভাবে ঋণের আবেদন করব?',
    answerBn:
      'কৃষক পোর্টালের "ঋণের আবেদন করুন" অংশে গিয়ে ডেমো তথ্য পূরণ করে দেখতে পারেন। এটি একটি স্ট্যাটিক ডেমো প্রোটোটাইপ; চূড়ান্ত অনুমোদন ব্যাংক পোর্টাল/সংশ্লিষ্ট কর্তৃপক্ষের বিষয়।',
  },
  {
    id: 'faq-2',
    questionBn: 'কী কী তথ্য দিতে হবে?',
    answerBn:
      'নাম, মোবাইল নম্বর, গ্রাম/জেলা, ফসলের ধরন, জমির পরিমাণ, সম্ভাব্য কাটার সময় এবং আনুমানিক খরচের ডেমো তথ্য দেখানো হয়।',
  },
  {
    id: 'faq-3',
    questionBn: 'আমার ঋণের অবস্থা কী?',
    answerBn:
      'ঋণের আবেদনের অবস্থা ও কিস্তির ডেমো হিসাব কৃষক পোর্টালের হোম ও "ঋণের হিসাব দেখুন" অংশে প্রদর্শিত হয়।',
  },
  {
    id: 'faq-4',
    questionBn: 'দ্বিতীয় কিস্তি কখন পাওয়া যাবে?',
    answerBn:
      'ডেমো ফ্লো অনুযায়ী প্রথম কিস্তির পর ফসলের অগ্রগতি ও যাচাইয়ের অবস্থার ওপর ভিত্তি করে দ্বিতীয় কিস্তির ডেমো ধাপ দেখানো হয়।',
  },
  {
    id: 'faq-5',
    questionBn: 'কীভাবে ফসলের তথ্য দেব?',
    answerBn:
      '"আমার ফসল" অংশে ফসলের নাম, জমি, পরিমাণ, প্রতি কেজির ডেমো দর ও সম্ভাব্য সময় যুক্ত করে মার্কেটপ্লেস ডেমোতে দেখা যায়।',
  },
  {
    id: 'faq-6',
    questionBn: 'ক্রেতার অর্ডার কোথায় দেখব?',
    answerBn:
      '"অর্ডার দেখুন" অংশে ক্রেতার ডেমো অর্ডার, পরিমাণ, অগ্রিমের অবস্থা ও সরবরাহের তথ্য প্রদর্শিত হয়।',
  },
  {
    id: 'faq-7',
    questionBn: 'ফসল বিক্রির পর টাকা কীভাবে হিসাব হবে?',
    answerBn:
      'ডেমো সেটেলমেন্ট অংশে ফসলের ডেমো মূল্য থেকে ঋণের মূল অংশ ও নির্ধারিত খরচ বাদ দিয়ে অবশিষ্ট নিট ডেমো হিসাব দেখানো হয় (এটি বাস্তব লেনদেন নয়)।',
  },
];

export function summarizeStaticOrders(orders: SharedBuyerOrder[]): string {
  if (!orders.length) return 'No static demo orders recorded.';
  return orders
    .slice(0, 2)
    .map((o) => `${o.orderId}: ${o.quantityKg} kg @ ৳${o.pricePerKgBDT}/kg`)
    .join(' · ');
}