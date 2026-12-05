export type PortalRoutePath = '/' | '/farmer' | '/bank' | '/buyer';

export type SharedAppStatus =
  | 'Pending'
  | 'Under Review'
  | 'Approved'
  | 'Rejected'
  | 'More Info Requested';

export type SharedVerificationStatus =
  | 'Pending'
  | 'In Progress'
  | 'Verified'
  | 'Needs Review';

export type SharedOrderStatus =
  | 'Order Placed'
  | 'Advance Pending'
  | 'Order Confirmed'
  | 'Harvest Preparation'
  | 'Ready for Delivery'
  | 'Delivered'
  | 'Completed';

export interface SharedFarmerProfile {
  farmerId: string;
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

export interface SharedLoanRecord {
  loanId: string;
  farmerId: string;
  farmerNameBn: string;
  farmerNameEn: string;
  district: string;
  village: string;
  cropType: string;
  cultivationArea: string;
  landArrangement: string;
  farmingLocation: string;
  expectedHarvest: string;
  existingLoanInfo: string;
  estimatedExpensesBDT: number;
  purpose: string;
  applicationDate: string;
  applicationStatus: SharedAppStatus;
  requestedAmountBDT: number;
  approvedAmountBDT: number;
  firstInstallmentBDT: number;
  secondInstallmentBDT: number;
  firstInstallmentDisbursed: boolean;
  secondInstallmentDisbursed: boolean;
  disbursedPrincipalBDT: number;
  financingCostBDT: number;
  repaymentStatus: 'Pending Approval' | 'Active' | 'On Track' | 'Settled (Demo)';
  nextDueDate: string;
  officerNote?: string;
  rejectionReason?: string;
  infoRequests: string[];
  photoSummary: string;
}

export interface SharedCropListing {
  id: string;
  farmerId: string;
  farmerNameBn: string;
  farmerNameEn: string;
  villageBn: string;
  villageEn: string;
  districtBn: string;
  districtEn: string;
  cropNameBn: string;
  cropNameEn: string;
  category: 'Rice' | 'Potato' | 'Onion' | 'Maize' | 'Vegetables' | 'Fruits';
  areaBigha: number;
  plantingDate: string;
  expectedHarvestBn: string;
  expectedHarvestEn: string;
  harvestSortRank: number;
  addedOrder: number;
  availableQuantityKg: number;
  minOrderQuantityKg: number;
  pricePerKgBDT: number;
  growthStatusBn: string;
  growthStatusEn: string;
  verificationStatus: SharedVerificationStatus;
  assignedInspector: string;
  verificationNotes: string;
  farmerDescription: string;
  photoPreview?: string;
  imageUrl: string;
}

export interface SharedBuyerOrder {
  orderId: string;
  cropId: string;
  farmerId: string;
  cropNameBn: string;
  cropNameEn: string;
  farmerNameBn: string;
  farmerNameEn: string;
  districtBn: string;
  districtEn: string;
  quantityKg: number;
  pricePerKgBDT: number;
  totalValueBDT: number;
  advancePercent: number;
  advanceAmountBDT: number;
  remainingAmountBDT: number;
  advanceConfirmed: boolean;
  orderDate: string;
  deliveryDate: string;
  status: SharedOrderStatus;
  buyerName: string;
  buyerMobile: string;
  deliveryLocation: string;
  instructions: string;
}

export interface SharedTransactionItem {
  txId: string;
  relatedId: string;
  counterparty: string;
  type:
    | 'Loan Disbursement'
    | 'Buyer Advance'
    | 'Harvest Settlement'
    | 'Loan Repayment'
    | 'Farmer Payout';
  amountBDT: number;
  date: string;
  status: 'Simulated Completed' | 'Simulated Scheduled' | 'Under Review';
  note: string;
}

export interface SharedDisasterReport {
  id: string;
  farmerId: string;
  farmerNameBn: string;
  farmerNameEn: string;
  district: string;
  hazardType: 'Flood' | 'Drought' | 'Heavy Rain' | 'Cyclone';
  cropAffected: string;
  reportedDamage: string;
  photoLabel: string;
  submittedDate: string;
  reviewStatus:
    | 'Pending Review'
    | 'More Evidence Requested'
    | 'Reviewed'
    | 'Extension Recommended (Demo)';
  officerNotes: string;
}

export interface SharedNotification {
  id: string;
  titleBn: string;
  titleEn: string;
  detailBn: string;
  detailEn: string;
  read: boolean;
}

export interface SettlementBreakdown {
  cropSaleValueBDT: number;
  outstandingLoanPrincipalBDT: number;
  financingCostBDT: number;
  buyerAdvanceBDT: number;
  remainingBuyerPaymentBDT: number;
  farmerNetPayoutBDT: number;
  hasWarning: boolean;
  warningTextEn?: string;
  warningTextBn?: string;
}

export interface SharedDemoState {
  version: number;
  farmer: SharedFarmerProfile;
  loans: SharedLoanRecord[];
  crops: SharedCropListing[];
  orders: SharedBuyerOrder[];
  transactions: SharedTransactionItem[];
  disasterReports: SharedDisasterReport[];
  notifications: SharedNotification[];
  activityHistory: string[];
}

export const SHARED_DEMO_STORAGE_KEY = 'seedtosell_shared_demo_v5';

const DEFAULT_CROP_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="%23EAF2EB"/><circle cx="200" cy="108" r="38" fill="%23245C42" opacity="0.18"/><path d="M172 132c0-18 12-34 28-40 16 6 28 22 28 40 0 12-12 22-28 22s-28-10-28-22z" fill="%23245C42"/><text x="200" y="186" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23245C42">SEEDTOSELL Crop Lot</text></svg>';

export function createInitialDemoState(): SharedDemoState {
  return {
    version: 5,
    farmer: {
      farmerId: 'STS-FRM-101',
      nameBn: 'মোঃ আব্দুল করিম',
      nameEn: 'Abdul Karim',
      mobile: '017XX-XXX412',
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
      primaryCropEn: 'Rice',
      accountMasked: 'bKash / Bank ···· 7391',
    },
    loans: [
      {
        loanId: 'STS-LN-2026-101',
        farmerId: 'STS-FRM-101',
        farmerNameBn: 'মোঃ আব্দুল করিম',
        farmerNameEn: 'Abdul Karim',
        district: 'Bogura',
        village: 'Shyampur',
        cropType: 'Rice',
        cultivationArea: '2 Bigha',
        landArrangement: 'Owned & Sharecropped (Demo)',
        farmingLocation: 'Shyampur Plot, Bogura',
        expectedHarvest: '2026-12-30',
        existingLoanInfo: 'No overdue loan (Demo)',
        estimatedExpensesBDT: 24000,
        purpose: 'Seeds, fertilizer & irrigation (Demo)',
        applicationDate: '2026-12-02',
        applicationStatus: 'Approved',
        requestedAmountBDT: 20000,
        approvedAmountBDT: 20000,
        firstInstallmentBDT: 12000,
        secondInstallmentBDT: 8000,
        firstInstallmentDisbursed: true,
        secondInstallmentDisbursed: false,
        disbursedPrincipalBDT: 12000,
        financingCostBDT: 1000,
        repaymentStatus: 'Active',
        nextDueDate: '2027-01-05 (Demo)',
        officerNote: 'Approved in demo; 2nd installment awaits crop verification completion.',
        infoRequests: [],
        photoSummary: 'Demo paddy & plot photos attached',
      },
    ],
    crops: [
      {
        id: 'STS-CRP-101',
        farmerId: 'STS-FRM-101',
        farmerNameBn: 'মোঃ আব্দুল করিম',
        farmerNameEn: 'Abdul Karim',
        villageBn: 'শ্যামপুর',
        villageEn: 'Shyampur',
        districtBn: 'বগুড়া',
        districtEn: 'Bogura',
        cropNameBn: 'ধান',
        cropNameEn: 'Rice',
        category: 'Rice',
        areaBigha: 2,
        plantingDate: '2026-10-15',
        expectedHarvestBn: '২৫ দিন পর',
        expectedHarvestEn: '25 days',
        harvestSortRank: 25,
        addedOrder: 1,
        availableQuantityKg: 1000,
        minOrderQuantityKg: 100,
        pricePerKgBDT: 42,
        growthStatusBn: 'বেড়ে উঠছে',
        growthStatusEn: 'Growing',
        verificationStatus: 'In Progress',
        assignedInspector: 'Demo Inspector — M. Rahman',
        verificationNotes: 'Initial crop growth observed; awaiting final verification sign-off (Demo).',
        farmerDescription: 'Paddy crop across 2 Bigha in Shyampur, Bogura (Demo).',
        imageUrl: DEFAULT_CROP_IMAGE,
      },
    ],
    orders: [
      {
        orderId: 'STS-ORD-301',
        cropId: 'STS-CRP-101',
        farmerId: 'STS-FRM-101',
        cropNameBn: 'ধান',
        cropNameEn: 'Rice',
        farmerNameBn: 'মোঃ আব্দুল করিম',
        farmerNameEn: 'Abdul Karim',
        districtBn: 'বগুড়া',
        districtEn: 'Bogura',
        quantityKg: 1000,
        pricePerKgBDT: 42,
        totalValueBDT: 42000,
        advancePercent: 20,
        advanceAmountBDT: 8400,
        remainingAmountBDT: 33600,
        advanceConfirmed: true,
        orderDate: '2026-12-03',
        deliveryDate: '2026-12-30',
        status: 'Order Confirmed',
        buyerName: 'Padma Agro Demo Buyer',
        buyerMobile: '017XX-XXX550',
        deliveryLocation: 'Bogura Hub (Demo)',
        instructions: 'Simulated 20% advance recorded; no real funds moved.',
      },
    ],
    transactions: [
      {
        txId: 'SIM-TX-1001',
        relatedId: 'STS-LN-2026-101',
        counterparty: 'Abdul Karim (Demo)',
        type: 'Loan Disbursement',
        amountBDT: 12000,
        date: '2026-12-02',
        status: 'Simulated Completed',
        note: 'Simulated 1st loan installment (৳12,000) — no real transfer',
      },
      {
        txId: 'SIM-TX-1002',
        relatedId: 'STS-ORD-301',
        counterparty: 'Padma Agro Demo Buyer → Abdul Karim',
        type: 'Buyer Advance',
        amountBDT: 8400,
        date: '2026-12-03',
        status: 'Simulated Completed',
        note: 'Simulated 20% buyer advance on ৳42,000 order — no real funds',
      },
    ],
    disasterReports: [
      {
        id: 'STS-DIS-401',
        farmerId: 'STS-FRM-101',
        farmerNameBn: 'মোঃ আব্দুল করিম',
        farmerNameEn: 'Abdul Karim',
        district: 'Bogura',
        hazardType: 'Flood',
        cropAffected: 'Rice (2 Bigha — Demo)',
        reportedDamage: 'Minor waterlogging near field edge; drainage cleared (Demo).',
        photoLabel: 'Shyampur Plot Edge Photo (Demo)',
        submittedDate: '2026-12-04',
        reviewStatus: 'Pending Review',
        officerNotes: 'Logged for demo review.',
      },
    ],
    notifications: [
      {
        id: 'N-1',
        titleBn: 'আপনার ঋণের আবেদন অনুমোদিত হয়েছে (ডেমো)।',
        titleEn: 'Your loan has been approved (Demo).',
        detailBn: 'প্রথম কিস্তি ৳১২,০০০ বিতরণ দেখানো হয়েছে; দ্বিতীয় কিস্তি ৳৮,০০০ ফসল যাচাইয়ের পর আসবে।',
        detailEn: '1st installment (৳12,000) simulated; 2nd (৳8,000) requires completed crop verification.',
        read: false,
      },
      {
        id: 'N-2',
        titleBn: 'ক্রেতার অর্ডার নিশ্চিত হয়েছে (ডেমো)।',
        titleEn: 'A buyer has placed and confirmed an order (Demo).',
        detailBn: '১,০০০ কেজি ধান — মোট মূল্য ৳৪২,০০০ (২০% অগ্রিম ৳৮,৪০০ সিমুলেটেড)।',
        detailEn: '1,000 kg Rice — ৳42,000 total (20% advance ৳8,400 simulated).',
        read: false,
      },
    ],
    activityHistory: [
      'Demo loan STS-LN-2026-101 approved with 1st installment ৳12,000 simulated.',
      'Demo buyer order STS-ORD-301 recorded for 1,000 kg Rice (৳42,000).',
    ],
  };
}

export function loadSharedDemoState(): SharedDemoState {
  try {
    const raw = localStorage.getItem(SHARED_DEMO_STORAGE_KEY);
    if (!raw) return createInitialDemoState();
    const parsed = JSON.parse(raw) as Partial<SharedDemoState>;
    const base = createInitialDemoState();
    if (!parsed || typeof parsed !== 'object' || !parsed.farmer || !Array.isArray(parsed.loans)) {
      return base;
    }
    return {
      version: 5,
      farmer: { ...base.farmer, ...parsed.farmer },
      loans: parsed.loans.length > 0 ? parsed.loans : base.loans,
      crops: Array.isArray(parsed.crops) ? parsed.crops : base.crops,
      orders: Array.isArray(parsed.orders) ? parsed.orders : base.orders,
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : base.transactions,
      disasterReports: Array.isArray(parsed.disasterReports)
        ? parsed.disasterReports
        : base.disasterReports,
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : base.notifications,
      activityHistory: Array.isArray(parsed.activityHistory)
        ? parsed.activityHistory
        : base.activityHistory,
    };
  } catch {
    return createInitialDemoState();
  }
}

export function saveSharedDemoState(state: SharedDemoState): void {
  try {
    localStorage.setItem(SHARED_DEMO_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function calculateSettlementBreakdown(
  loan: SharedLoanRecord | undefined,
  orders: SharedBuyerOrder[]
): SettlementBreakdown {
  const cropSaleValueBDT = orders.reduce((sum, o) => sum + (Number(o.totalValueBDT) || 0), 0);
  const buyerAdvanceBDT = orders
    .filter((o) => o.advanceConfirmed)
    .reduce((sum, o) => sum + (Number(o.advanceAmountBDT) || 0), 0);

  // Outstanding principal reflects disbursed installments (not undisbursed tranches)
  const outstandingLoanPrincipalBDT = loan ? Number(loan.disbursedPrincipalBDT) || 0 : 0;
  const financingCostBDT = loan ? Number(loan.financingCostBDT) || 0 : 0;

  const remainingBuyerPaymentBDT = Math.max(0, cropSaleValueBDT - buyerAdvanceBDT);
  const rawNet = cropSaleValueBDT - outstandingLoanPrincipalBDT - financingCostBDT;
  const farmerNetPayoutBDT = Math.max(0, rawNet);

  const hasWarning = rawNet < 0;

  return {
    cropSaleValueBDT,
    outstandingLoanPrincipalBDT,
    financingCostBDT,
    buyerAdvanceBDT,
    remainingBuyerPaymentBDT,
    farmerNetPayoutBDT,
    hasWarning,
    warningTextEn: hasWarning
      ? 'Illustrative deduction exceeds crop sale value in current demo numbers; final bank terms apply.'
      : undefined,
    warningTextBn: hasWarning
      ? 'বর্তমান ডেমো হিসাবে ঋণ ও খরচ ফসলের বিক্রয় মূল্যের চেয়ে বেশি দেখাচ্ছে; চূড়ান্ত ব্যাংক শর্ত প্রযোজ্য।'
      : undefined,
  };
}