export type PortalRole = 'farmer' | 'bank' | 'buyer';

export interface PortalInfo {
  id: PortalRole;
  route: '/farmer' | '/bank' | '/buyer';
  lang: 'bn' | 'en';
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  placeholderSummary: string;
  plannedScope: string[];
}

export interface SampleFarmerProfile {
  id: string;
  nameBn: string;
  districtBn: string;
  upazilaBn: string;
  primaryCropBn: string;
  landSizeDecimal: number;
  sampleRequestBDT: number;
  noteBn: string;
}

export interface SampleBuyerListing {
  id: string;
  buyerName: string;
  location: string;
  crop: string;
  indicativePricePerKgBDT: number;
  statusNote: string;
}

export const BRAND_INFO = {
  name: 'SEEDTOSELL',
  taglineEn: 'From Seed to Secure Income.',
  taglineBn: 'বীজ থেকে নিশ্চিত আয়ের পথে',
  shortDescBn:
    'ক্ষুদ্র কৃষক, ঋণদাতা প্রতিষ্ঠান, যাচাইকারী দল এবং সরাসরি ফসল ক্রেতাদের যুক্ত করার একটি কৃষি-ফিনটেক ধারণার প্রোটোটাইপ।',
  shortDescEn:
    'An agricultural fintech concept prototype connecting smallholder farmers, financing institutions, verification teams, and crop buyers around harvest-linked repayment.',
  demoNoticeBn:
    'দ্রষ্টব্য: এই প্রোটোটাইপের সব তথ্য, হিসাব ও উদাহরণ শুধুমাত্র ডেমো প্রদর্শনের জন্য তৈরি।',
  demoNoticeEn:
    'Note: All profiles, figures, and examples in this prototype are illustrative demo data only.',
};

export const PORTAL_CARDS: PortalInfo[] = [
  {
    id: 'farmer',
    route: '/farmer',
    lang: 'bn',
    title: 'কৃষক পোর্টাল (Farmer Portal)',
    subtitle: 'সহজ বাংলা ইন্টারফেস · মোবাইল-বান্ধব',
    description:
      'ফসলের পরিকল্পনা, কৃষি ঋণের প্রাথমিক অনুরোধ এবং সরাসরি ক্রেতার সাথে ফসল বিক্রির সম্ভাব্য সংযোগ বোঝার জন্য কৃষক পোর্টাল।',
    ctaLabel: 'কৃষক পোর্টালে যান',
    placeholderSummary:
      'এটি পার্ট ১-এর প্লেসহোল্ডার স্ক্রিন। পরবর্তী ধাপে কৃষকের প্রোফাইল, ফসলের তথ্য ও অনুরোধ প্রবাহ যুক্ত করা হবে।',
    plannedScope: [
      'সহজ বাংলায় ফসল ও জমির প্রাথমিক তথ্য উপস্থাপন',
      'ঋণ ও সরাসরি ফসল বিক্রির ধাপসমূহ বোঝার কাঠামো',
      'স্বল্প ডিজিটাল অভিজ্ঞতার উপযোগী স্পষ্ট বোতাম ও লেআউট',
    ],
  },
  {
    id: 'bank',
    route: '/bank',
    lang: 'en',
    title: 'Bank & NGO Portal',
    subtitle: 'Financing & Risk Assessment Workspace',
    description:
      'Structured workspace for banks, MFIs, and NGOs to review smallholder loan requests, verification notes, and harvest-linked settlement flows.',
    ctaLabel: 'Open Bank & NGO Portal',
    placeholderSummary:
      'Part 1 placeholder screen for financing institutions. Portfolio review and verification workflows will be added in later stages.',
    plannedScope: [
      'Smallholder financing request review structure',
      'Field verification & repayment linkage overview',
      'Standardized risk and portfolio layout foundation',
    ],
  },
  {
    id: 'buyer',
    route: '/buyer',
    lang: 'en',
    title: 'Buyer Portal',
    subtitle: 'Direct Crop Sourcing & Offtake',
    description:
      'Dedicated view for institutional and wholesale crop buyers to explore seasonal produce sourcing and harvest-linked trade workflows.',
    ctaLabel: 'Open Buyer Portal',
    placeholderSummary:
      'Part 1 placeholder screen for crop buyers. Sourcing demand and settlement tracking views will follow in upcoming parts.',
    plannedScope: [
      'Seasonal crop sourcing overview (rice, maize, potato, onion, vegetables)',
      'Direct farmer-to-buyer connection concept',
      'Transparent harvest fulfillment structure',
    ],
  },
];

export const SAMPLE_FARMERS_DEMO: SampleFarmerProfile[] = [
  {
    id: 'demo-f-1',
    nameBn: 'মো. রফিকুল ইসলাম',
    districtBn: 'বগুড়া',
    upazilaBn: 'শিবগঞ্জ',
    primaryCropBn: 'আলু ও ধান',
    landSizeDecimal: 65,
    sampleRequestBDT: 35000,
    noteBn: 'ডেমো নমুনা: মৌসুমি বীজ ও সার খরচের আনুমানিক হিসাব',
  },
  {
    id: 'demo-f-2',
    nameBn: 'সালমা খাতুন',
    districtBn: 'যশোর',
    upazilaBn: 'ঝিকরগাছা',
    primaryCropBn: 'মৌসুমি শাকসবজি',
    landSizeDecimal: 45,
    sampleRequestBDT: 22000,
    noteBn: 'ডেমো নমুনা: সরাসরি পাইকারি বিক্রির সাথে সংযুক্ত ধারণার উদাহরণ',
  },
];

export const SAMPLE_BUYERS_DEMO: SampleBuyerListing[] = [
  {
    id: 'demo-b-1',
    buyerName: 'Padma Agro Traders (Demo)',
    location: 'Bogura & Rajshahi belt',
    crop: 'Potato & Maize',
    indicativePricePerKgBDT: 24,
    statusNote: 'Illustrative demo listing for Part 1 structure',
  },
  {
    id: 'demo-b-2',
    buyerName: 'Delta Fresh Supply (Demo)',
    location: 'Jashore & Dhaka wholesale route',
    crop: 'Seasonal Vegetables & Onion',
    indicativePricePerKgBDT: 38,
    statusNote: 'Illustrative demo listing for Part 1 structure',
  },
];