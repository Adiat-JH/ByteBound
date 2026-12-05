import React from 'react';
import { Card, Badge } from '../ui';
import { formatBDT } from '../../utils/format';
import type { LoanApplicationRecord, LoanSummaryData } from '../../data/farmerMockData';

interface LoanTrackingViewProps {
  lang: 'bn' | 'en';
  summary: LoanSummaryData;
  submittedLoans: LoanApplicationRecord[];
}

const TIMELINE_STEPS_BN = [
  'আবেদন জমা হয়েছে',
  'যাচাই চলছে',
  'অনুমোদিত',
  'কিস্তি বিতরণ হয়েছে',
  'পরিশোধ সম্পন্ন',
];

const TIMELINE_STEPS_EN = [
  'Application Submitted',
  'Under Review',
  'Approved',
  'Tranche Disbursed',
  'Repaid',
];

export const LoanTrackingView: React.FC<LoanTrackingViewProps> = ({
  lang,
  summary,
  submittedLoans,
}) => {
  const isBn = lang === 'bn';
  const latestAppId = submittedLoans[0]?.applicationId ?? summary.applicationId;
  const activeStatus = submittedLoans[0]?.status ?? summary.status;
  const activeIdx = Math.max(0, TIMELINE_STEPS_BN.indexOf(activeStatus));

  return (
    <div className="space-y-6">
      <Card padding="lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h1 className={`text-xl sm:text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? 'ঋণের অবস্থা ও কিস্তির হিসাব' : 'Loan Status & Installment Tracking'}
          </h1>
          <Badge tone="warning" lang={lang}>
            {isBn ? 'সব হিসাব ডেমো/নমুনা' : 'Illustrative Demo Data'}
          </Badge>
        </div>
        <p className={`text-xs sm:text-sm text-[#737B73] mb-5 ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn
            ? 'প্রদর্শিত সব আর্থিক তথ্য ও কিস্তি শুধুমাত্র ডেমো প্রদর্শনের জন্য।'
            : 'All displayed figures and installments are illustrative demo data only.'}
        </p>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-sm mb-6">
          <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
            <dt className={`text-xs text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'আবেদন নম্বর (ডেমো)' : 'Application ID (Demo)'}
            </dt>
            <dd className="font-en font-bold text-[#252B26] mt-0.5">{latestAppId}</dd>
          </div>

          <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
            <dt className={`text-xs text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'আবেদনের অবস্থা' : 'Application Status'}
            </dt>
            <dd className="font-bn font-bold text-[#245C42] mt-0.5">{activeStatus}</dd>
          </div>

          <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
            <dt className={`text-xs text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'অনুমোদিত পরিমাণ (ডেমো)' : 'Approved Amount (Demo)'}
            </dt>
            <dd className="font-bn font-bold text-[#252B26] mt-0.5">
              {formatBDT(summary.approvedAmountBDT, 'bn')}
            </dd>
          </div>

          <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
            <dt className={`text-xs text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'বিতরণকৃত পরিমাণ (ডেমো)' : 'Disbursed Amount (Demo)'}
            </dt>
            <dd className="font-bn font-bold text-[#245C42] mt-0.5">
              {formatBDT(summary.disbursedAmountBDT, 'bn')}
            </dd>
          </div>

          <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
            <dt className={`text-xs text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'বাকি পরিমাণ (ডেমো)' : 'Remaining Amount (Demo)'}
            </dt>
            <dd className="font-bn font-bold text-[#252B26] mt-0.5">
              {formatBDT(summary.remainingInstallmentBDT, 'bn')}
            </dd>
          </div>

          <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
            <dt className={`text-xs text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'অর্থায়ন খরচ (নমুনা)' : 'Financing Cost (Illustrative)'}
            </dt>
            <dd className="font-bn font-bold text-[#252B26] mt-0.5">
              {formatBDT(summary.financingCostBDT, 'bn')}
            </dd>
          </div>
        </dl>

        <div className="p-3.5 rounded-[10px] bg-[#EAF2EB] border border-[#CFE0D2] text-sm mb-6">
          <span className={`font-semibold text-[#245C42] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? 'পরবর্তী কিস্তির অবস্থা: ' : 'Next installment status: '}
          </span>
          <span className={`text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? summary.nextInstallmentStatusBn : summary.nextInstallmentStatusEn}
          </span>
        </div>

        <h2 className={`text-base font-bold text-[#252B26] mb-3 ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn ? 'ধাপসমূহ (টাইমলাইন)' : 'Progress Timeline'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
          {(isBn ? TIMELINE_STEPS_BN : TIMELINE_STEPS_EN).map((label, idx) => {
            const doneOrCurrent = idx <= activeIdx;
            return (
              <div
                key={label}
                className={[
                  'p-3 rounded-[10px] border text-xs sm:text-sm',
                  isBn ? 'font-bn' : 'font-en',
                  doneOrCurrent
                    ? 'bg-[#EAF2EB] border-[#43845C] text-[#245C42] font-semibold'
                    : 'bg-[#F8F8F3] border-[#E6E9E3] text-[#737B73]',
                ].join(' ')}
              >
                <span className="font-en text-xs block mb-0.5">0{idx + 1}</span>
                <span>{label}</span>
              </div>
            );
          })}
        </div>
      </Card>

      <Card padding="lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className={`text-lg sm:text-xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? 'ঋণ ও ফসল বিক্রির হিসাব সমন্বয় (ডেমো উদাহরণ)' : 'Loan & Harvest Settlement (Demo Example)'}
          </h2>
          <Badge tone="soft-green" lang={lang}>
            {isBn ? 'নমুনা হিসাব' : 'Demo Calculation'}
          </Badge>
        </div>

        <p className={`text-sm text-[#252B26] mb-4 p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn
            ? 'ফসল বিক্রির টাকা থেকে বকেয়া ঋণ ও নির্ধারিত খরচ সমন্বয়ের পর বাকি টাকা আপনি পাবেন।'
            : 'After adjusting outstanding loan and agreed charges from crop sale proceeds, the remaining balance goes to the farmer (Demo).'}
        </p>

        <div className="space-y-2.5 text-sm">
          <div className="flex items-center justify-between py-2 border-b border-[#E6E9E3]">
            <span className={isBn ? 'font-bn text-[#737B73]' : 'font-en text-[#737B73]'}>
              {isBn ? 'ফসল বিক্রির মূল্য (ডেমো)' : 'Crop sale value (Demo)'}
            </span>
            <span className="font-bn font-semibold text-[#252B26]">
              {formatBDT(summary.cropSaleValueBDT, 'bn')}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-[#E6E9E3]">
            <span className={isBn ? 'font-bn text-[#737B73]' : 'font-en text-[#737B73]'}>
              {isBn ? 'বকেয়া ঋণ (ডেমো)' : 'Outstanding loan (Demo)'}
            </span>
            <span className="font-bn font-semibold text-[#C6534D]">
              - {formatBDT(summary.outstandingLoanBDT, 'bn')}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-[#E6E9E3]">
            <span className={isBn ? 'font-bn text-[#737B73]' : 'font-en text-[#737B73]'}>
              {isBn ? 'অর্থায়ন খরচ (নমুনা)' : 'Financing cost (Illustrative)'}
            </span>
            <span className="font-bn font-semibold text-[#C6534D]">
              - {formatBDT(summary.financingCostBDT, 'bn')}
            </span>
          </div>

          <div className="flex items-center justify-between py-2.5 px-3.5 rounded-[10px] bg-[#EAF2EB]">
            <span className={isBn ? 'font-bn font-bold text-[#245C42]' : 'font-en font-bold text-[#245C42]'}>
              {isBn ? 'কৃষকের আনুমানিক নিট প্রাপ্য (ডেমো)' : "Farmer's estimated net payout (Demo)"}
            </span>
            <span className="font-bn text-lg font-bold text-[#245C42]">
              {formatBDT(summary.estimatedNetPayoutBDT, 'bn')}
            </span>
          </div>
        </div>

        <p className={`text-xs text-[#737B73] mt-4 ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn
            ? 'প্রকৃত সমন্বয় অনুমোদিত শর্ত ও নিশ্চিত লেনদেনের ওপর নির্ভরশীল (শুধুমাত্র ডেমো উপস্থাপনা)।'
            : 'Actual settlement is subject to bank-approved terms and confirmed transactions (Demo illustration only).'}
        </p>
      </Card>
    </div>
  );
};