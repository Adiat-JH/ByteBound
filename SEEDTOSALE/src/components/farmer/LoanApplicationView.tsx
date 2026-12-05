import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Upload } from 'lucide-react';
import { Card, Button, Badge } from '../ui';
import { formatBDT } from '../../utils/format';
import type { FarmerProfileData, LoanApplicationRecord } from '../../data/farmerMockData';

interface LoanApplicationViewProps {
  lang: 'bn' | 'en';
  profile: FarmerProfileData;
  submittedLoans: LoanApplicationRecord[];
  onSubmitLoan: (record: LoanApplicationRecord) => void;
  onGoToTracking: () => void;
}

const TOTAL_STEPS = 5;

export const LoanApplicationView: React.FC<LoanApplicationViewProps> = ({
  lang,
  profile,
  submittedLoans,
  onSubmitLoan,
  onGoToTracking,
}) => {
  const isBn = lang === 'bn';
  const [step, setStep] = useState<number>(1);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submittedRecord, setSubmittedRecord] = useState<LoanApplicationRecord | null>(null);

  const [fullName, setFullName] = useState<string>(profile.nameBn);
  const [mobile, setMobile] = useState<string>(profile.mobile);
  const [nid, setNid] = useState<string>(profile.nidMasked);
  const [village, setVillage] = useState<string>(profile.villageBn);
  const [district, setDistrict] = useState<string>(profile.districtBn);
  const [upazila, setUpazila] = useState<string>(profile.upazilaBn);

  const [cropType, setCropType] = useState<string>('ধান');
  const [cultivationArea, setCultivationArea] = useState<string>('২ বিঘা');
  const [landArrangement, setLandArrangement] = useState<string>('নিজস্ব ও বর্গা জমি');
  const [expectedHarvestDate, setExpectedHarvestDate] = useState<string>('2026-12-30');
  const [farmingLocation, setFarmingLocation] = useState<string>('শ্যামপুর মাঠ, বগুড়া');

  const [requestedAmount, setRequestedAmount] = useState<string>('20000');
  const [purpose, setPurpose] = useState<string>('বীজ, সার ও সেচ খরচ');
  const [estimatedExpenses, setEstimatedExpenses] = useState<string>('24000');
  const [existingLoanInfo, setExistingLoanInfo] = useState<string>('কোনো বকেয়া ঋণ নেই (ডেমো)');

  const [farmerPhotoName, setFarmerPhotoName] = useState<string>('');
  const [farmerPhotoPreview, setFarmerPhotoPreview] = useState<string>('');
  const [cropPhotoName, setCropPhotoName] = useState<string>('');
  const [cropPhotoPreview, setCropPhotoPreview] = useState<string>('');
  const [landPhotoName, setLandPhotoName] = useState<string>('');
  const [landPhotoPreview, setLandPhotoPreview] = useState<string>('');

  const stepTitlesBn = [
    '১. ব্যক্তিগত তথ্য',
    '২. কৃষির তথ্য',
    '৩. ঋণের তথ্য',
    '৪. প্রয়োজনীয় ছবি',
    '৫. যাচাই ও জমা দিন',
  ];

  const stepTitlesEn = [
    '1. Personal Info',
    '2. Farming Info',
    '3. Loan Info',
    '4. Photos',
    '5. Review & Submit',
  ];

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setName: (v: string) => void,
    setPreview: (v: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const validateCurrentStep = (): boolean => {
    setErrorMsg('');
    if (step === 1) {
      if (!fullName.trim() || !mobile.trim() || !nid.trim() || !village.trim() || !district.trim() || !upazila.trim()) {
        setErrorMsg(
          isBn
            ? 'অনুগ্রহ করে ব্যক্তিগত তথ্যের সব ঘর পূরণ করুন।'
            : 'Please fill in all personal information fields.'
        );
        return false;
      }
    }
    if (step === 2) {
      if (!cropType.trim() || !cultivationArea.trim() || !landArrangement.trim() || !expectedHarvestDate.trim() || !farmingLocation.trim()) {
        setErrorMsg(
          isBn
            ? 'অনুগ্রহ করে কৃষির তথ্যের সব ঘর পূরণ করুন।'
            : 'Please fill in all farming information fields.'
        );
        return false;
      }
    }
    if (step === 3) {
      const amt = Number(requestedAmount);
      const exp = Number(estimatedExpenses);
      if (!purpose.trim() || Number.isNaN(amt) || amt <= 0 || Number.isNaN(exp) || exp <= 0) {
        setErrorMsg(
          isBn
            ? 'সঠিক ঋণের পরিমাণ, আনুমানিক খরচ এবং ঋণের উদ্দেশ্য লিখুন।'
            : 'Enter valid loan amount, estimated expenses, and purpose.'
        );
        return false;
      }
    }
    if (step === 4) {
      if (!farmerPhotoName || !cropPhotoName || !landPhotoName) {
        setErrorMsg(
          isBn
            ? 'ডেমো প্রদর্শনের জন্য কৃষক, ফসল ও জমির ৩টি ছবিই নির্বাচন করুন।'
            : 'Select all 3 demo photos (farmer, crop, and land).'
        );
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setStep((prev) => Math.min(TOTAL_STEPS, prev + 1));
    }
  };

  const handleBack = () => {
    setErrorMsg('');
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleFinalSubmit = () => {
    if (!validateCurrentStep()) return;
    const idNum = Math.floor(1000 + Math.random() * 9000);
    const record: LoanApplicationRecord = {
      applicationId: `STS-DEMO-${idNum}`,
      submittedAt: new Date().toLocaleDateString('bn-BD'),
      status: 'আবেদন জমা হয়েছে',
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      nid: nid.trim(),
      village: village.trim(),
      district: district.trim(),
      upazila: upazila.trim(),
      cropType: cropType.trim(),
      cultivationArea: cultivationArea.trim(),
      landArrangement: landArrangement.trim(),
      expectedHarvestDate,
      farmingLocation: farmingLocation.trim(),
      requestedAmountBDT: Number(requestedAmount),
      purpose: purpose.trim(),
      estimatedExpensesBDT: Number(estimatedExpenses),
      existingLoanInfo: existingLoanInfo.trim() || 'নেই',
      farmerPhotoName,
      cropPhotoName,
      landPhotoName,
    };
    onSubmitLoan(record);
    setSubmittedRecord(record);
  };

  const resetForm = () => {
    setSubmittedRecord(null);
    setStep(1);
    setErrorMsg('');
  };

  if (submittedRecord) {
    return (
      <div className="space-y-6">
        <Card padding="lg">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle2 className="w-7 h-7 text-[#43845C] shrink-0" aria-hidden="true" />
            <div>
              <h1 className={`text-xl sm:text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? 'আপনার আবেদন সফলভাবে জমা হয়েছে।' : 'Your demo loan application has been submitted.'}
              </h1>
              <p className={`text-sm text-[#737B73] mt-0.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn
                  ? 'ব্যাংক কর্তৃপক্ষ আপনার আবেদন পর্যালোচনা করবে।'
                  : 'The financing institution will review your application (Demo simulation).'}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-[10px] bg-[#EAF2EB] border border-[#CFE0D2] mb-5 space-y-1.5">
            <p className={`text-xs font-medium text-[#245C42] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'ডেমো আবেদন নম্বর' : 'Demo Application ID'}
            </p>
            <p className="font-en text-lg font-bold text-[#252B26]">{submittedRecord.applicationId}</p>
            <p className={`text-xs text-[#252B26]/80 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn
                ? 'দ্রষ্টব্য: এটি শুধুমাত্র ফ্রন্টএন্ড ডেমো সিমুলেশন; কোনো বাস্তব ব্যাংক বা লেনদেন সম্পন্ন হয়নি।'
                : 'Note: Frontend demo simulation only; no real bank or live transaction occurred.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="md" lang={lang} onClick={onGoToTracking}>
              {isBn ? 'ঋণের হিসাব ও অবস্থা দেখুন' : 'View Loan Status'}
            </Button>
            <Button variant="outline" size="md" lang={lang} onClick={resetForm}>
              {isBn ? 'নতুন আবেদন করুন' : 'Start New Demo Application'}
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const progressPercent = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="space-y-6">
      <Card padding="lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h1 className={`text-xl sm:text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? 'ঋণের আবেদন' : 'Loan Application'}
          </h1>
          <Badge tone="soft-green" lang={lang}>
            {isBn ? `ধাপ ${step} / ${TOTAL_STEPS}` : `Step ${step} of ${TOTAL_STEPS}`}
          </Badge>
        </div>

        <div className="w-full h-2.5 bg-[#EAF2EB] rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-[#245C42] transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6">
          {(isBn ? stepTitlesBn : stepTitlesEn).map((title, idx) => {
            const sNum = idx + 1;
            const activeStep = sNum === step;
            return (
              <button
                key={title}
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setStep(sNum);
                }}
                className={[
                  'px-2.5 py-2 rounded-[8px] border text-left transition-colors cursor-pointer min-h-[40px]',
                  isBn ? 'font-bn text-xs' : 'font-en text-xs',
                  activeStep
                    ? 'bg-[#245C42] text-white border-[#245C42] font-semibold'
                    : 'bg-[#F8F8F3] text-[#252B26] border-[#E6E9E3] hover:bg-[#EAF2EB]',
                ].join(' ')}
              >
                {title}
              </button>
            );
          })}
        </div>

        {errorMsg && (
          <div
            role="alert"
            className={`mb-5 p-3.5 rounded-[10px] bg-[#FDF1F0] border border-[#F2C6C3] text-[#C6534D] text-sm ${isBn ? 'font-bn' : 'font-en'}`}
          >
            {errorMsg}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className={`text-lg font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? '১. ব্যক্তিগত তথ্য' : '1. Personal Information'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'পূর্ণ নাম' : 'Full Name'}
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-bn"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'মোবাইল নম্বর' : 'Mobile Number'}
                </label>
                <input
                  type="text"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-en"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'এনআইডি নম্বর (ডেমো)' : 'NID Number (Demo)'}
                </label>
                <input
                  type="text"
                  value={nid}
                  onChange={(e) => setNid(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-en"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'গ্রাম' : 'Village'}
                </label>
                <input
                  type="text"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-bn"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'জেলা' : 'District'}
                </label>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-bn"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'উপজেলা' : 'Upazila'}
                </label>
                <input
                  type="text"
                  value={upazila}
                  onChange={(e) => setUpazila(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-bn"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className={`text-lg font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? '২. কৃষির তথ্য' : '2. Farming Information'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'ফসলের ধরন' : 'Crop Type'}
                </label>
                <select
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-bn"
                >
                  <option value="ধান">ধান</option>
                  <option value="আলু">আলু</option>
                  <option value="ভুট্টা">ভুট্টা</option>
                  <option value="পেঁয়াজ">পেঁয়াজ</option>
                  <option value="শাকসবজি">শাকসবজি</option>
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'চাষের জমির পরিমাণ' : 'Cultivation Area'}
                </label>
                <input
                  type="text"
                  value={cultivationArea}
                  onChange={(e) => setCultivationArea(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-bn"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'জমির মালিকানা বা চাষের ব্যবস্থা' : 'Land Ownership or Arrangement'}
                </label>
                <input
                  type="text"
                  value={landArrangement}
                  onChange={(e) => setLandArrangement(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-bn"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'সম্ভাব্য ফসল কাটার তারিখ' : 'Expected Harvest Date'}
                </label>
                <input
                  type="date"
                  value={expectedHarvestDate}
                  onChange={(e) => setExpectedHarvestDate(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-en"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'চাষের অবস্থান' : 'Farming Location'}
                </label>
                <input
                  type="text"
                  value={farmingLocation}
                  onChange={(e) => setFarmingLocation(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-bn"
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className={`text-lg font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? '৩. ঋণের তথ্য' : '3. Loan Information'}
            </h2>
            <div className="p-3.5 rounded-[10px] bg-[#EAF2EB] border border-[#CFE0D2] text-xs sm:text-sm text-[#245C42]">
              <span className={isBn ? 'font-bn' : 'font-en'}>
                {isBn
                  ? 'নমুনা শুরুর সীমা: ৳১৫,০০০–৳৩০,০০০ (শুধুমাত্র উদাহরণের জন্য, কোনো নিশ্চিত প্রস্তাব নয়)।'
                  : 'Illustrative starting range: ৳15,000–৳30,000 (example only, not a guaranteed offer).'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'প্রয়োজনীয় ঋণের পরিমাণ (৳)' : 'Requested Loan Amount (৳)'}
                </label>
                <input
                  type="number"
                  value={requestedAmount}
                  onChange={(e) => setRequestedAmount(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-en"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'আনুমানিক চাষের খরচ (৳)' : 'Estimated Farming Expenses (৳)'}
                </label>
                <input
                  type="number"
                  value={estimatedExpenses}
                  onChange={(e) => setEstimatedExpenses(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-en"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'ঋণের উদ্দেশ্য' : 'Purpose of Loan'}
                </label>
                <input
                  type="text"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-bn"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium text-[#252B26] mb-1.5 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? 'চলমান বা পূর্বের ঋণের তথ্য' : 'Existing Loan Information'}
                </label>
                <input
                  type="text"
                  value={existingLoanInfo}
                  onChange={(e) => setExistingLoanInfo(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-[#252B26] font-bn"
                />
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className={`text-lg font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? '৪. প্রয়োজনীয় ছবি (ডেমো আপলোড)' : '4. Required Photos (Demo Upload)'}
            </h2>
            <p className={`text-xs sm:text-sm text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn
                ? 'শুধুমাত্র ডেমো প্রদর্শনের জন্য ব্রাউজারে ছবি নির্বাচন ও প্রিভিউ দেখা যাবে।'
                : 'Demo image preview only; files stay locally in your browser session.'}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="block p-4 rounded-[10px] border border-[#E6E9E3] bg-[#F8F8F3] cursor-pointer hover:bg-[#EAF2EB]/50">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#252B26] mb-2">
                  <Upload className="w-4 h-4 text-[#245C42]" aria-hidden="true" />
                  <span className={isBn ? 'font-bn' : 'font-en'}>
                    {isBn ? 'কৃষকের ছবি' : 'Farmer Photograph'}
                  </span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, setFarmerPhotoName, setFarmerPhotoPreview)}
                  className="text-xs w-full"
                />
                {farmerPhotoPreview && (
                  <img
                    src={farmerPhotoPreview}
                    alt="Farmer demo preview"
                    className="mt-3 w-full h-32 object-cover rounded-[8px] border border-[#E6E9E3]"
                  />
                )}
                {farmerPhotoName && (
                  <p className="text-xs text-[#245C42] mt-1.5 truncate">{farmerPhotoName}</p>
                )}
              </label>

              <label className="block p-4 rounded-[10px] border border-[#E6E9E3] bg-[#F8F8F3] cursor-pointer hover:bg-[#EAF2EB]/50">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#252B26] mb-2">
                  <Upload className="w-4 h-4 text-[#245C42]" aria-hidden="true" />
                  <span className={isBn ? 'font-bn' : 'font-en'}>
                    {isBn ? 'ফসলের ছবি' : 'Crop Photograph'}
                  </span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, setCropPhotoName, setCropPhotoPreview)}
                  className="text-xs w-full"
                />
                {cropPhotoPreview && (
                  <img
                    src={cropPhotoPreview}
                    alt="Crop demo preview"
                    className="mt-3 w-full h-32 object-cover rounded-[8px] border border-[#E6E9E3]"
                  />
                )}
                {cropPhotoName && (
                  <p className="text-xs text-[#245C42] mt-1.5 truncate">{cropPhotoName}</p>
                )}
              </label>

              <label className="block p-4 rounded-[10px] border border-[#E6E9E3] bg-[#F8F8F3] cursor-pointer hover:bg-[#EAF2EB]/50">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#252B26] mb-2">
                  <Upload className="w-4 h-4 text-[#245C42]" aria-hidden="true" />
                  <span className={isBn ? 'font-bn' : 'font-en'}>
                    {isBn ? 'চাষের জমির ছবি' : 'Farming Land Photograph'}
                  </span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, setLandPhotoName, setLandPhotoPreview)}
                  className="text-xs w-full"
                />
                {landPhotoPreview && (
                  <img
                    src={landPhotoPreview}
                    alt="Land demo preview"
                    className="mt-3 w-full h-32 object-cover rounded-[8px] border border-[#E6E9E3]"
                  />
                )}
                {landPhotoName && (
                  <p className="text-xs text-[#245C42] mt-1.5 truncate">{landPhotoName}</p>
                )}
              </label>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <h2 className={`text-lg font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? '৫. তথ্য যাচাই ও জমা দিন' : '5. Review & Submit'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] space-y-1">
                <p className="font-bold text-[#245C42] font-bn mb-1">ব্যক্তিগত তথ্য</p>
                <p className="font-bn">নাম: {fullName}</p>
                <p className="font-en">Mobile: {mobile}</p>
                <p className="font-en">NID: {nid}</p>
                <p className="font-bn">ঠিকানা: {village}, {upazila}, {district}</p>
              </div>

              <div className="p-4 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] space-y-1">
                <p className="font-bold text-[#245C42] font-bn mb-1">কৃষি ও ঋণের তথ্য</p>
                <p className="font-bn">ফসল: {cropType} ({cultivationArea})</p>
                <p className="font-bn">জমির ব্যবস্থা: {landArrangement}</p>
                <p className="font-bn">সম্ভাব্য কাটার তারিখ: {expectedHarvestDate}</p>
                <p className="font-bn">
                  ঋণের পরিমাণ: {formatBDT(Number(requestedAmount) || 0, 'bn')} · খরচ: {formatBDT(Number(estimatedExpenses) || 0, 'bn')}
                </p>
                <p className="font-bn">উদ্দেশ্য: {purpose}</p>
              </div>
            </div>

            <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] text-xs font-bn text-[#252B26]">
              নির্বাচিত ছবি (ডেমো): কৃষক ({farmerPhotoName || 'নেই'}), ফসল ({cropPhotoName || 'নেই'}), জমি ({landPhotoName || 'নেই'})
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-5 border-t border-[#E6E9E3]">
          <Button
            variant="outline"
            size="md"
            lang={lang}
            disabled={step === 1}
            onClick={handleBack}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{isBn ? 'পেছনে যান' : 'Back'}</span>
          </Button>

          {step < TOTAL_STEPS ? (
            <Button variant="primary" size="md" lang={lang} onClick={handleNext}>
              <span>{isBn ? 'পরবর্তী ধাপ' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button variant="primary" size="lg" lang={lang} onClick={handleFinalSubmit}>
              <span>{isBn ? 'আবেদন জমা দিন' : 'Submit Demo Application'}</span>
            </Button>
          )}
        </div>
      </Card>

      {submittedLoans.length > 0 && (
        <Card padding="md">
          <h2 className={`text-base font-bold text-[#252B26] mb-3 ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? 'সংরক্ষিত ডেমো আবেদনসমূহ' : 'Saved Demo Applications'}
          </h2>
          <div className="space-y-2.5">
            {submittedLoans.map((item) => (
              <div
                key={item.applicationId}
                className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] flex flex-wrap items-center justify-between gap-2 text-sm"
              >
                <div>
                  <span className="font-en font-semibold text-[#252B26]">{item.applicationId}</span>
                  <span className="font-bn text-[#737B73] ml-2">
                    — {item.cropType} ({formatBDT(item.requestedAmountBDT, 'bn')})
                  </span>
                </div>
                <Badge tone="soft-green" lang="bn">
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};