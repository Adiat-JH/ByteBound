export type FarmerSection =
  | 'home'
  | 'loan-apply'
  | 'my-crops'
  | 'buyer-orders'
  | 'loan-tracking'
  | 'disaster-alerts'
  | 'profile';

export type VerificationState = 'অপেক্ষমাণ' | 'যাচাই চলছে' | 'যাচাই সম্পন্ন';
export type LoanState = 'আবেদন জমা হয়েছে' | 'যাচাই চলছে' | 'অনুমোদিত' | 'কিস্তি বিতরণ হয়েছে' | 'পরিশোধ সম্পন্ন';

export interface CropRecord {
  id: string;
  cropNameBn: string;
  cropNameEn: string;
  areaBigha: number;
  plantingDate: string;
  expectedHarvestLabelBn: string;
  expectedHarvestLabelEn: string;
  expectedQuantityKg: number;
  growthStatusBn: string;
  growthStatusEn: string;
  verificationStatus: VerificationState;
  photoPreview?: string;
  lastNoteBn: string;
  lastNoteEn: string;
}

export interface BuyerOrderItem {
  id: string;
  orderCode: string;
  cropBn: string;
  cropEn: string;
  buyerName: string;
  quantityKg: number;
  agreedPricePerKgBDT: number;
  totalValueBDT: number;
  expectedDeliveryDate: string;
  statusBn: string;
  statusEn: string;
  pickupPointBn: string;
  pickupPointEn: string;
}

export interface DisasterAlertItem {
  id: string;
  typeBn: 'বন্যা' | 'ঘূর্ণিঝড়' | 'খরা' | 'অতিবৃষ্টি';
  typeEn: 'Flood' | 'Cyclone' | 'Drought' | 'Heavy Rain';
  titleBn: string;
  titleEn: string;
  affectedAreaBn: string;
  affectedAreaEn: string;
  severityBn: string;
  severityEn: string;
  safetyNoteBn: string;
  safetyNoteEn: string;
  updatedAtBn: string;
  updatedAtEn: string;
}

export interface FarmerProfileData {
  nameBn: string;
  nameEn: string;
  mobile: string;
  nidMasked: string;
  villageBn: string;
  villageEn: string;
  upazilaBn: string;
  upazilaEn: string;
  districtBn: string;
  districtEn: string;
  landArrangementBn: string;
  landArrangementEn: string;
  cultivationAreaBigha: number;
  primaryCropBn: string;
  primaryCropEn: string;
  accountMasked: string;
}

export interface LoanApplicationRecord {
  applicationId: string;
  submittedAt: string;
  status: LoanState;
  fullName: string;
  mobile: string;
  nid: string;
  village: string;
  district: string;
  upazila: string;
  cropType: string;
  cultivationArea: string;
  landArrangement: string;
  expectedHarvestDate: string;
  farmingLocation: string;
  requestedAmountBDT: number;
  purpose: string;
  estimatedExpensesBDT: number;
  existingLoanInfo: string;
  farmerPhotoName?: string;
  cropPhotoName?: string;
  landPhotoName?: string;
}

export interface LoanSummaryData {
  applicationId: string;
  status: LoanState;
  approvedAmountBDT: number;
  disbursedAmountBDT: number;
  remainingInstallmentBDT: number;
  financingCostBDT: number;
  nextInstallmentStatusBn: string;
  nextInstallmentStatusEn: string;
  cropSaleValueBDT: number;
  outstandingLoanBDT: number;
  estimatedNetPayoutBDT: number;
}

export interface NotificationItem {
  id: string;
  titleBn: string;
  titleEn: string;
  detailBn: string;
  detailEn: string;
  read: boolean;
}

export const INITIAL_FARMER_PROFILE: FarmerProfileData = {
  nameBn: 'মোঃ আব্দুল করিম',
  nameEn: 'Md. Abdul Karim',
  mobile: '017XX-XXXXXX',
  nidMasked: 'XXXX-XXXX-4821',
  villageBn: 'শ্যামপুর',
  villageEn: 'Shyampur',
  upazilaBn: 'শিবগঞ্জ',
  upazilaEn: 'Shibganj',
  districtBn: 'বগুড়া',
  districtEn: 'Bogura',
  landArrangementBn: 'নিজস্ব ও বর্গা জমি',
  landArrangementEn: 'Owned & Sharecropped Land',
  cultivationAreaBigha: 2,
  primaryCropBn: 'ধান',
  primaryCropEn: 'Paddy (Rice)',
  accountMasked: 'bKash / Bank ···· 7391',
};

export const INITIAL_LOAN_SUMMARY: LoanSummaryData = {
  applicationId: 'STS-LN-2026-104',
  status: 'কিস্তি বিতরণ হয়েছে',
  approvedAmountBDT: 20000,
  disbursedAmountBDT: 12000,
  remainingInstallmentBDT: 8000,
  financingCostBDT: 1000,
  nextInstallmentStatusBn: '২য় কিস্তি ফসল কাটার কাছাকাছি নির্ধারিত (ডেমো)',
  nextInstallmentStatusEn: '2nd tranche scheduled near harvest (Demo)',
  cropSaleValueBDT: 42000,
  outstandingLoanBDT: 20000,
  estimatedNetPayoutBDT: 21000,
};

export const INITIAL_CROPS: CropRecord[] = [
  {
    id: 'crop-1',
    cropNameBn: 'ধান',
    cropNameEn: 'Paddy (Rice)',
    areaBigha: 2,
    plantingDate: '2026-10-15',
    expectedHarvestLabelBn: '২৫ দিন পর',
    expectedHarvestLabelEn: 'In 25 days',
    expectedQuantityKg: 900,
    growthStatusBn: 'বেড়ে উঠছে',
    growthStatusEn: 'Growing',
    verificationStatus: 'যাচাই চলছে',
    lastNoteBn: 'শ্যামপুর মাঠে সেচ ও সার দেওয়া হয়েছে (ডেমো)',
    lastNoteEn: 'Irrigation and fertilizer applied in Shyampur plot (Demo)',
  },
  {
    id: 'crop-2',
    cropNameBn: 'আলু',
    cropNameEn: 'Potato',
    areaBigha: 1,
    plantingDate: '2026-11-05',
    expectedHarvestLabelBn: '৪০ দিন পর',
    expectedHarvestLabelEn: 'In 40 days',
    expectedQuantityKg: 1200,
    growthStatusBn: 'প্রাথমিক বৃদ্ধি',
    growthStatusEn: 'Early Growth',
    verificationStatus: 'যাচাই সম্পন্ন',
    lastNoteBn: 'চারা সুস্থ আছে, পাতা পরিষ্কার (ডেমো)',
    lastNoteEn: 'Seedlings healthy, foliage clear (Demo)',
  },
];

export const INITIAL_BUYER_ORDERS: BuyerOrderItem[] = [
  {
    id: 'ord-1',
    orderCode: 'STS-ORD-501',
    cropBn: 'ধান',
    cropEn: 'Paddy (Rice)',
    buyerName: 'Demo Buyer',
    quantityKg: 500,
    agreedPricePerKgBDT: 84,
    totalValueBDT: 42000,
    expectedDeliveryDate: '2026-12-30',
    statusBn: 'অর্ডার নিশ্চিত',
    statusEn: 'Order Confirmed',
    pickupPointBn: 'শ্যামপুর হাট সংগ্রহ পয়েন্ট (ডেমো)',
    pickupPointEn: 'Shyampur Market Collection Point (Demo)',
  },
  {
    id: 'ord-2',
    orderCode: 'STS-ORD-502',
    cropBn: 'আলু',
    cropEn: 'Potato',
    buyerName: 'North Bengal Agro Demo',
    quantityKg: 800,
    agreedPricePerKgBDT: 26,
    totalValueBDT: 20800,
    expectedDeliveryDate: '2027-01-15',
    statusBn: 'সংগ্রহের অপেক্ষায়',
    statusEn: 'Awaiting Harvest',
    pickupPointBn: 'বগুড়া সংযোগ কেন্দ্র (ডেমো)',
    pickupPointEn: 'Bogura Hub (Demo)',
  },
];

export const INITIAL_DISASTER_ALERTS: DisasterAlertItem[] = [
  {
    id: 'al-1',
    typeBn: 'বন্যা',
    typeEn: 'Flood',
    titleBn: 'নদীর তীরবর্তী নিচু জমিতে পানি বাড়ার সতর্কতা (ডেমো)',
    titleEn: 'Low-lying riverbank water level advisory (Demo)',
    affectedAreaBn: 'শ্যামপুর ও সংলগ্ন চর এলাকা, বগুড়া (ডেমো)',
    affectedAreaEn: 'Shyampur & nearby char areas, Bogura (Demo)',
    severityBn: 'মাঝারি',
    severityEn: 'Moderate',
    safetyNoteBn: 'জমির আইল মজবুত রাখুন এবং কাটার উপযোগী ফসল দ্রুত তুলে নিরাপদ স্থানে রাখুন।',
    safetyNoteEn: 'Reinforce field bunds and move harvest-ready produce to safe ground.',
    updatedAtBn: 'আজ, সকাল ০৯:৩০ (ডেমো)',
    updatedAtEn: 'Today, 09:30 AM (Demo)',
  },
  {
    id: 'al-2',
    typeBn: 'ঘূর্ণিঝড়',
    typeEn: 'Cyclone',
    titleBn: 'দমকা বাতাস ও বৃষ্টির সম্ভাব্য সতর্কতা (ডেমো)',
    titleEn: 'Gusty wind and rain watch (Demo)',
    affectedAreaBn: 'উত্তরাঞ্চল ও উপকূলীয় নমুনা অঞ্চল (ডেমো)',
    affectedAreaEn: 'Northern & sample coastal belt (Demo)',
    severityBn: 'সতর্কতামূলক',
    severityEn: 'Advisory',
    safetyNoteBn: 'বীজ, সার ও কাটা ফসল ত্রিপল দিয়ে ঢেকে রাখুন।',
    safetyNoteEn: 'Cover seeds, inputs, and harvested crops with tarpaulin.',
    updatedAtBn: 'গতকাল, বিকেল ০৪:১৫ (ডেমো)',
    updatedAtEn: 'Yesterday, 04:15 PM (Demo)',
  },
  {
    id: 'al-3',
    typeBn: 'খরা',
    typeEn: 'Drought',
    titleBn: 'মাটির আর্দ্রতা কমে যাওয়ার সতর্কতা (ডেমো)',
    titleEn: 'Soil moisture drop notice (Demo)',
    affectedAreaBn: 'উঁচু ধানের জমি, বগুড়া (ডেমো)',
    affectedAreaEn: 'Upland paddy plots, Bogura (Demo)',
    severityBn: 'মাঝারি',
    severityEn: 'Moderate',
    safetyNoteBn: 'সকাল বা বিকেলে প্রয়োজন অনুযায়ী সীমিত সেচ দিন।',
    safetyNoteEn: 'Apply light irrigation in morning or late afternoon if needed.',
    updatedAtBn: '২ দিন আগে (ডেমো)',
    updatedAtEn: '2 days ago (Demo)',
  },
  {
    id: 'al-4',
    typeBn: 'অতিবৃষ্টি',
    typeEn: 'Heavy Rain',
    titleBn: 'স্বল্প সময়ে ভারী বর্ষণের সতর্কতা (ডেমো)',
    titleEn: 'Short-term heavy rainfall alert (Demo)',
    affectedAreaBn: 'শ্যামপুর সবজি ও আলু খেত (ডেমো)',
    affectedAreaEn: 'Shyampur vegetable & potato fields (Demo)',
    severityBn: 'উচ্চ',
    severityEn: 'High',
    safetyNoteBn: 'জমে থাকা পানি দ্রুত বের করার নালা পরিষ্কার রাখুন।',
    safetyNoteEn: 'Keep drainage channels clear to prevent waterlogging.',
    updatedAtBn: 'আজ, সকাল ০৮:০০ (ডেমো)',
    updatedAtEn: 'Today, 08:00 AM (Demo)',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    titleBn: 'ঋণের আবেদন অনুমোদিত হয়েছে।',
    titleEn: 'Loan application approved (Demo).',
    detailBn: 'আপনার ৳২০,০০০ ডেমো ঋণ অনুমোদিত হয়েছে এবং ৳১২,০০০ প্রথম কিস্তি দেখানো হয়েছে।',
    detailEn: 'Your ৳20,000 demo loan is approved with ৳12,000 first tranche shown.',
    read: false,
  },
  {
    id: 'notif-2',
    titleBn: 'প্রথম কিস্তি বিতরণ হয়েছে।',
    titleEn: 'First tranche disbursed (Demo).',
    detailBn: 'বাকি ৳৮,০০০ কিস্তির তথ্য ঋণের হিসাব পাতায় দেখুন।',
    detailEn: 'Check remaining ৳8,000 schedule under Loan Tracking.',
    read: false,
  },
  {
    id: 'notif-3',
    titleBn: 'ফসলের ছবি যাচাইয়ের অপেক্ষায়',
    titleEn: 'Crop photo awaiting verification (Demo).',
    detailBn: 'ধানের হালনাগাদ ছবি যাচাইয়ের অবস্থায় আছে।',
    detailEn: 'Updated paddy photo is in verification queue.',
    read: false,
  },
];