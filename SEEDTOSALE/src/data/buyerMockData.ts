export type BuyerSection = 'home' | 'browse' | 'orders' | 'how-it-works' | 'profile';

export type CropCategoryKey = 'Rice' | 'Potato' | 'Onion' | 'Maize' | 'Vegetables' | 'Fruits';

export type BuyerOrderStatusLabel =
  | 'Order Placed'
  | 'Advance Pending'
  | 'Order Confirmed'
  | 'Harvest Preparation'
  | 'Ready for Delivery'
  | 'Delivered'
  | 'Completed';

export interface MarketplaceCropListing {
  id: string;
  cropNameEn: string;
  cropNameBn: string;
  category: CropCategoryKey;
  farmerNameEn: string;
  farmerNameBn: string;
  villageEn: string;
  villageBn: string;
  districtEn: string;
  districtBn: string;
  cultivationAreaEn: string;
  cultivationAreaBn: string;
  availableQuantityKg: number;
  minOrderQuantityKg: number;
  pricePerKgBDT: number;
  expectedHarvestEn: string;
  expectedHarvestBn: string;
  harvestSortRank: number;
  addedOrder: number;
  availabilityStatusEn: string;
  availabilityStatusBn: string;
  descriptionEn: string;
  descriptionBn: string;
  imageUrl: string;
  farmerSummaryEn: string;
  farmerSummaryBn: string;
  isFromFarmerPortal?: boolean;
}

export interface BuyerOrderRecord {
  orderId: string;
  cropId: string;
  cropNameEn: string;
  cropNameBn: string;
  farmerNameEn: string;
  farmerNameBn: string;
  districtEn: string;
  districtBn: string;
  quantityKg: number;
  pricePerKgBDT: number;
  totalValueBDT: number;
  advancePercent: number;
  advanceAmountBDT: number;
  remainingAmountBDT: number;
  advancePaidSimulated: boolean;
  orderDate: string;
  deliveryDate: string;
  status: BuyerOrderStatusLabel;
  buyerName: string;
  buyerMobile: string;
  deliveryLocation: string;
  instructions: string;
}

export interface BuyerProfileRecord {
  businessName: string;
  contactPerson: string;
  mobileMasked: string;
  sourcingDistricts: string;
  defaultAdvancePercent: number;
}

export interface IndicativeMarketPriceRow {
  cropEn: string;
  cropBn: string;
  sampleWholesaleEstimateBDT: number;
  marketplaceDemoPriceBDT: number;
  noteEn: string;
  noteBn: string;
}

export const CROP_CATEGORIES: CropCategoryKey[] = [
  'Rice',
  'Potato',
  'Onion',
  'Maize',
  'Vegetables',
  'Fruits',
];

export const ORDER_TIMELINE_STAGES: BuyerOrderStatusLabel[] = [
  'Order Placed',
  'Advance Pending',
  'Order Confirmed',
  'Harvest Preparation',
  'Ready for Delivery',
  'Delivered',
  'Completed',
];

export const INITIAL_BUYER_PROFILE: BuyerProfileRecord = {
  businessName: 'Demo Agro Sourcing Co.',
  contactPerson: 'Tanvir Ahmed (Demo Buyer)',
  mobileMasked: '017XX-XXX550',
  sourcingDistricts: 'Bogura, Rangpur, Rajshahi, Jashore (Demo)',
  defaultAdvancePercent: 20,
};

export const INITIAL_MARKETPLACE_LISTINGS: MarketplaceCropListing[] = [
  {
    id: 'MKT-CRP-01',
    cropNameEn: 'Paddy Rice (Demo Lot)',
    cropNameBn: 'ধান (ডেমো লট)',
    category: 'Rice',
    farmerNameEn: 'Abdul Karim',
    farmerNameBn: 'মোঃ আব্দুল করিম',
    villageEn: 'Shyampur',
    villageBn: 'শ্যামপুর',
    districtEn: 'Bogura',
    districtBn: 'বগুড়া',
    cultivationAreaEn: '2 Bigha',
    cultivationAreaBn: '২ বিঘা',
    availableQuantityKg: 1000,
    minOrderQuantityKg: 100,
    pricePerKgBDT: 42,
    expectedHarvestEn: '25 days',
    expectedHarvestBn: '২৫ দিন পর',
    harvestSortRank: 25,
    addedOrder: 1,
    availabilityStatusEn: 'Available (Demo)',
    availabilityStatusBn: 'উপলব্ধ (ডেমো)',
    descriptionEn: 'Illustrative seasonal rice harvest listing from Shyampur, Bogura for demo sourcing.',
    descriptionBn: 'বগুড়ার শ্যামপুর থেকে নমুনা মৌসুমি ধান সংগ্রহের ডেমো তালিকা।',
    imageUrl:
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="%23EAF2EB"/><circle cx="200" cy="108" r="38" fill="%23245C42" opacity="0.18"/><path d="M172 132c0-18 12-34 28-40 16 6 28 22 28 40 0 12-12 22-28 22s-28-10-28-22z" fill="%23245C42"/><text x="200" y="186" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23245C42">SEEDTOSELL Crop Lot</text></svg>',
    farmerSummaryEn: 'Smallholder rice grower in Bogura using SEEDTOSELL demo harvest planning.',
    farmerSummaryBn: 'বগুড়ার ক্ষুদ্র ধান চাষি; সিডটুসেল ডেমো পরিকল্পনায় যুক্ত।',
  },
  {
    id: 'MKT-CRP-02',
    cropNameEn: 'Seasonal Potato (Demo Lot)',
    cropNameBn: 'আলু (ডেমো লট)',
    category: 'Potato',
    farmerNameEn: 'Rahima Begum',
    farmerNameBn: 'রহিমা বেগম',
    villageEn: 'Balapara',
    villageBn: 'বালাপাড়া',
    districtEn: 'Rangpur',
    districtBn: 'রংপুর',
    cultivationAreaEn: '1.5 Bigha',
    cultivationAreaBn: '১.৫ বিঘা',
    availableQuantityKg: 800,
    minOrderQuantityKg: 100,
    pricePerKgBDT: 30,
    expectedHarvestEn: '40 days',
    expectedHarvestBn: '৪০ দিন পর',
    harvestSortRank: 40,
    addedOrder: 2,
    availabilityStatusEn: 'Available (Demo)',
    availabilityStatusBn: 'উপলব্ধ (ডেমো)',
    descriptionEn: 'Illustrative potato crop listing from Rangpur for wholesale demo evaluation.',
    descriptionBn: 'রংপুর থেকে পাইকারি ডেমো যাচাইয়ের জন্য আলুর নমুনা তালিকা।',
    imageUrl:
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="%23EAF2EB"/><circle cx="200" cy="108" r="38" fill="%23245C42" opacity="0.18"/><path d="M172 132c0-18 12-34 28-40 16 6 28 22 28 40 0 12-12 22-28 22s-28-10-28-22z" fill="%23245C42"/><text x="200" y="186" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23245C42">SEEDTOSELL Crop Lot</text></svg>',
    farmerSummaryEn: 'Smallholder potato grower in Rangpur with illustrative harvest schedule.',
    farmerSummaryBn: 'রংপুরের ক্ষুদ্র আলু চাষি; সম্ভাব্য কাটার সময়সূচি যুক্ত।',
  },
  {
    id: 'MKT-CRP-03',
    cropNameEn: 'Red Onion (Demo Lot)',
    cropNameBn: 'পেঁয়াজ (ডেমো লট)',
    category: 'Onion',
    farmerNameEn: 'Hasan Ali',
    farmerNameBn: 'হাসান আলী',
    villageEn: 'Damkura',
    villageBn: 'দামকুড়া',
    districtEn: 'Rajshahi',
    districtBn: 'রাজশাহী',
    cultivationAreaEn: '1.8 Bigha',
    cultivationAreaBn: '১.৮ বিঘা',
    availableQuantityKg: 500,
    minOrderQuantityKg: 50,
    pricePerKgBDT: 55,
    expectedHarvestEn: '30 days',
    expectedHarvestBn: '৩০ দিন পর',
    harvestSortRank: 30,
    addedOrder: 3,
    availabilityStatusEn: 'Available (Demo)',
    availabilityStatusBn: 'উপলব্ধ (ডেমো)',
    descriptionEn: 'Illustrative onion harvest listing from Rajshahi for demo trade simulation.',
    descriptionBn: 'রাজশাহী থেকে নমুনা পেঁয়াজ সংগ্রহের ডেমো প্রদর্শনী।',
    imageUrl:
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="%23EAF2EB"/><circle cx="200" cy="108" r="38" fill="%23245C42" opacity="0.18"/><path d="M172 132c0-18 12-34 28-40 16 6 28 22 28 40 0 12-12 22-28 22s-28-10-28-22z" fill="%23245C42"/><text x="200" y="186" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23245C42">SEEDTOSELL Crop Lot</text></svg>',
    farmerSummaryEn: 'Smallholder onion cultivator in Rajshahi in demo marketplace.',
    farmerSummaryBn: 'রাজশাহীর ক্ষুদ্র পেঁয়াজ চাষি (ডেমো তথ্য)।',
  },
  {
    id: 'MKT-CRP-04',
    cropNameEn: 'Yellow Maize (Demo Lot)',
    cropNameBn: 'ভুট্টা (ডেমো লট)',
    category: 'Maize',
    farmerNameEn: 'Tariqul Islam',
    farmerNameBn: 'তারিকুল ইসলাম',
    villageEn: 'Charghat',
    villageBn: 'চারঘাট',
    districtEn: 'Rajshahi',
    districtBn: 'রাজশাহী',
    cultivationAreaEn: '2.5 Bigha',
    cultivationAreaBn: '২.৫ বিঘা',
    availableQuantityKg: 1200,
    minOrderQuantityKg: 150,
    pricePerKgBDT: 28,
    expectedHarvestEn: '35 days',
    expectedHarvestBn: '৩৫ দিন পর',
    harvestSortRank: 35,
    addedOrder: 4,
    availabilityStatusEn: 'Available (Demo)',
    availabilityStatusBn: 'উপলব্ধ (ডেমো)',
    descriptionEn: 'Illustrative maize crop lot for feed and grain demo sourcing.',
    descriptionBn: 'নমুনা ভুট্টা সংগ্রহের ডেমো তালিকা।',
    imageUrl:
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="%23EAF2EB"/><circle cx="200" cy="108" r="38" fill="%23245C42" opacity="0.18"/><path d="M172 132c0-18 12-34 28-40 16 6 28 22 28 40 0 12-12 22-28 22s-28-10-28-22z" fill="%23245C42"/><text x="200" y="186" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23245C42">SEEDTOSELL Crop Lot</text></svg>',
    farmerSummaryEn: 'Smallholder maize grower in Rajshahi (illustrative demo profile).',
    farmerSummaryBn: 'রাজশাহীর ভুট্টা চাষি (ডেমো প্রোফাইল)।',
  },
  {
    id: 'MKT-CRP-05',
    cropNameEn: 'Mixed Vegetables (Demo Lot)',
    cropNameBn: 'মৌসুমি শাকসবজি (ডেমো লট)',
    category: 'Vegetables',
    farmerNameEn: 'Farhana Akter',
    farmerNameBn: 'ফারহানা আক্তার',
    villageEn: 'Kharua',
    villageBn: 'খরুয়া',
    districtEn: 'Mymensingh',
    districtBn: 'ময়মনসিংহ',
    cultivationAreaEn: '1 Bigha',
    cultivationAreaBn: '১ বিঘা',
    availableQuantityKg: 400,
    minOrderQuantityKg: 50,
    pricePerKgBDT: 36,
    expectedHarvestEn: '20 days',
    expectedHarvestBn: '২০ দিন পর',
    harvestSortRank: 20,
    addedOrder: 5,
    availabilityStatusEn: 'Available (Demo)',
    availabilityStatusBn: 'উপলব্ধ (ডেমো)',
    descriptionEn: 'Illustrative seasonal vegetable assortment for demo wholesale review.',
    descriptionBn: 'ময়মনসিংহের মৌসুমি শাকসবজির নমুনা তালিকা।',
    imageUrl:
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="%23EAF2EB"/><circle cx="200" cy="108" r="38" fill="%23245C42" opacity="0.18"/><path d="M172 132c0-18 12-34 28-40 16 6 28 22 28 40 0 12-12 22-28 22s-28-10-28-22z" fill="%23245C42"/><text x="200" y="186" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23245C42">SEEDTOSELL Crop Lot</text></svg>',
    farmerSummaryEn: 'Smallholder vegetable grower in Mymensingh (demo data).',
    farmerSummaryBn: 'ময়মনসিংহের শাকসবজি চাষি (ডেমো ডেটা)।',
  },
  {
    id: 'MKT-CRP-06',
    cropNameEn: 'Seasonal Guava & Fruit (Demo Lot)',
    cropNameBn: 'মৌসুমি ফল (ডেমো লট)',
    category: 'Fruits',
    farmerNameEn: 'Kamrul Hasan',
    farmerNameBn: 'কামরুল হাসান',
    villageEn: 'Bankura',
    villageBn: 'বাঁকুড়া',
    districtEn: 'Jashore',
    districtBn: 'যশোর',
    cultivationAreaEn: '1.8 Bigha',
    cultivationAreaBn: '১.৮ বিঘা',
    availableQuantityKg: 600,
    minOrderQuantityKg: 75,
    pricePerKgBDT: 48,
    expectedHarvestEn: '18 days',
    expectedHarvestBn: '১৮ দিন পর',
    harvestSortRank: 18,
    addedOrder: 6,
    availabilityStatusEn: 'Available (Demo)',
    availabilityStatusBn: 'উপলব্ধ (ডেমো)',
    descriptionEn: 'Illustrative fruit crop listing from Jashore for demo marketplace testing.',
    descriptionBn: 'যশোরের মৌসুমি ফলের নমুনা তালিকা।',
    imageUrl:
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="%23EAF2EB"/><circle cx="200" cy="108" r="38" fill="%23245C42" opacity="0.18"/><path d="M172 132c0-18 12-34 28-40 16 6 28 22 28 40 0 12-12 22-28 22s-28-10-28-22z" fill="%23245C42"/><text x="200" y="186" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23245C42">SEEDTOSELL Crop Lot</text></svg>',
    farmerSummaryEn: 'Smallholder orchardist in Jashore (demo data).',
    farmerSummaryBn: 'যশোরের ফল চাষি (ডেমো ডেটা)।',
  },
];

export const INITIAL_BUYER_ORDERS_PORTAL: BuyerOrderRecord[] = [
  {
    orderId: 'STS-BUY-701',
    cropId: 'MKT-CRP-01',
    cropNameEn: 'Paddy Rice (Demo Lot)',
    cropNameBn: 'ধান (ডেমো লট)',
    farmerNameEn: 'Abdul Karim',
    farmerNameBn: 'মোঃ আব্দুল করিম',
    districtEn: 'Bogura',
    districtBn: 'বগুড়া',
    quantityKg: 500,
    pricePerKgBDT: 42,
    totalValueBDT: 21000,
    advancePercent: 20,
    advanceAmountBDT: 4200,
    remainingAmountBDT: 16800,
    advancePaidSimulated: true,
    orderDate: '2026-12-03',
    deliveryDate: '2026-12-30',
    status: 'Order Confirmed',
    buyerName: 'Demo Agro Sourcing Co.',
    buyerMobile: '017XX-XXX550',
    deliveryLocation: 'Bogura Hub (Demo)',
    instructions: 'Simulated demo advance recorded; no real payment.',
  },
];

export const INDICATIVE_MARKET_PRICES: IndicativeMarketPriceRow[] = [
  {
    cropEn: 'Rice / Paddy',
    cropBn: 'ধান / চাল',
    sampleWholesaleEstimateBDT: 44,
    marketplaceDemoPriceBDT: 42,
    noteEn: 'Sample estimate only — not live or official market data',
    noteBn: 'নমুনা অনুমান মাত্র — লাইভ বা সরকারি বাজার তথ্য নয়',
  },
  {
    cropEn: 'Potato',
    cropBn: 'আলু',
    sampleWholesaleEstimateBDT: 32,
    marketplaceDemoPriceBDT: 30,
    noteEn: 'Sample estimate only — illustrative demo comparison',
    noteBn: 'নমুনা অনুমান মাত্র — ডেমো তুলনা',
  },
  {
    cropEn: 'Onion',
    cropBn: 'পেঁয়াজ',
    sampleWholesaleEstimateBDT: 58,
    marketplaceDemoPriceBDT: 55,
    noteEn: 'Sample estimate only — illustrative demo comparison',
    noteBn: 'নমুনা অনুমান মাত্র — ডেমো তুলনা',
  },
  {
    cropEn: 'Maize',
    cropBn: 'ভুট্টা',
    sampleWholesaleEstimateBDT: 30,
    marketplaceDemoPriceBDT: 28,
    noteEn: 'Sample estimate only — illustrative demo comparison',
    noteBn: 'নমুনা অনুমান মাত্র — ডেমো তুলনা',
  },
];