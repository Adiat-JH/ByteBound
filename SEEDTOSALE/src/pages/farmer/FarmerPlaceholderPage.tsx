import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Languages } from 'lucide-react';
import { BrandLogo, Footer } from '../../components/common';
import { PortalSwitcherBar } from '../../components/common/PortalSwitcherBar';
import { Badge, Card, Button } from '../../components/ui';
import { FarmerSidebar, FarmerBottomNav } from '../../components/farmer';
import { formatBDT } from '../../utils/format';
import type { FarmerSection as LegacyFarmerSection } from '../../data/farmerMockData';
import { FarmerAiInsightsSection } from '../../components/ai';
import {
  calculateSettlementBreakdown,
  createInitialDemoState,
  loadSharedDemoState,
  saveSharedDemoState,
  type SharedBuyerOrder,
  type SharedCropListing,
  type SharedDemoState,
  type SharedDisasterReport,
  type SharedLoanRecord,
} from '../../data/sharedDemoStore';

type FarmerNavSection = LegacyFarmerSection | 'settlement' | 'ai-insights';

export const FarmerPlaceholderPage: React.FC = () => {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [activeSection, setActiveSection] = useState<FarmerNavSection>('home');
  const [demoState, setDemoState] = useState<SharedDemoState>(() => loadSharedDemoState());

  // Loan application state
  const [step, setStep] = useState<number>(1);
  const [loanError, setLoanError] = useState<string>('');
  const [createdLoanId, setCreatedLoanId] = useState<string>('');
  const [fullName, setFullName] = useState<string>(demoState.farmer.nameBn);
  const [mobile, setMobile] = useState<string>(demoState.farmer.mobile);
  const [nid, setNid] = useState<string>(demoState.farmer.nidMasked);
  const [village, setVillage] = useState<string>(demoState.farmer.villageBn);
  const [district, setDistrict] = useState<string>(demoState.farmer.districtBn);
  const [upazila, setUpazila] = useState<string>(demoState.farmer.upazilaBn);
  const [cropType, setCropType] = useState<string>('ধান');
  const [cultivationArea, setCultivationArea] = useState<string>('২ বিঘা');
  const [landArrangement, setLandArrangement] = useState<string>('নিজস্ব ও বর্গা জমি');
  const [expectedHarvestDate, setExpectedHarvestDate] = useState<string>('2026-12-30');
  const [farmingLocation, setFarmingLocation] = useState<string>('শ্যামপুর, বগুড়া');
  const [requestedAmount, setRequestedAmount] = useState<string>('20000');
  const [purpose, setPurpose] = useState<string>('বীজ, সার ও সেচ খরচ');
  const [estimatedExpenses, setEstimatedExpenses] = useState<string>('24000');
  const [existingLoanInfo, setExistingLoanInfo] = useState<string>('কোনো বকেয়া ঋণ নেই (ডেমো)');
  const [photoNames, setPhotoNames] = useState<string>('');

  // Crop creation & verification state
  const [newCropNameBn, setNewCropNameBn] = useState<string>('আলু');
  const [newCropCategory, setNewCropCategory] = useState<SharedCropListing['category']>('Potato');
  const [newCropArea, setNewCropArea] = useState<string>('1.5');
  const [newCropQty, setNewCropQty] = useState<string>('800');
  const [newCropPrice, setNewCropPrice] = useState<string>('30');
  const [newCropHarvestBn, setNewCropHarvestBn] = useState<string>('৪০ দিন পর');
  const [cropMsg, setCropMsg] = useState<string>('');

  const [verifyCropId, setVerifyCropId] = useState<string>(demoState.crops[0]?.id ?? '');
  const [verifyNote, setVerifyNote] = useState<string>('');
  const [verifyMsg, setVerifyMsg] = useState<string>('');

  // Disaster report state
  const [hazardType, setHazardType] = useState<SharedDisasterReport['hazardType']>('Flood');
  const [affectedCrop, setAffectedCrop] = useState<string>('ধান (২ বিঘা — ডেমো)');
  const [damageDesc, setDamageDesc] = useState<string>('');
  const [disasterMsg, setDisasterMsg] = useState<string>('');

  // Profile state
  const [profileNameBn, setProfileNameBn] = useState<string>(demoState.farmer.nameBn);
  const [profileVillageBn, setProfileVillageBn] = useState<string>(demoState.farmer.villageBn);
  const [profileDistrictBn, setProfileDistrictBn] = useState<string>(demoState.farmer.districtBn);
  const [profileMsg, setProfileMsg] = useState<string>('');

  useEffect(() => {
    saveSharedDemoState(demoState);
  }, [demoState]);

  const handleResetDemo = () => {
    const fresh = createInitialDemoState();
    saveSharedDemoState(fresh);
    setDemoState(fresh);
    setCreatedLoanId('');
    setStep(1);
    setCropMsg('ডেমো ডেটা প্রাথমিক অবস্থায় রিসেট হয়েছে।');
  };

  const isBn = lang === 'bn';
  const primaryLoan = demoState.loans[0];
  const mainCrop = demoState.crops[0];
  const settlement = calculateSettlementBreakdown(primaryLoan, demoState.orders);

  const pushEvent = (bnTitle: string, enTitle: string, bnDetail: string, enDetail: string) => {
    setDemoState((prev) => ({
      ...prev,
      notifications: [
        {
          id: `N-${Date.now()}`,
          titleBn: bnTitle,
          titleEn: enTitle,
          detailBn: bnDetail,
          detailEn: enDetail,
          read: false,
        },
        ...prev.notifications,
      ],
      activityHistory: [`${enTitle} — ${enDetail}`, ...prev.activityHistory],
    }));
  };

  const handleLoanSubmit = () => {
    setLoanError('');
    const amt = Number(requestedAmount);
    const exp = Number(estimatedExpenses);
    if (!fullName.trim() || !mobile.trim() || !village.trim() || !district.trim() || Number.isNaN(amt) || amt <= 0) {
      setLoanError(
        isBn
          ? 'অনুগ্রহ করে নাম, মোবাইল, ঠিকানা ও সঠিক ঋণের পরিমাণ দিন।'
          : 'Please provide name, mobile, location, and valid requested loan amount.'
      );
      return;
    }

    const firstTranche = Math.round(amt * 0.6);
    const secondTranche = Math.max(0, amt - firstTranche);
    const newId = `STS-LN-${Math.floor(1000 + Math.random() * 9000)}`;

    const record: SharedLoanRecord = {
      loanId: newId,
      farmerId: demoState.farmer.farmerId,
      farmerNameBn: fullName.trim(),
      farmerNameEn: demoState.farmer.nameEn,
      district: district.trim(),
      village: village.trim(),
      cropType: cropType.trim() || 'Rice',
      cultivationArea: cultivationArea.trim() || '2 Bigha',
      landArrangement: landArrangement.trim() || 'Demo Arrangement',
      farmingLocation: farmingLocation.trim() || `${village.trim()}, ${district.trim()}`,
      expectedHarvest: expectedHarvestDate || '2026-12-30',
      existingLoanInfo: existingLoanInfo.trim() || 'None (Demo)',
      estimatedExpensesBDT: Number.isNaN(exp) || exp <= 0 ? amt : exp,
      purpose: purpose.trim() || 'Crop inputs (Demo)',
      applicationDate: new Date().toISOString().slice(0, 10),
      applicationStatus: 'Pending',
      requestedAmountBDT: amt,
      approvedAmountBDT: amt,
      firstInstallmentBDT: firstTranche,
      secondInstallmentBDT: secondTranche,
      firstInstallmentDisbursed: false,
      secondInstallmentDisbursed: false,
      disbursedPrincipalBDT: 0,
      financingCostBDT: Math.round(amt * 0.05),
      repaymentStatus: 'Pending Approval',
      nextDueDate: 'Awaiting officer review (Demo)',
      infoRequests: [],
      photoSummary: photoNames || 'Demo photos attached in Farmer Portal',
    };

    setDemoState((prev) => ({
      ...prev,
      loans: [record, ...prev.loans],
      notifications: [
        {
          id: `N-${Date.now()}`,
          titleBn: `ঋণের আবেদন (${newId}) জমা হয়েছে (ডেমো)।`,
          titleEn: `Your loan application (${newId}) has been submitted (Demo).`,
          detailBn: 'ব্যাংক পোর্টালে পর্যালোচনার জন্য পাঠানো হয়েছে।',
          detailEn: 'Visible in Bank Portal queue for officer review.',
          read: false,
        },
        ...prev.notifications,
      ],
      activityHistory: [`Loan application ${newId} submitted (Demo).`, ...prev.activityHistory],
    }));

    setCreatedLoanId(newId);
  };

  const handleAddCrop = (e: React.FormEvent) => {
    e.preventDefault();
    setCropMsg('');
    const areaNum = Number(newCropArea);
    const qtyNum = Number(newCropQty);
    const priceNum = Number(newCropPrice);
    if (!newCropNameBn.trim() || areaNum <= 0 || qtyNum <= 0 || priceNum <= 0) {
      setCropMsg(
        isBn
          ? 'ফসলের নাম, জমির পরিমাণ, কেজি ও প্রতি কেজির সঠিক দাম লিখুন।'
          : 'Enter valid crop name, area, quantity in kg, and price per kg.'
      );
      return;
    }

    const newCrop: SharedCropListing = {
      id: `STS-CRP-${Date.now()}`,
      farmerId: demoState.farmer.farmerId,
      farmerNameBn: demoState.farmer.nameBn,
      farmerNameEn: demoState.farmer.nameEn,
      villageBn: demoState.farmer.villageBn,
      villageEn: demoState.farmer.villageEn,
      districtBn: demoState.farmer.districtBn,
      districtEn: demoState.farmer.districtEn,
      cropNameBn: newCropNameBn.trim(),
      cropNameEn: newCropNameBn.trim(),
      category: newCropCategory,
      areaBigha: areaNum,
      plantingDate: new Date().toISOString().slice(0, 10),
      expectedHarvestBn: newCropHarvestBn.trim() || '৩০ দিন পর',
      expectedHarvestEn: newCropHarvestBn.trim() || '30 days',
      harvestSortRank: 30,
      addedOrder: demoState.crops.length + 10,
      availableQuantityKg: qtyNum,
      minOrderQuantityKg: Math.min(50, qtyNum),
      pricePerKgBDT: priceNum,
      growthStatusBn: 'প্রাথমিক বৃদ্ধি',
      growthStatusEn: 'Early Growth',
      verificationStatus: 'Pending',
      assignedInspector: 'Unassigned (Demo)',
      verificationNotes: 'Newly listed in Farmer Portal (Demo).',
      farmerDescription: `${newCropNameBn.trim()} — ${areaNum} বিঘা (${qtyNum} kg — Demo).`,
      imageUrl:
        'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="%23EAF2EB"/><circle cx="200" cy="108" r="38" fill="%23245C42" opacity="0.18"/><path d="M172 132c0-18 12-34 28-40 16 6 28 22 28 40 0 12-12 22-28 22s-28-10-28-22z" fill="%23245C42"/><text x="200" y="186" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23245C42">SEEDTOSELL Crop Lot</text></svg>',
    };

    setDemoState((prev) => ({
      ...prev,
      crops: [newCrop, ...prev.crops],
    }));
    setVerifyCropId(newCrop.id);
    pushEvent(
      `নতুন ফসল (${newCrop.cropNameBn}) যুক্ত ও মার্কেটপ্লেসে দৃশ্যমান (ডেমো)।`,
      `Crop listing (${newCrop.cropNameEn}) added and shared to Buyer Marketplace (Demo).`,
      `${newCrop.availableQuantityKg} কেজি @ ৳${newCrop.pricePerKgBDT}/kg`,
      `${newCrop.availableQuantityKg} kg @ ৳${newCrop.pricePerKgBDT}/kg`
    );
    setCropMsg(
      isBn
        ? 'ফসল যুক্ত হয়েছে এবং বায়ার মার্কেটপ্লেসে দেখা যাবে (ডেমো)।'
        : 'Crop added and synced to Buyer Portal marketplace (Demo).'
    );
  };

  const handleSubmitVerificationEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    setVerifyMsg('');
    if (!verifyCropId) return;
    setDemoState((prev) => ({
      ...prev,
      crops: prev.crops.map((c) =>
        c.id === verifyCropId
          ? {
              ...c,
              verificationStatus: 'In Progress',
              farmerDescription: verifyNote.trim() || c.farmerDescription,
              verificationNotes: `Evidence submitted by farmer: ${verifyNote.trim() || 'Updated crop note (Demo)'}`,
            }
          : c
      ),
    }));
    pushEvent(
      'ফসলের যাচাইয়ের প্রমাণ জমা দেওয়া হয়েছে (ডেমো)।',
      'Crop verification evidence submitted (Demo).',
      'ব্যাংক যাচাই পোর্টালে দৃশ্যমান হয়েছে।',
      'Ready for verification officer review in Bank Portal.'
    );
    setVerifyNote('');
    setVerifyMsg(
      isBn
        ? 'প্রমাণ জমা হয়েছে; ব্যাংক পোর্টালে যাচাইয়ের জন্য পাঠানো হয়েছে (ডেমো)।'
        : 'Verification evidence submitted for Bank Portal review (Demo).'
    );
  };

  const handleMarkReadyForDelivery = (order: SharedBuyerOrder) => {
    if (order.status !== 'Order Confirmed' && order.status !== 'Harvest Preparation') return;
    setDemoState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.orderId === order.orderId ? { ...o, status: 'Ready for Delivery' } : o
      ),
    }));
    pushEvent(
      `অর্ডার ${order.orderId} সরবরাহের জন্য প্রস্তুত (ডেমো)।`,
      `Order ${order.orderId} marked Ready for Delivery by farmer (Demo).`,
      `${order.cropNameBn} — ${order.quantityKg} kg`,
      `${order.cropNameEn} — ${order.quantityKg} kg`
    );
  };

  const handleSubmitDisaster = (e: React.FormEvent) => {
    e.preventDefault();
    setDisasterMsg('');
    const newRep = {
      id: `STS-DIS-${Math.floor(100 + Math.random() * 900)}`,
      farmerId: demoState.farmer.farmerId,
      farmerNameBn: demoState.farmer.nameBn,
      farmerNameEn: demoState.farmer.nameEn,
      district: demoState.farmer.districtEn,
      hazardType,
      cropAffected: affectedCrop.trim() || 'Rice (Demo)',
      reportedDamage: damageDesc.trim() || 'Demo crop damage note submitted.',
      photoLabel: 'Demo damage photo reference',
      submittedDate: new Date().toISOString().slice(0, 10),
      reviewStatus: 'Pending Review' as const,
      officerNotes: 'Submitted from Farmer Portal (Demo).',
    };
    setDemoState((prev) => ({
      ...prev,
      disasterReports: [newRep, ...prev.disasterReports],
    }));
    setDamageDesc('');
    setDisasterMsg(
      isBn
        ? 'ক্ষতির প্রতিবেদন জমা হয়েছে এবং ব্যাংক পোর্টালে পাঠানো হয়েছে (ডেমো)।'
        : 'Damage report submitted to Bank Portal queue (Demo).'
    );
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg('');
    setDemoState((prev) => ({
      ...prev,
      farmer: {
        ...prev.farmer,
        nameBn: profileNameBn.trim() || prev.farmer.nameBn,
        villageBn: profileVillageBn.trim() || prev.farmer.villageBn,
        districtBn: profileDistrictBn.trim() || prev.farmer.districtBn,
      },
    }));
    setProfileMsg(isBn ? 'প্রোফাইল সংরক্ষিত হয়েছে (ডেমো)।' : 'Profile saved locally (Demo).');
  };

  return (
    <div
      className={[
        'min-h-screen flex flex-col bg-[#F8F8F3] text-[#252B26] pb-20 lg:pb-0',
        isBn ? 'font-bn' : 'font-en',
      ].join(' ')}
    >
      <header className="bg-white border-b border-[#E6E9E3] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link to="/" className="focus:outline-none">
              <BrandLogo lang={lang} />
            </Link>
            <Badge tone="soft-green" lang={lang} className="hidden sm:inline-flex">
              {isBn ? 'কৃষক পোর্টাল' : 'Farmer Portal'}
            </Badge>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#CFE0D2] bg-[#EAF2EB] text-[#245C42] text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Languages className="w-4 h-4" aria-hidden="true" />
              <span>{isBn ? 'বাংলা / English' : 'English / বাংলা'}</span>
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-1 min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-[#F8F8F3] text-[#252B26] hover:bg-[#EAF2EB] text-xs sm:text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{isBn ? 'হোম' : 'Home'}</span>
            </Link>
          </div>
        </div>
      </header>

      <PortalSwitcherBar lang={lang} onResetDemo={handleResetDemo} />

      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 flex gap-6">
        <FarmerSidebar
          active={(activeSection === 'settlement' ? 'loan-tracking' : activeSection) as LegacyFarmerSection}
          onSelect={(sec) => setActiveSection(sec)}
          lang={lang}
        />

        <main className="flex-1 min-w-0 space-y-6">
          {activeSection === 'home' && (
            <>
              <Card padding="lg">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <Badge tone="warning" lang={lang}>
                    {isBn ? 'ডেমো কৃষক প্রোফাইল (নমুনা তথ্য)' : 'Demo Farmer Profile'}
                  </Badge>
                  <span className="text-xs text-[#737B73]">
                    {demoState.farmer.villageBn}, {demoState.farmer.districtBn} · {demoState.farmer.primaryCropBn} · {demoState.farmer.cultivationAreaBigha} বিঘা
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#252B26]">
                  {isBn ? `আসসালামু আলাইকুম, ${demoState.farmer.nameBn}` : `Assalamu Alaikum, ${demoState.farmer.nameEn}`}
                </h1>
                <p className="text-sm text-[#737B73] mt-1">
                  {isBn
                    ? 'আপনার কৃষিকাজ ও ঋণের সব তথ্য এক জায়গায় দেখুন।'
                    : 'View your farming updates, crop progress, and loan details in one place.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                  <Button variant="primary" size="lg" lang={lang} onClick={() => setActiveSection('loan-apply')}>
                    {isBn ? 'ঋণের আবেদন করুন' : 'Apply for Loan'}
                  </Button>
                  <Button variant="secondary" size="lg" lang={lang} onClick={() => setActiveSection('my-crops')}>
                    {isBn ? 'ফসলের তথ্য দিন' : 'Update Crop Info'}
                  </Button>
                  <Button variant="outline" size="lg" lang={lang} onClick={() => setActiveSection('buyer-orders')}>
                    {isBn ? 'অর্ডার দেখুন' : 'View Buyer Orders'}
                  </Button>
                  <Button variant="outline" size="lg" lang={lang} onClick={() => setActiveSection('ai-insights')}>{isBn ? 'স্মার্ট এআই ও বাংলা সহকারী' : 'Smart AI & Bangla Assistant'}</Button><Button variant="outline" size="lg" lang={lang} onClick={() => setActiveSection('loan-tracking')}>
                    {isBn ? 'ঋণের হিসাব দেখুন' : 'View Loan Summary'}
                  </Button>
                </div>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Card padding="md">
                  <h2 className="text-base font-bold mb-3">
                    {isBn ? 'ঋণের সংক্ষিপ্ত হিসাব (ডেমো)' : 'Loan Summary (Demo)'}
                  </h2>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between py-1 border-b border-[#E6E9E3]">
                      <dt className="text-[#737B73]">{isBn ? 'অনুমোদিত ঋণ' : 'Approved loan'}</dt>
                      <dd className="font-bold">{formatBDT(primaryLoan?.approvedAmountBDT ?? 0, 'bn')}</dd>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E6E9E3]">
                      <dt className="text-[#737B73]">{isBn ? 'বিতরণকৃত কিস্তি' : 'Disbursed principal'}</dt>
                      <dd className="font-bold text-[#245C42]">{formatBDT(primaryLoan?.disbursedPrincipalBDT ?? 0, 'bn')}</dd>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E6E9E3]">
                      <dt className="text-[#737B73]">{isBn ? '২য় কিস্তির অবস্থা' : '2nd installment'}</dt>
                      <dd className="font-semibold">
                        {primaryLoan?.secondInstallmentDisbursed
                          ? isBn ? 'বিতরণ হয়েছে (ডেমো)' : 'Disbursed (Demo)'
                          : mainCrop?.verificationStatus === 'Verified'
                          ? isBn ? 'যাচাই সম্পন্ন — বিতরণের জন্য প্রস্তুত' : 'Verified — Ready for 2nd tranche'
                          : isBn ? 'ফসল যাচাইয়ের অপেক্ষায়' : 'Pending crop verification'}
                      </dd>
                    </div>
                    <div className="flex justify-between py-1">
                      <dt className="text-[#737B73]">{isBn ? 'আবেদনের অবস্থা' : 'Application status'}</dt>
                      <dd className="font-semibold text-[#43845C]">{primaryLoan?.applicationStatus}</dd>
                    </div>
                  </dl>
                </Card>

                <Card padding="md">
                  <h2 className="text-base font-bold mb-3">
                    {isBn ? 'আমার ফসলের সংক্ষিপ্ত তথ্য (ডেমো)' : 'My Crop Summary (Demo)'}
                  </h2>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between py-1 border-b border-[#E6E9E3]">
                      <dt className="text-[#737B73]">{isBn ? 'ফসল' : 'Crop'}</dt>
                      <dd className="font-bold">{mainCrop?.cropNameBn ?? 'ধান'}</dd>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E6E9E3]">
                      <dt className="text-[#737B73]">{isBn ? 'জমি' : 'Land'}</dt>
                      <dd className="font-semibold">{mainCrop?.areaBigha ?? 2} বিঘা</dd>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E6E9E3]">
                      <dt className="text-[#737B73]">{isBn ? 'সম্ভাব্য ফসল কাটা' : 'Expected harvest'}</dt>
                      <dd className="font-semibold">{mainCrop?.expectedHarvestBn ?? '২৫ দিন পর'}</dd>
                    </div>
                    <div className="flex justify-between py-1">
                      <dt className="text-[#737B73]">{isBn ? 'যাচাই অবস্থা' : 'Verification status'}</dt>
                      <dd className="font-semibold text-[#245C42]">{mainCrop?.verificationStatus}</dd>
                    </div>
                  </dl>
                </Card>
              </div>

              <Card padding="md">
                <h2 className="text-base font-bold mb-3">
                  {isBn ? 'সাম্প্রতিক বিজ্ঞপ্তি ও কার্যক্রম (ডেমো)' : 'Notifications & Activity (Demo)'}
                </h2>
                <ul className="space-y-2 text-sm">
                  {demoState.notifications.slice(0, 4).map((n) => (
                    <li key={n.id} className="p-3 rounded-[10px] bg-[#EAF2EB]/60 border border-[#CFE0D2]">
                      <p className="font-semibold">{isBn ? n.titleBn : n.titleEn}</p>
                      <p className="text-xs text-[#737B73] mt-0.5">{isBn ? n.detailBn : n.detailEn}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </>
          )}

          {activeSection === 'loan-apply' && (
            <Card padding="lg" className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h1 className="text-xl sm:text-2xl font-bold">
                  {isBn ? 'ঋণের আবেদন (ধাপ ' + step + ' / 5)' : `Loan Application (Step ${step} of 5)`}
                </h1>
                <Badge tone="warning" lang={lang}>ডেমো সিমুলেশন</Badge>
              </div>

              {loanError && (
                <div className="p-3 rounded-[10px] bg-[#FDF1F0] border border-[#F2C6C3] text-sm text-[#C6534D]">
                  {loanError}
                </div>
              )}

              {createdLoanId && (
                <div className="p-4 rounded-[10px] bg-[#EAF2EB] border border-[#CFE0D2] space-y-1">
                  <p className="font-bold text-[#245C42]">
                    {isBn ? 'আপনার আবেদন সফলভাবে জমা হয়েছে।' : 'Your application has been submitted (Demo).'}
                  </p>
                  <p className="text-sm font-en">Demo Application ID: {createdLoanId}</p>
                  <p className="text-xs text-[#737B73]">
                    {isBn
                      ? 'ব্যাংক কর্তৃপক্ষ আপনার আবেদন পর্যালোচনা করবে (ডেমো সিমুলেশন)।'
                      : 'Bank officer can now review this application in Bank Portal (Demo only).'}
                  </p>
                </div>
              )}

              {step === 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block mb-1 font-medium">{isBn ? 'পূর্ণ নাম' : 'Full Name'}</label>
                    <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">{isBn ? 'মোবাইল নম্বর' : 'Mobile Number'}</label>
                    <input value={mobile} onChange={(e) => setMobile(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">{isBn ? 'এনআইডি নম্বর (ডেমো)' : 'NID (Demo)'}</label>
                    <input value={nid} onChange={(e) => setNid(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">{isBn ? 'গ্রাম' : 'Village'}</label>
                    <input value={village} onChange={(e) => setVillage(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">{isBn ? 'জেলা' : 'District'}</label>
                    <input value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">{isBn ? 'উপজেলা' : 'Upazila'}</label>
                    <input value={upazila} onChange={(e) => setUpazila(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block mb-1 font-medium">{isBn ? 'ফসলের ধরন' : 'Crop Type'}</label>
                    <input value={cropType} onChange={(e) => setCropType(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">{isBn ? 'চাষের জমির পরিমাণ' : 'Cultivation Area'}</label>
                    <input value={cultivationArea} onChange={(e) => setCultivationArea(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">{isBn ? 'জমির মালিকানা/ব্যবস্থা' : 'Land Arrangement'}</label>
                    <input value={landArrangement} onChange={(e) => setLandArrangement(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium">{isBn ? 'সম্ভাব্য ফসল কাটার তারিখ' : 'Expected Harvest Date'}</label>
                    <input type="date" value={expectedHarvestDate} onChange={(e) => setExpectedHarvestDate(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block mb-1 font-medium">{isBn ? 'চাষের অবস্থান' : 'Farming Location'}</label>
                    <input value={farmingLocation} onChange={(e) => setFarmingLocation(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-3 text-sm">
                  <div className="p-3 rounded-[10px] bg-[#EAF2EB] text-[#245C42] text-xs">
                    {isBn
                      ? 'নমুনা শুরুর সীমা: ৳১৫,০০০–৳৩০,০০০ (শুধুমাত্র উদাহরণ, নিশ্চিত প্রস্তাব নয়)।'
                      : 'Illustrative starting range: ৳15,000–৳30,000 (example only).'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 font-medium">{isBn ? 'প্রয়োজনীয় ঋণের পরিমাণ (৳)' : 'Requested Amount (৳)'}</label>
                      <input type="number" value={requestedAmount} onChange={(e) => setRequestedAmount(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                    </div>
                    <div>
                      <label className="block mb-1 font-medium">{isBn ? 'আনুমানিক চাষের খরচ (৳)' : 'Estimated Expenses (৳)'}</label>
                      <input type="number" value={estimatedExpenses} onChange={(e) => setEstimatedExpenses(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                    </div>
                    <div>
                      <label className="block mb-1 font-medium">{isBn ? 'ঋণের উদ্দেশ্য' : 'Purpose'}</label>
                      <input value={purpose} onChange={(e) => setPurpose(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                    </div>
                    <div>
                      <label className="block mb-1 font-medium">{isBn ? 'চলমান ঋণের তথ্য' : 'Existing Loan Info'}</label>
                      <input value={existingLoanInfo} onChange={(e) => setExistingLoanInfo(e.target.value)} className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-3 text-sm">
                  <p className="text-xs text-[#737B73]">
                    {isBn ? 'ডেমো ছবি নির্বাচন করুন (কৃষক, ফসল ও জমি):' : 'Select demo photos (farmer, crop, land):'}
                  </p>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => {
                      const files = Array.from(e.target.files ?? []).map((f) => f.name);
                      setPhotoNames(files.join(', '));
                    }}
                    className="text-xs"
                  />
                  {photoNames && <p className="text-xs text-[#245C42]">Selected: {photoNames}</p>}
                </div>
              )}

              {step === 5 && (
                <div className="p-4 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] text-sm space-y-1">
                  <p className="font-bold">{fullName} ({village}, {district})</p>
                  <p>{isBn ? 'ফসল ও জমি:' : 'Crop & Land:'} {cropType} · {cultivationArea}</p>
                  <p>{isBn ? 'ঋণের পরিমাণ:' : 'Requested Loan:'} {formatBDT(Number(requestedAmount) || 0, 'bn')}</p>
                </div>
              )}

              <div className="flex justify-between gap-3 pt-4 border-t border-[#E6E9E3]">
                <Button variant="outline" size="md" lang={lang} disabled={step === 1} onClick={() => setStep((s) => Math.max(1, s - 1))}>
                  {isBn ? 'পেছনে যান' : 'Back'}
                </Button>
                {step < 5 ? (
                  <Button variant="primary" size="md" lang={lang} onClick={() => setStep((s) => Math.min(5, s + 1))}>
                    {isBn ? 'পরবর্তী ধাপ' : 'Next'}
                  </Button>
                ) : (
                  <Button variant="primary" size="lg" lang={lang} onClick={handleLoanSubmit}>
                    {isBn ? 'আবেদন জমা দিন' : 'Submit Demo Application'}
                  </Button>
                )}
              </div>
            </Card>
          )}

          {activeSection === 'my-crops' && (
            <div className="space-y-6">
              <Card padding="lg" className="space-y-4">
                <h1 className="text-xl sm:text-2xl font-bold">
                  {isBn ? 'আমার ফসল ও নতুন তালিকা যুক্ত করুন (ডেমো)' : 'My Crops & Add Listing (Demo)'}
                </h1>
                {cropMsg && <p className="text-sm text-[#245C42] font-semibold">{cropMsg}</p>}
                <form onSubmit={handleAddCrop} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div>
                    <label className="block mb-1 text-xs font-medium">{isBn ? 'ফসলের নাম' : 'Crop Name'}</label>
                    <input value={newCropNameBn} onChange={(e) => setNewCropNameBn(e.target.value)} className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 text-xs font-medium">Category</label>
                    <select value={newCropCategory} onChange={(e) => setNewCropCategory(e.target.value as SharedCropListing['category'])} className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white">
                      <option value="Rice">Rice</option>
                      <option value="Potato">Potato</option>
                      <option value="Onion">Onion</option>
                      <option value="Maize">Maize</option>
                      <option value="Vegetables">Vegetables</option>
                      <option value="Fruits">Fruits</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-1 text-xs font-medium">{isBn ? 'জমি (বিঘা)' : 'Area (Bigha)'}</label>
                    <input type="number" step="0.5" value={newCropArea} onChange={(e) => setNewCropArea(e.target.value)} className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 text-xs font-medium">{isBn ? 'পরিমাণ (কেজি)' : 'Quantity (kg)'}</label>
                    <input type="number" value={newCropQty} onChange={(e) => setNewCropQty(e.target.value)} className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 text-xs font-medium">{isBn ? 'দর (৳/কেজি)' : 'Price (৳/kg)'}</label>
                    <input type="number" value={newCropPrice} onChange={(e) => setNewCropPrice(e.target.value)} className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block mb-1 text-xs font-medium">{isBn ? 'সম্ভাব্য কাটা' : 'Expected Harvest'}</label>
                    <input value={newCropHarvestBn} onChange={(e) => setNewCropHarvestBn(e.target.value)} className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div className="sm:col-span-3">
                    <Button type="submit" variant="primary" size="md" lang={lang}>
                      {isBn ? 'ফসল যুক্ত করুন' : 'Add Crop to Marketplace'}
                    </Button>
                  </div>
                </form>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                  {demoState.crops.map((c) => (
                    <div key={c.id} className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] text-sm">
                      <div className="flex justify-between items-center">
                        <span className="font-bold">{c.cropNameBn} — {c.areaBigha} বিঘা</span>
                        <Badge tone="soft-green" lang="en">{c.verificationStatus}</Badge>
                      </div>
                      <p className="text-xs text-[#737B73] mt-1">
                        {c.availableQuantityKg} kg · {formatBDT(c.pricePerKgBDT, 'bn')}/kg · {c.expectedHarvestBn}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card padding="lg" className="space-y-3">
                <h2 className="text-lg font-bold">
                  {isBn ? 'ফসল যাচাইয়ের প্রমাণ জমা দিন (ডেমো)' : 'Submit Crop Verification Evidence (Demo)'}
                </h2>
                {verifyMsg && <p className="text-sm text-[#245C42] font-semibold">{verifyMsg}</p>}
                <form onSubmit={handleSubmitVerificationEvidence} className="space-y-3 text-sm">
                  <select
                    value={verifyCropId}
                    onChange={(e) => setVerifyCropId(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white"
                  >
                    {demoState.crops.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.cropNameBn} ({c.id}) — {c.verificationStatus}
                      </option>
                    ))}
                  </select>
                  <input
                    value={verifyNote}
                    onChange={(e) => setVerifyNote(e.target.value)}
                    placeholder={isBn ? 'হালনাগাদ ফসলের বিবরণ লিখুন (ডেমো)' : 'Enter crop growth update note (Demo)'}
                    className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white"
                  />
                  <Button type="submit" variant="secondary" size="md" lang={lang}>
                    {isBn ? 'যাচাইয়ের তথ্য পাঠান' : 'Submit Evidence'}
                  </Button>
                </form>
              </Card>
            </div>
          )}

          {activeSection === 'buyer-orders' && (
            <Card padding="lg" className="space-y-4">
              <h1 className="text-xl sm:text-2xl font-bold">
                {isBn ? 'ক্রেতার অর্ডার ও সরবরাহ (ডেমো)' : 'Buyer Orders & Harvest Readiness (Demo)'}
              </h1>
              {demoState.orders.map((ord) => (
                <div key={ord.orderId} className="p-4 rounded-[12px] bg-[#F8F8F3] border border-[#E6E9E3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
                  <div className="space-y-1">
                    <p className="font-bold">
                      {ord.cropNameBn} — {ord.quantityKg} kg · {formatBDT(ord.totalValueBDT, 'bn')}
                    </p>
                    <p className="text-xs text-[#737B73] font-en">
                      {ord.orderId} · Buyer: {ord.buyerName} · Advance: {ord.advanceConfirmed ? `Confirmed (৳${ord.advanceAmountBDT})` : 'Pending'} · Status: {ord.status}
                    </p>
                  </div>
                  {(ord.status === 'Order Confirmed' || ord.status === 'Harvest Preparation') && (
                    <Button variant="primary" size="sm" lang={lang} onClick={() => handleMarkReadyForDelivery(ord)}>
                      {isBn ? 'সরবরাহের জন্য প্রস্তুত' : 'Mark Ready for Delivery'}
                    </Button>
                  )}
                </div>
              ))}
            </Card>
          )}

          {activeSection === 'loan-tracking' && (
            <Card padding="lg" className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h1 className="text-xl sm:text-2xl font-bold">
                  {isBn ? 'ঋণের হিসাব ও ফসল বিক্রির সমন্বয় (ডেমো)' : 'Loan Ledger & Final Settlement (Demo)'}
                </h1>
                <Badge tone="warning" lang={lang}>ডেমো হিসাব</Badge>
              </div>

              {primaryLoan && (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                    <dt className="text-xs text-[#737B73]">Loan ID</dt>
                    <dd className="font-bold font-en">{primaryLoan.loanId} ({primaryLoan.applicationStatus})</dd>
                  </div>
                  <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                    <dt className="text-xs text-[#737B73]">{isBn ? 'অনুমোদিত ঋণ' : 'Approved Loan'}</dt>
                    <dd className="font-bold">{formatBDT(primaryLoan.approvedAmountBDT, 'bn')}</dd>
                  </div>
                  <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                    <dt className="text-xs text-[#737B73]">{isBn ? '১ম কিস্তি (৳১২,০০০ নমুনা)' : '1st Installment'}</dt>
                    <dd className="font-semibold">
                      {formatBDT(primaryLoan.firstInstallmentBDT, 'bn')} —{' '}
                      {primaryLoan.firstInstallmentDisbursed ? (isBn ? 'বিতরণ হয়েছে' : 'Disbursed') : (isBn ? 'অপেক্ষমাণ' : 'Pending')}
                    </dd>
                  </div>
                  <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                    <dt className="text-xs text-[#737B73]">{isBn ? '২য় কিস্তি (৳৮,০০০ নমুনা)' : '2nd Installment'}</dt>
                    <dd className="font-semibold">
                      {formatBDT(primaryLoan.secondInstallmentBDT, 'bn')} —{' '}
                      {primaryLoan.secondInstallmentDisbursed ? (isBn ? 'বিতরণ হয়েছে' : 'Disbursed') : (isBn ? 'যাচাই সাপেক্ষে অপেক্ষমাণ' : 'Pending verification')}
                    </dd>
                  </div>
                </dl>
              )}

              <div className="p-4 rounded-[12px] bg-[#EAF2EB]/70 border border-[#CFE0D2] space-y-2 text-sm">
                <p className="font-bold text-[#245C42]">
                  {isBn
                    ? 'ফসল বিক্রির টাকা থেকে বকেয়া ঋণ ও নির্ধারিত খরচ সমন্বয়ের পর বাকি টাকা আপনি পাবেন।'
                    : 'Net payout = Crop sale value − Outstanding loan principal − Financing cost (Demo).'}
                </p>
                <p>{isBn ? 'ফসল বিক্রির মূল্য (ডেমো):' : 'Crop sale value (Demo):'} <strong>{formatBDT(settlement.cropSaleValueBDT, 'bn')}</strong></p>
                <p>{isBn ? 'বকেয়া ঋণের মূলধন (বিতরণকৃত ডেমো):' : 'Outstanding loan principal (Demo):'} <strong>{formatBDT(settlement.outstandingLoanPrincipalBDT, 'bn')}</strong></p>
                <p>{isBn ? 'অর্থায়ন খরচ (নমুনা):' : 'Financing cost (Demo):'} <strong>{formatBDT(settlement.financingCostBDT, 'bn')}</strong></p>
                <p className="text-base font-bold text-[#245C42] pt-1">
                  {isBn ? 'কৃষকের আনুমানিক নিট প্রাপ্য (ডেমো):' : 'Farmer net payout (Demo):'} {formatBDT(settlement.farmerNetPayoutBDT, 'bn')}
                </p>
                {settlement.hasWarning && (
                  <p className="text-xs text-[#C6534D]">{isBn ? settlement.warningTextBn : settlement.warningTextEn}</p>
                )}
              </div>
            </Card>
          )}

          {activeSection === 'disaster-alerts' && (
            <Card padding="lg" className="space-y-4">
              <h1 className="text-xl sm:text-2xl font-bold">
                {isBn ? 'দুর্যোগ সতর্কতা ও ক্ষতির তথ্য (ডেমো)' : 'Disaster Alerts & Damage Report (Demo)'}
              </h1>
              {disasterMsg && <p className="text-sm text-[#245C42] font-semibold">{disasterMsg}</p>}
              <form onSubmit={handleSubmitDisaster} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <select value={hazardType} onChange={(e) => setHazardType(e.target.value as SharedDisasterReport['hazardType'])} className="min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white">
                  <option value="Flood">বন্যা (Flood)</option>
                  <option value="Cyclone">ঘূর্ণিঝড় (Cyclone)</option>
                  <option value="Drought">খরা (Drought)</option>
                  <option value="Heavy Rain">অতিবৃষ্টি (Heavy Rain)</option>
                </select>
                <input value={affectedCrop} onChange={(e) => setAffectedCrop(e.target.value)} className="min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                <input value={damageDesc} onChange={(e) => setDamageDesc(e.target.value)} placeholder={isBn ? 'ক্ষতির সংক্ষিপ্ত বিবরণ (ডেমো)' : 'Brief damage note (Demo)'} className="sm:col-span-2 min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                <div className="sm:col-span-2">
                  <Button type="submit" variant="primary" size="md" lang={lang}>
                    {isBn ? 'ক্ষতির তথ্য জমা দিন' : 'Submit Damage Report'}
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {activeSection === 'ai-insights' && <FarmerAiInsightsSection demoState={demoState} lang={lang} />}

          {activeSection === 'profile' && (
            <Card padding="lg" className="space-y-4">
              <h1 className="text-xl sm:text-2xl font-bold">
                {isBn ? 'আমার প্রোফাইল (ডেমো)' : 'My Profile (Demo)'}
              </h1>
              {profileMsg && <p className="text-sm text-[#245C42] font-semibold">{profileMsg}</p>}
              <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <input value={profileNameBn} onChange={(e) => setProfileNameBn(e.target.value)} className="min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                <input value={profileVillageBn} onChange={(e) => setProfileVillageBn(e.target.value)} className="min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                <input value={profileDistrictBn} onChange={(e) => setProfileDistrictBn(e.target.value)} className="min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white" />
                <div className="sm:col-span-2">
                  <Button type="submit" variant="primary" size="md" lang={lang}>
                    {isBn ? 'সংরক্ষণ করুন' : 'Save Profile'}
                  </Button>
                </div>
              </form>
            </Card>
          )}
        </main>
      </div>

      <Footer lang={lang} />
      <FarmerBottomNav
        active={(activeSection === 'settlement' ? 'loan-tracking' : activeSection) as LegacyFarmerSection}
        onSelect={(sec) => setActiveSection(sec)}
        lang={lang}
      />
    </div>
  );
};