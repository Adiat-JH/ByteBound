export type BankSection =
  | 'dashboard'
  | 'farmers'
  | 'applications'
  | 'verification'
  | 'loans'
  | 'transactions'
  | 'disasters'
  | 'reports'
  | 'settings';

export type BankApplicationStatus =
  | 'Pending'
  | 'Under Review'
  | 'Approved'
  | 'Rejected'
  | 'More Info Requested';

export type BankVerificationStatus =
  | 'Pending'
  | 'In Progress'
  | 'Verified'
  | 'Needs Review';

export type RepaymentStatusLabel =
  | 'Active'
  | 'On Track'
  | 'Partial Repaid'
  | 'Settlement Pending';

export type TransactionKind =
  | 'Loan Disbursement'
  | 'Buyer Advance'
  | 'Harvest Settlement'
  | 'Loan Repayment'
  | 'Farmer Payout';

export type TransactionStateLabel =
  | 'Simulated Completed'
  | 'Simulated Scheduled'
  | 'Under Review';

export type DisasterReviewState =
  | 'Pending Review'
  | 'More Evidence Requested'
  | 'Reviewed'
  | 'Extension Recommended (Demo)';

export interface FarmerDirectoryRecord {
  id: string;
  farmerName: string;
  mobileMasked: string;
  nidMasked: string;
  nidVerifiedDemo: boolean;
  district: string;
  upazila: string;
  village: string;
  cropType: string;
  secondaryCrop: string;
  cultivationArea: string;
  expectedHarvest: string;
  applicationStatus: BankApplicationStatus;
  existingLoanInfo: string;
  previousRepaymentHistory: string;
  requestedAmountBDT: number;
  estimatedExpensesBDT: number;
  cropVerificationStatus: BankVerificationStatus;
  fieldInspectionStatus: string;
  submittedEvidenceSummary: string;
  verificationNotes: string;
  photoLabel: string;
  loanHistory: {
    code: string;
    season: string;
    amountBDT: number;
    status: string;
    repaymentNote: string;
  }[];
}

export interface BankLoanApplicationItem {
  id: string;
  farmerId: string;
  farmerName: string;
  district: string;
  village: string;
  cropType: string;
  cultivationArea: string;
  landArrangement: string;
  farmingLocation: string;
  requestedAmountBDT: number;
  approvedAmountBDT?: number;
  financingCostAssumptionBDT?: number;
  estimatedExpensesBDT: number;
  expectedHarvest: string;
  existingLoanInfo: string;
  applicationDate: string;
  status: BankApplicationStatus;
  photoSummary: string;
  verificationSummary: string;
  illustrativeRepaymentNote: string;
  officerNote?: string;
  rejectionReason?: string;
  infoRequests: string[];
  activityLog: string[];
  isFromFarmerPortal?: boolean;
}

export interface VerificationTaskRecord {
  id: string;
  farmerId: string;
  farmerName: string;
  cropType: string;
  village: string;
  district: string;
  photoLabel: string;
  farmerDescription: string;
  submissionDate: string;
  status: BankVerificationStatus;
  assignedInspector: string;
  notes: string;
}

export interface ManagedLoanRecord {
  loanId: string;
  farmerId: string;
  farmerName: string;
  district: string;
  cropType: string;
  approvedAmountBDT: number;
  disbursedAmountBDT: number;
  outstandingBalanceBDT: number;
  financingCostBDT: number;
  repaymentStatus: RepaymentStatusLabel;
  nextDueDate: string;
  installments: {
    label: string;
    amountBDT: number;
    status: string;
  }[];
}

export interface SimulatedTransactionRecord {
  txId: string;
  counterparty: string;
  type: TransactionKind;
  amountBDT: number;
  date: string;
  status: TransactionStateLabel;
  note: string;
}

export interface DisasterDamageReport {
  id: string;
  farmerId: string;
  farmerName: string;
  district: string;
  hazardType: 'Flood' | 'Drought' | 'Heavy Rain' | 'Cyclone';
  cropAffected: string;
  reportedDamage: string;
  photoLabel: string;
  submittedDate: string;
  reviewStatus: DisasterReviewState;
  officerNotes: string;
}

export interface BankSettingsConfig {
  institutionLabel: string;
  officerName: string;
  defaultFinancingCostPercentDemo: number;
  requireReasonOnReject: boolean;
}

export const INITIAL_BANK_SETTINGS: BankSettingsConfig = {
  institutionLabel: 'Demo Partner Financial Desk (Illustrative Only)',
  officerName: 'Loan Officer',
  defaultFinancingCostPercentDemo: 5,
  requireReasonOnReject: true,
};

export const INITIAL_FARMER_DIRECTORY: FarmerDirectoryRecord[] = [
  {
    id: 'STS-FRM-101',
    farmerName: 'Abdul Karim',
    mobileMasked: '017XX-XXX412',
    nidMasked: 'XXXX-XXXX-4821',
    nidVerifiedDemo: true,
    district: 'Bogura',
    upazila: 'Shibganj',
    village: 'Shyampur',
    cropType: 'Rice',
    secondaryCrop: 'Potato',
    cultivationArea: '2 Bigha',
    expectedHarvest: 'In 25 days (Demo)',
    applicationStatus: 'Under Review',
    existingLoanInfo: 'No prior bank default (Demo)',
    previousRepaymentHistory: '1 prior seasonal cycle settled on schedule (Demo)',
    requestedAmountBDT: 20000,
    estimatedExpensesBDT: 24000,
    cropVerificationStatus: 'In Progress',
    fieldInspectionStatus: 'Demo field note logged',
    submittedEvidenceSummary: 'Farmer photo, paddy plot photo, and land boundary note (Demo)',
    verificationNotes: 'Initial crop growth looks steady; awaiting final photo check (Demo).',
    photoLabel: 'Paddy Field — Shyampur (Demo)',
    loanHistory: [
      {
        code: 'LN-2025-88',
        season: 'Aman 2025 (Demo)',
        amountBDT: 15000,
        status: 'Completed (Demo)',
        repaymentNote: 'Settled after harvest sale (Demo)',
      },
    ],
  },
  {
    id: 'STS-FRM-102',
    farmerName: 'Rahima Begum',
    mobileMasked: '018XX-XXX819',
    nidMasked: 'XXXX-XXXX-9104',
    nidVerifiedDemo: true,
    district: 'Rangpur',
    upazila: 'Mithapukur',
    village: 'Balapara',
    cropType: 'Potato',
    secondaryCrop: 'Maize',
    cultivationArea: '1.5 Bigha',
    expectedHarvest: 'In 40 days (Demo)',
    applicationStatus: 'Pending',
    existingLoanInfo: 'None reported (Demo)',
    previousRepaymentHistory: 'First-time platform demo applicant',
    requestedAmountBDT: 25000,
    estimatedExpensesBDT: 29000,
    cropVerificationStatus: 'Pending',
    fieldInspectionStatus: 'Awaiting assignment (Demo)',
    submittedEvidenceSummary: 'Potato ridge photo and seed cost estimate (Demo)',
    verificationNotes: 'Pending review by demo verification desk.',
    photoLabel: 'Potato Plot — Balapara (Demo)',
    loanHistory: [],
  },
  {
    id: 'STS-FRM-103',
    farmerName: 'Tariqul Islam',
    mobileMasked: '019XX-XXX205',
    nidMasked: 'XXXX-XXXX-3372',
    nidVerifiedDemo: true,
    district: 'Rajshahi',
    upazila: 'Paba',
    village: 'Damkura',
    cropType: 'Maize',
    secondaryCrop: 'Onion',
    cultivationArea: '2.5 Bigha',
    expectedHarvest: 'In 35 days (Demo)',
    applicationStatus: 'Approved',
    existingLoanInfo: 'No active overdue balance (Demo)',
    previousRepaymentHistory: '2 seasonal cycles completed (Demo)',
    requestedAmountBDT: 30000,
    estimatedExpensesBDT: 34000,
    cropVerificationStatus: 'Verified',
    fieldInspectionStatus: 'Demo verification completed',
    submittedEvidenceSummary: 'Maize crop photo and irrigation log (Demo)',
    verificationNotes: 'Verified in demo workflow; suitable for staged tranches.',
    photoLabel: 'Maize Plot — Damkura (Demo)',
    loanHistory: [
      {
        code: 'LN-2025-41',
        season: 'Rabi 2025 (Demo)',
        amountBDT: 22000,
        status: 'Completed (Demo)',
        repaymentNote: 'Settled via buyer offtake flow (Demo)',
      },
    ],
  },
  {
    id: 'STS-FRM-104',
    farmerName: 'Farhana Akter',
    mobileMasked: '016XX-XXX663',
    nidMasked: 'XXXX-XXXX-7519',
    nidVerifiedDemo: true,
    district: 'Mymensingh',
    upazila: 'Muktagacha',
    village: 'Kharua',
    cropType: 'Vegetables',
    secondaryCrop: 'Rice',
    cultivationArea: '1 Bigha',
    expectedHarvest: 'In 20 days (Demo)',
    applicationStatus: 'More Info Requested',
    existingLoanInfo: 'None reported (Demo)',
    previousRepaymentHistory: 'No prior record (Demo)',
    requestedAmountBDT: 15000,
    estimatedExpensesBDT: 17500,
    cropVerificationStatus: 'Needs Review',
    fieldInspectionStatus: 'Clarification requested (Demo)',
    submittedEvidenceSummary: 'Vegetable bed photo submitted (Demo)',
    verificationNotes: 'Requested clearer plot boundary photo for demo review.',
    photoLabel: 'Vegetable Bed — Kharua (Demo)',
    loanHistory: [],
  },
  {
    id: 'STS-FRM-105',
    farmerName: 'Kamrul Hasan',
    mobileMasked: '015XX-XXX940',
    nidMasked: 'XXXX-XXXX-6120',
    nidVerifiedDemo: true,
    district: 'Jashore',
    upazila: 'Jhikargacha',
    village: 'Bankura',
    cropType: 'Onion',
    secondaryCrop: 'Vegetables',
    cultivationArea: '1.8 Bigha',
    expectedHarvest: 'In 45 days (Demo)',
    applicationStatus: 'Pending',
    existingLoanInfo: 'Small local input advance noted (Demo)',
    previousRepaymentHistory: '1 prior cycle on schedule (Demo)',
    requestedAmountBDT: 22000,
    estimatedExpensesBDT: 26000,
    cropVerificationStatus: 'Pending',
    fieldInspectionStatus: 'Queued for review (Demo)',
    submittedEvidenceSummary: 'Onion field photo and cost breakdown (Demo)',
    verificationNotes: 'Awaiting officer review.',
    photoLabel: 'Onion Field — Bankura (Demo)',
    loanHistory: [
      {
        code: 'LN-2025-19',
        season: 'Kharif 2025 (Demo)',
        amountBDT: 14000,
        status: 'Completed (Demo)',
        repaymentNote: 'Completed on schedule (Demo)',
      },
    ],
  },
];

export const INITIAL_LOAN_APPLICATIONS: BankLoanApplicationItem[] = [
  {
    id: 'STS-APP-201',
    farmerId: 'STS-FRM-101',
    farmerName: 'Abdul Karim',
    district: 'Bogura',
    village: 'Shyampur',
    cropType: 'Rice',
    cultivationArea: '2 Bigha',
    landArrangement: 'Owned & Sharecropped (Demo)',
    farmingLocation: 'Shyampur Plot, Bogura',
    requestedAmountBDT: 20000,
    estimatedExpensesBDT: 24000,
    expectedHarvest: 'In 25 days (Demo)',
    existingLoanInfo: 'No overdue loan (Demo)',
    applicationDate: '2026-12-02',
    status: 'Under Review',
    photoSummary: 'Paddy crop & land photos attached (Demo)',
    verificationSummary: 'In Progress — Demo field note available',
    illustrativeRepaymentNote: 'Illustrative harvest-linked repayment after crop sale (Demo)',
    infoRequests: [],
    activityLog: ['Application logged for demo officer review on 2026-12-02'],
  },
  {
    id: 'STS-APP-202',
    farmerId: 'STS-FRM-102',
    farmerName: 'Rahima Begum',
    district: 'Rangpur',
    village: 'Balapara',
    cropType: 'Potato',
    cultivationArea: '1.5 Bigha',
    landArrangement: 'Leased Plot (Demo)',
    farmingLocation: 'Balapara, Mithapukur, Rangpur',
    requestedAmountBDT: 25000,
    estimatedExpensesBDT: 29000,
    expectedHarvest: 'In 40 days (Demo)',
    existingLoanInfo: 'None reported (Demo)',
    applicationDate: '2026-12-03',
    status: 'Pending',
    photoSummary: 'Potato ridge & farmer photo attached (Demo)',
    verificationSummary: 'Pending — Awaiting inspector assignment (Demo)',
    illustrativeRepaymentNote: 'Illustrative post-harvest settlement schedule (Demo)',
    infoRequests: [],
    activityLog: ['Submitted into demo queue on 2026-12-03'],
  },
  {
    id: 'STS-APP-203',
    farmerId: 'STS-FRM-103',
    farmerName: 'Tariqul Islam',
    district: 'Rajshahi',
    village: 'Damkura',
    cropType: 'Maize',
    cultivationArea: '2.5 Bigha',
    landArrangement: 'Owned Land (Demo)',
    farmingLocation: 'Damkura, Paba, Rajshahi',
    requestedAmountBDT: 30000,
    approvedAmountBDT: 28000,
    financingCostAssumptionBDT: 1400,
    estimatedExpensesBDT: 34000,
    expectedHarvest: 'In 35 days (Demo)',
    existingLoanInfo: 'None (Demo)',
    applicationDate: '2026-11-29',
    status: 'Approved',
    photoSummary: 'Maize growth photo verified in demo',
    verificationSummary: 'Verified (Demo)',
    illustrativeRepaymentNote: 'Illustrative 2-tranche release & harvest settlement (Demo)',
    officerNote: 'Approved in demo simulation subject to bank disbursement rules.',
    infoRequests: [],
    activityLog: ['Marked Approved in demo workflow on 2026-12-01'],
  },
  {
    id: 'STS-APP-204',
    farmerId: 'STS-FRM-104',
    farmerName: 'Farhana Akter',
    district: 'Mymensingh',
    village: 'Kharua',
    cropType: 'Vegetables',
    cultivationArea: '1 Bigha',
    landArrangement: 'Family Plot (Demo)',
    farmingLocation: 'Kharua, Muktagacha, Mymensingh',
    requestedAmountBDT: 15000,
    estimatedExpensesBDT: 17500,
    expectedHarvest: 'In 20 days (Demo)',
    existingLoanInfo: 'None (Demo)',
    applicationDate: '2026-12-04',
    status: 'More Info Requested',
    photoSummary: 'Vegetable bed photo attached (Demo)',
    verificationSummary: 'Needs Review (Demo)',
    illustrativeRepaymentNote: 'Illustrative short-cycle harvest settlement (Demo)',
    infoRequests: ['Please clarify plot boundary and input cost items (Demo note).'],
    activityLog: ['Requested additional information in demo review on 2026-12-04'],
  },
];

export const INITIAL_VERIFICATION_TASKS: VerificationTaskRecord[] = [
  {
    id: 'VER-301',
    farmerId: 'STS-FRM-101',
    farmerName: 'Abdul Karim',
    cropType: 'Rice',
    village: 'Shyampur',
    district: 'Bogura',
    photoLabel: 'Paddy Plot — Shyampur (Demo)',
    farmerDescription: 'Irrigation and fertilizer applied; paddy stalks growing evenly (Demo).',
    submissionDate: '2026-12-02',
    status: 'In Progress',
    assignedInspector: 'Demo Inspector — M. Rahman',
    notes: 'Awaiting final photo review in demo queue.',
  },
  {
    id: 'VER-302',
    farmerId: 'STS-FRM-102',
    farmerName: 'Rahima Begum',
    cropType: 'Potato',
    village: 'Balapara',
    district: 'Rangpur',
    photoLabel: 'Potato Field — Balapara (Demo)',
    farmerDescription: 'Early potato sprouting observed across 1.5 Bigha (Demo).',
    submissionDate: '2026-12-03',
    status: 'Pending',
    assignedInspector: 'Unassigned (Demo)',
    notes: 'Ready for inspector assignment.',
  },
  {
    id: 'VER-303',
    farmerId: 'STS-FRM-103',
    farmerName: 'Tariqul Islam',
    cropType: 'Maize',
    village: 'Damkura',
    district: 'Rajshahi',
    photoLabel: 'Maize Plot — Damkura (Demo)',
    farmerDescription: 'Healthy maize stand with proper row spacing (Demo).',
    submissionDate: '2026-11-28',
    status: 'Verified',
    assignedInspector: 'Demo Inspector — S. Khatun',
    notes: 'Demo verification note marked complete.',
  },
  {
    id: 'VER-304',
    farmerId: 'STS-FRM-104',
    farmerName: 'Farhana Akter',
    cropType: 'Vegetables',
    village: 'Kharua',
    district: 'Mymensingh',
    photoLabel: 'Vegetable Bed — Kharua (Demo)',
    farmerDescription: 'Seasonal leafy and gourd vegetables planted (Demo).',
    submissionDate: '2026-12-04',
    status: 'Needs Review',
    assignedInspector: 'Demo Inspector — M. Rahman',
    notes: 'Needs clearer plot photo before completion.',
  },
];

export const INITIAL_MANAGED_LOANS: ManagedLoanRecord[] = [
  {
    loanId: 'STS-LN-2026-104',
    farmerId: 'STS-FRM-101',
    farmerName: 'Abdul Karim',
    district: 'Bogura',
    cropType: 'Rice',
    approvedAmountBDT: 20000,
    disbursedAmountBDT: 12000,
    outstandingBalanceBDT: 20000,
    financingCostBDT: 1000,
    repaymentStatus: 'Active',
    nextDueDate: '2027-01-05 (Demo)',
    installments: [
      { label: 'Tranche 1 (Demo)', amountBDT: 12000, status: 'Disbursed (Demo)' },
      { label: 'Tranche 2 (Demo)', amountBDT: 8000, status: 'Scheduled (Demo)' },
      { label: 'Harvest Settlement (Demo)', amountBDT: 21000, status: 'Pending Harvest (Demo)' },
    ],
  },
  {
    loanId: 'STS-LN-2026-108',
    farmerId: 'STS-FRM-103',
    farmerName: 'Tariqul Islam',
    district: 'Rajshahi',
    cropType: 'Maize',
    approvedAmountBDT: 28000,
    disbursedAmountBDT: 18000,
    outstandingBalanceBDT: 18000,
    financingCostBDT: 1400,
    repaymentStatus: 'On Track',
    nextDueDate: '2027-01-20 (Demo)',
    installments: [
      { label: 'Tranche 1 (Demo)', amountBDT: 18000, status: 'Disbursed (Demo)' },
      { label: 'Tranche 2 (Demo)', amountBDT: 10000, status: 'Scheduled (Demo)' },
    ],
  },
];

export const INITIAL_SIMULATED_TRANSACTIONS: SimulatedTransactionRecord[] = [
  {
    txId: 'SIM-TX-9001',
    counterparty: 'Abdul Karim (Demo)',
    type: 'Loan Disbursement',
    amountBDT: 12000,
    date: '2026-12-01',
    status: 'Simulated Completed',
    note: 'Simulated 1st loan tranche — no real funds transferred',
  },
  {
    txId: 'SIM-TX-9002',
    counterparty: 'Demo Buyer → Abdul Karim',
    type: 'Buyer Advance',
    amountBDT: 8000,
    date: '2026-12-03',
    status: 'Simulated Scheduled',
    note: 'Simulated buyer advance reference — demo only',
  },
  {
    txId: 'SIM-TX-9003',
    counterparty: 'Abdul Karim Harvest Pool (Demo)',
    type: 'Harvest Settlement',
    amountBDT: 42000,
    date: '2026-12-30',
    status: 'Under Review',
    note: 'Simulated crop sale gross reference — demo only',
  },
  {
    txId: 'SIM-TX-9004',
    counterparty: 'Tariqul Islam (Demo)',
    type: 'Loan Repayment',
    amountBDT: 10000,
    date: '2026-11-25',
    status: 'Simulated Completed',
    note: 'Simulated prior cycle repayment — demo only',
  },
  {
    txId: 'SIM-TX-9005',
    counterparty: 'Abdul Karim (Estimated Net — Demo)',
    type: 'Farmer Payout',
    amountBDT: 21000,
    date: '2027-01-05',
    status: 'Simulated Scheduled',
    note: 'Illustrative net payout after demo loan & cost adjustment',
  },
];

export const INITIAL_DISASTER_REPORTS: DisasterDamageReport[] = [
  {
    id: 'DIS-401',
    farmerId: 'STS-FRM-101',
    farmerName: 'Abdul Karim',
    district: 'Bogura',
    hazardType: 'Flood',
    cropAffected: 'Rice (2 Bigha — Demo)',
    reportedDamage: 'Water touched lower edge of plot; early drainage note logged (Demo).',
    photoLabel: 'Flood Edge Photo — Shyampur (Demo)',
    submittedDate: '2026-12-04',
    reviewStatus: 'Pending Review',
    officerNotes: 'Awaiting demo officer review.',
  },
  {
    id: 'DIS-402',
    farmerId: 'STS-FRM-102',
    farmerName: 'Rahima Begum',
    district: 'Rangpur',
    hazardType: 'Drought',
    cropAffected: 'Potato (1.5 Bigha — Demo)',
    reportedDamage: 'Dry topsoil reported; extra irrigation requested (Demo).',
    photoLabel: 'Soil Moisture Photo — Balapara (Demo)',
    submittedDate: '2026-12-03',
    reviewStatus: 'Reviewed',
    officerNotes: 'Reviewed in demo; extension eligibility remains subject to bank approval.',
  },
  {
    id: 'DIS-403',
    farmerId: 'STS-FRM-104',
    farmerName: 'Farhana Akter',
    district: 'Mymensingh',
    hazardType: 'Heavy Rain',
    cropAffected: 'Vegetables (1 Bigha — Demo)',
    reportedDamage: 'Brief waterlogging on vegetable rows (Demo).',
    photoLabel: 'Drainage Photo — Kharua (Demo)',
    submittedDate: '2026-12-04',
    reviewStatus: 'More Evidence Requested',
    officerNotes: 'Requested follow-up photo after drainage (Demo).',
  },
  {
    id: 'DIS-404',
    farmerId: 'STS-FRM-105',
    farmerName: 'Kamrul Hasan',
    district: 'Jashore',
    hazardType: 'Cyclone',
    cropAffected: 'Onion (1.8 Bigha — Demo)',
    reportedDamage: 'Gusty wind bent tender shoots on outer rows (Demo).',
    photoLabel: 'Wind Impact Photo — Bankura (Demo)',
    submittedDate: '2026-12-02',
    reviewStatus: 'Pending Review',
    officerNotes: 'Logged for demo review.',
  },
];