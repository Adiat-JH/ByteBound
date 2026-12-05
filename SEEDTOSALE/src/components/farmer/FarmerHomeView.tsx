import React from 'react';
import {
  FilePlus2,
  Sprout,
  PackageCheck,
  Wallet,
  Bell,
  CheckCircle2,
} from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import { formatBDT } from '../../utils/format';
import type {
  CropRecord,
  FarmerProfileData,
  FarmerSection,
  LoanSummaryData,
  NotificationItem,
} from '../../data/farmerMockData';

interface FarmerHomeViewProps {
  lang: 'bn' | 'en';
  profile: FarmerProfileData;
  loanSummary: LoanSummaryData;
  crops: CropRecord[];
  notifications: NotificationItem[];
  onNavigate: (section: FarmerSection) => void;
  onToggleNotificationRead: (id: string) => void;
}

export const FarmerHomeView: React.FC<FarmerHomeViewProps> = ({
  lang,
  profile,
  loanSummary,
  crops,
  notifications,
  onNavigate,
  onToggleNotificationRead,
}) => {
  const isBn = lang === 'bn';
  const mainCrop = crops[0];

  return (
    <div className="space-y-6">
      <Card padding="lg">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
          <Badge tone="warning" lang={lang}>
            {isBn ? 'ডেমো কৃষক প্রোফাইল (নমুনা তথ্য)' : 'Demo Farmer Profile (Illustrative)'}
          </Badge>
          <span className={`text-xs text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn
              ? `${profile.villageBn}, ${profile.districtBn} · ফসল: ${profile.primaryCropBn} · জমি: ${profile.cultivationAreaBigha} বিঘা`
              : `${profile.villageEn}, ${profile.districtEn} · Crop: ${profile.primaryCropEn} · ${profile.cultivationAreaBigha} Bigha`}
          </span>
        </div>

        <h1 className={`text-2xl sm:text-3xl font-bold text-[#252B26] mt-2 ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn ? 'আসসালামু আলাইকুম, আব্দুল করিম' : 'Assalamu Alaikum, Abdul Karim'}
        </h1>
        <p className={`text-sm sm:text-base text-[#737B73] mt-1 ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn
            ? 'আপনার কৃষিকাজ ও ঋণের সব তথ্য এক জায়গায় দেখুন।'
            : 'View your farming updates, crop progress, and loan details in one place.'}
        </p>
      </Card>

      <section aria-label={isBn ? 'দ্রুত কাজ' : 'Quick actions'}>
        <h2 className={`text-base sm:text-lg font-bold text-[#252B26] mb-3 ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn ? 'দ্রুত কাজ' : 'Quick Actions'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Button
            variant="primary"
            size="lg"
            lang={lang}
            fullWidth
            className="justify-start px-5"
            onClick={() => onNavigate('loan-apply')}
          >
            <FilePlus2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{isBn ? 'ঋণের আবেদন করুন' : 'Apply for Loan'}</span>
          </Button>

          <Button
            variant="secondary"
            size="lg"
            lang={lang}
            fullWidth
            className="justify-start px-5"
            onClick={() => onNavigate('my-crops')}
          >
            <Sprout className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{isBn ? 'ফসলের তথ্য দিন' : 'Update Crop Info'}</span>
          </Button>

          <Button
            variant="outline"
            size="lg"
            lang={lang}
            fullWidth
            className="justify-start px-5"
            onClick={() => onNavigate('buyer-orders')}
          >
            <PackageCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{isBn ? 'অর্ডার দেখুন' : 'View Buyer Orders'}</span>
          </Button>

          <Button
            variant="outline"
            size="lg"
            lang={lang}
            fullWidth
            className="justify-start px-5"
            onClick={() => onNavigate('loan-tracking')}
          >
            <Wallet className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{isBn ? 'ঋণের হিসাব দেখুন' : 'View Loan Summary'}</span>
          </Button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card padding="md">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className={`text-base sm:text-lg font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'ঋণের সংক্ষিপ্ত হিসাব' : 'Loan Summary'}
            </h2>
            <Badge tone="success" lang={lang}>
              {isBn ? loanSummary.status : 'Active (Demo)'}
            </Badge>
          </div>

          <dl className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between py-1.5 border-b border-[#E6E9E3]">
              <dt className={`text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? 'অনুমোদিত ঋণ (ডেমো)' : 'Approved loan (Demo)'}
              </dt>
              <dd className="font-semibold text-[#252B26] font-bn">
                {formatBDT(loanSummary.approvedAmountBDT, 'bn')}
              </dd>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-[#E6E9E3]">
              <dt className={`text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? 'বিতরণকৃত কিস্তি (ডেমো)' : 'Disbursed (Demo)'}
              </dt>
              <dd className="font-semibold text-[#245C42] font-bn">
                {formatBDT(loanSummary.disbursedAmountBDT, 'bn')}
              </dd>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-[#E6E9E3]">
              <dt className={`text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? 'বাকি কিস্তি (ডেমো)' : 'Remaining installment (Demo)'}
              </dt>
              <dd className="font-semibold text-[#252B26] font-bn">
                {formatBDT(loanSummary.remainingInstallmentBDT, 'bn')}
              </dd>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <dt className={`text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? 'ঋণের অবস্থা' : 'Loan status'}
              </dt>
              <dd className="font-semibold text-[#43845C] font-bn">
                {isBn ? 'চলমান' : 'Ongoing (Demo)'}
              </dd>
            </div>
          </dl>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className={`text-base sm:text-lg font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'আমার ফসলের সংক্ষিপ্ত তথ্য' : 'My Crop Summary'}
            </h2>
            <Badge tone="soft-green" lang={lang}>
              {isBn ? mainCrop?.growthStatusBn ?? 'বেড়ে উঠছে' : mainCrop?.growthStatusEn ?? 'Growing'}
            </Badge>
          </div>

          <dl className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between py-1.5 border-b border-[#E6E9E3]">
              <dt className={`text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? 'ফসল' : 'Crop'}
              </dt>
              <dd className={`font-semibold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? mainCrop?.cropNameBn ?? 'ধান' : mainCrop?.cropNameEn ?? 'Paddy (Rice)'}
              </dd>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-[#E6E9E3]">
              <dt className={`text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? 'জমির পরিমাণ' : 'Land'}
              </dt>
              <dd className={`font-semibold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? `${mainCrop?.areaBigha ?? 2} বিঘা` : `${mainCrop?.areaBigha ?? 2} Bigha`}
              </dd>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-[#E6E9E3]">
              <dt className={`text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? 'সম্ভাব্য ফসল কাটা' : 'Expected harvest'}
              </dt>
              <dd className={`font-semibold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? mainCrop?.expectedHarvestLabelBn ?? '২৫ দিন পর' : mainCrop?.expectedHarvestLabelEn ?? 'In 25 days'}
              </dd>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <dt className={`text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? 'ফসলের অবস্থা' : 'Crop status'}
              </dt>
              <dd className={`font-semibold text-[#245C42] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? mainCrop?.growthStatusBn ?? 'বেড়ে উঠছে' : mainCrop?.growthStatusEn ?? 'Growing'}
              </dd>
            </div>
          </dl>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card padding="md">
          <h2 className={`text-base sm:text-lg font-bold text-[#252B26] mb-3 ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? 'সাম্প্রতিক কার্যক্রম (ডেমো)' : 'Recent Activity (Demo)'}
          </h2>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5 p-2.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
              <CheckCircle2 className="w-4 h-4 text-[#43845C] mt-0.5 shrink-0" aria-hidden="true" />
              <span className={isBn ? 'font-bn' : 'font-en'}>
                {isBn
                  ? 'ঋণের আবেদন অনুমোদিত হয়েছে। প্রথম কিস্তি বিতরণ হয়েছে।'
                  : 'Loan application approved. First tranche disbursed (Demo).'}
              </span>
            </li>
            <li className="flex items-start gap-2.5 p-2.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
              <CheckCircle2 className="w-4 h-4 text-[#D99A36] mt-0.5 shrink-0" aria-hidden="true" />
              <span className={isBn ? 'font-bn' : 'font-en'}>
                {isBn
                  ? 'ফসলের ছবি যাচাইয়ের অপেক্ষায় (ডেমো)'
                  : 'Crop photo awaiting verification (Demo)'}
              </span>
            </li>
          </ul>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className={`text-base sm:text-lg font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'জরুরি বিজ্ঞপ্তি' : 'Important Notifications'}
            </h2>
            <Bell className="w-4 h-4 text-[#737B73]" aria-hidden="true" />
          </div>
          <div className="space-y-2.5">
            {notifications.map((note) => (
              <div
                key={note.id}
                className={[
                  'p-3 rounded-[10px] border transition-colors',
                  note.read
                    ? 'bg-white border-[#E6E9E3] opacity-80'
                    : 'bg-[#EAF2EB]/60 border-[#CFE0D2]',
                ].join(' ')}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-sm font-semibold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
                    {isBn ? note.titleBn : note.titleEn}
                  </p>
                  <button
                    type="button"
                    onClick={() => onToggleNotificationRead(note.id)}
                    className={`text-xs text-[#245C42] underline shrink-0 cursor-pointer ${isBn ? 'font-bn' : 'font-en'}`}
                  >
                    {note.read
                      ? isBn ? 'অপঠিত করুন' : 'Mark unread'
                      : isBn ? 'পঠিত' : 'Mark read'}
                  </button>
                </div>
                <p className={`text-xs text-[#737B73] mt-1 ${isBn ? 'font-bn' : 'font-en'}`}>
                  {isBn ? note.detailBn : note.detailEn}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};