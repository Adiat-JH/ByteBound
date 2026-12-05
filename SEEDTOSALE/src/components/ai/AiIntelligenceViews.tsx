import React, { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import { formatBDT } from '../../utils/format';
import {
  BANGLA_ASSISTANT_FAQS,
  STATIC_LOAN_PREVIEW_MOCK,
  STATIC_PRICE_PREVIEW_MOCK,
  STATIC_YIELD_PREVIEW_MOCK,
  summarizeStaticOrders,
  type AreaUnit,
  type BanglaAssistantFaq,
  type StaticRiskNoteItem,
} from '../../data/aiIntelligenceEngine';
import type { SharedDemoState } from '../../data/sharedDemoStore';

interface FarmerAiSectionProps {
  demoState: SharedDemoState;
  lang: 'bn' | 'en';
}

export const FarmerAiInsightsSection: React.FC<FarmerAiSectionProps> = ({ demoState, lang }) => {
  const isBn = lang === 'bn';
  const mainCrop = demoState.crops[0];
  const primaryLoan = demoState.loans[0];

  const [cropType, setCropType] = useState<string>(mainCrop?.cropNameEn || 'Rice');
  const [areaValue, setAreaValue] = useState<string>(String(mainCrop?.areaBigha ?? 2));
  const [areaUnit, setAreaUnit] = useState<AreaUnit>('bigha');
  const [district, setDistrict] = useState<string>(mainCrop?.districtEn || 'Bogura');
  const [growthStage, setGrowthStage] = useState<'Early Growth' | 'Growing' | 'Pre-Harvest'>('Growing');
  const [conditionsNote, setConditionsNote] = useState<string>('Normal irrigation and sunny days (Demo)');
  const [historicalYieldNote, setHistoricalYieldNote] = useState<string>('Prior seasonal harvest around 1,000 kg (Demo)');

  const [selectedFaqIds, setSelectedFaqIds] = useState<string[]>([
    BANGLA_ASSISTANT_FAQS[0].id,
    BANGLA_ASSISTANT_FAQS[3].id,
  ]);

  const yieldPreview = STATIC_YIELD_PREVIEW_MOCK;

  const handleAskFaq = (id: string) => {
    setSelectedFaqIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      <Card padding="lg" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#245C42]" aria-hidden="true" />
            <h1 className="text-xl sm:text-2xl font-bold">
              {isBn
                ? 'কৃষি তথ্য প্রিভিউ ও বাংলা সহায়তা (ডেমো)'
                : 'Crop Information Preview & Bangla Help (Demo)'}
            </h1>
          </div>
          <Badge tone="warning" lang={lang}>
            {isBn ? 'স্ট্যাটিক ডেমো প্রোটোটাইপ' : 'Static Demo Only'}
          </Badge>
        </div>
        <p className="text-xs sm:text-sm text-[#737B73]">
          {isBn
            ? 'এই অংশে পূর্বনির্ধারিত স্ট্যাটিক ডেমো তথ্য ও প্রশ্নোত্তর প্রদর্শিত হচ্ছে; কোনো লাইভ এআই বা পূর্বাভাস মডেল নেই।'
            : 'Static frontend demo content and predefined Bangla FAQs only — no live AI model or prediction logic.'}
        </p>
      </Card>

      <Card padding="lg" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">
            {isBn ? 'ফসলের নমুনা তথ্য ও ইউনিট প্রিভিউ (ডেমো)' : 'Sample Crop Info & Unit Preview (Demo)'}
          </h2>
          <Badge tone="soft-green" lang="en">{yieldPreview.badgeLabel}</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
          <div>
            <label className="block text-xs mb-1">{isBn ? 'ফসলের ধরন' : 'Crop Type'}</label>
            <input
              value={cropType}
              onChange={(e) => setCropType(e.target.value)}
              className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white"
            />
          </div>
          <div>
            <label className="block text-xs mb-1">{isBn ? 'জমির পরিমাণ' : 'Cultivation Area'}</label>
            <div className="flex gap-2">
              <input
                type="number"
                step="0.25"
                value={areaValue}
                onChange={(e) => setAreaValue(e.target.value)}
                className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white"
              />
              <select
                value={areaUnit}
                onChange={(e) => setAreaUnit(e.target.value as AreaUnit)}
                className="min-h-[40px] px-2 rounded-[8px] border border-[#E6E9E3] bg-white text-xs"
              >
                <option value="bigha">Bigha</option>
                <option value="acre">Acre</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs mb-1">{isBn ? 'জেলা' : 'District'}</label>
            <input
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white"
            />
          </div>
          <div>
            <label className="block text-xs mb-1">{isBn ? 'বৃদ্ধির ধাপ' : 'Growth Stage'}</label>
            <select
              value={growthStage}
              onChange={(e) =>
                setGrowthStage(e.target.value as 'Early Growth' | 'Growing' | 'Pre-Harvest')
              }
              className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white"
            >
              <option value="Early Growth">Early Growth</option>
              <option value="Growing">Growing</option>
              <option value="Pre-Harvest">Pre-Harvest</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs mb-1">{isBn ? 'চাষের অবস্থা (ডেমো)' : 'Farming Conditions (Demo)'}</label>
            <input
              value={conditionsNote}
              onChange={(e) => setConditionsNote(e.target.value)}
              className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs mb-1">{isBn ? 'পূর্বের ফলন নোট (ঐচ্ছিক)' : 'Historical Yield Note (Optional)'}</label>
            <input
              value={historicalYieldNote}
              onChange={(e) => setHistoricalYieldNote(e.target.value)}
              className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white"
            />
          </div>
        </div>

        <div className="p-4 rounded-[12px] bg-[#EAF2EB]/70 border border-[#CFE0D2] grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div>
            <span className="text-xs text-[#737B73] block">Sample Harvest Fixture (Demo)</span>
            <strong className="text-base text-[#245C42]">
              {yieldPreview.sampleHarvestKg.toLocaleString()} kg ({yieldPreview.sampleMetricTons} MT)
            </strong>
          </div>
          <div>
            <span className="text-xs text-[#737B73] block">Sample Range Fixture</span>
            <strong className="text-base">
              {yieldPreview.sampleMinKg.toLocaleString()} – {yieldPreview.sampleMaxKg.toLocaleString()} kg
            </strong>
          </div>
          <div>
            <span className="text-xs text-[#737B73] block">Sample Unit Reference</span>
            <span className="text-xs font-semibold">
              {yieldPreview.normalizedBigha} Bigha ≈ {yieldPreview.equivalentAcres} Acre
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#737B73]">
          <div>
            <p className="font-bold text-[#252B26] mb-1">Static Demo Notes</p>
            <ul className="list-disc pl-4 space-y-1">
              {yieldPreview.contextNotes.map((f: string) => (
                <li key={f}>{f}</li>
              ))}
              {yieldPreview.limitations.map((u: string) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-[#252B26] mb-1">Loan Record Summary (Demo)</p>
            <p>
              {primaryLoan
                ? `Demo loan ${primaryLoan.loanId}: status ${primaryLoan.applicationStatus}, disbursed ${formatBDT(primaryLoan.disbursedPrincipalBDT, 'en')}. Final credit & loan terms always rest with the bank.`
                : 'No active demo loan record found.'}
            </p>
          </div>
        </div>
      </Card>

      <Card padding="lg" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold">
              {isBn ? 'বাংলা সহায়তা (পূর্বনির্ধারিত ডেমো প্রশ্নোত্তর)' : 'Bangla Help (Predefined Demo)'}
            </h2>
            <p className="text-xs text-[#737B73]">
              {isBn
                ? 'সাধারণ প্রশ্ন বেছে নিন — এটি পূর্বনির্ধারিত স্ট্যাটিক ডেমো উত্তর প্রদর্শন করে।'
                : 'Select common Bangla questions below (predefined static demo answers only).'}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            lang={lang}
            onClick={() => setSelectedFaqIds([])}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isBn ? 'রিসেট করুন' : 'Reset'}</span>
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {BANGLA_ASSISTANT_FAQS.map((faq: BanglaAssistantFaq) => (
            <button
              key={faq.id}
              type="button"
              onClick={() => handleAskFaq(faq.id)}
              className="px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-[#F8F8F3] hover:bg-[#EAF2EB] text-xs font-medium text-[#252B26] cursor-pointer font-bn"
            >
              {faq.questionBn}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {selectedFaqIds.length === 0 ? (
            <p className="text-xs text-[#737B73]">
              {isBn ? 'উপরের যেকোনো প্রশ্নে ক্লিক করে উত্তর দেখুন।' : 'Click a question above to view a static demo answer.'}
            </p>
          ) : (
            selectedFaqIds.map((id: string) => {
              const item = BANGLA_ASSISTANT_FAQS.find((f: BanglaAssistantFaq) => f.id === id);
              if (!item) return null;
              return (
                <div key={id} className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] text-sm space-y-1 font-bn">
                  <p className="font-bold text-[#245C42]">প্রশ্ন: {item.questionBn}</p>
                  <p className="text-[#252B26]">{item.answerBn}</p>
                </div>
              );
            })
          )}
        </div>
      </Card>
    </div>
  );
};

interface BankAiSectionProps {
  demoState: SharedDemoState;
}

export const BankAiAssessmentSection: React.FC<BankAiSectionProps> = ({ demoState }) => {
  const loan = demoState.loans[0];
  const [cropType, setCropType] = useState<string>(loan?.cropType || 'Rice');
  const [cultivationAreaBigha, setCultivationAreaBigha] = useState<string>('2');
  const [estimatedExpensesBDT, setEstimatedExpensesBDT] = useState<string>(
    String(loan?.estimatedExpensesBDT ?? 24000)
  );
  const [requestedLoanBDT, setRequestedLoanBDT] = useState<string>(
    String(loan?.requestedAmountBDT ?? 20000)
  );
  const [expectedHarvestKg, setExpectedHarvestKg] = useState<string>('1000');
  const [expectedHarvestDate, setExpectedHarvestDate] = useState<string>(
    loan?.expectedHarvest || '2026-12-30'
  );
  const [existingLoanInfo, setExistingLoanInfo] = useState<string>(
    loan?.existingLoanInfo || 'No overdue loan (Demo)'
  );
  const [farmingHistoryNote, setFarmingHistoryNote] = useState<string>(
    'Seasonal smallholder rice cultivation in Shyampur, Bogura (Demo)'
  );
  const [repaymentHistoryNote, setRepaymentHistoryNote] = useState<string>('');

  const preview = STATIC_LOAN_PREVIEW_MOCK;

  return (
    <div className="space-y-6">
      <Card padding="lg" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-xl sm:text-2xl font-bold">
            Loan Review & Checklist Notes Preview (Demo)
          </h1>
          <Badge tone="warning">{preview.badgeLabel}</Badge>
        </div>

        <p className="text-xs sm:text-sm font-medium text-[#245C42] bg-[#EAF2EB] p-3 rounded-[10px]">
          {preview.authorityNotice}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
          <div>
            <label className="block text-xs mb-1">Crop Type</label>
            <input value={cropType} onChange={(e) => setCropType(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
          </div>
          <div>
            <label className="block text-xs mb-1">Cultivation Area (Bigha)</label>
            <input type="number" step="0.5" value={cultivationAreaBigha} onChange={(e) => setCultivationAreaBigha(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
          </div>
          <div>
            <label className="block text-xs mb-1">Requested Loan (৳)</label>
            <input type="number" value={requestedLoanBDT} onChange={(e) => setRequestedLoanBDT(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
          </div>
          <div>
            <label className="block text-xs mb-1">Estimated Expenses (৳)</label>
            <input type="number" value={estimatedExpensesBDT} onChange={(e) => setEstimatedExpensesBDT(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
          </div>
          <div>
            <label className="block text-xs mb-1">Expected Harvest Qty (kg)</label>
            <input type="number" value={expectedHarvestKg} onChange={(e) => setExpectedHarvestKg(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
          </div>
          <div>
            <label className="block text-xs mb-1">Expected Harvest Date</label>
            <input type="date" value={expectedHarvestDate} onChange={(e) => setExpectedHarvestDate(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
          </div>
          <div>
            <label className="block text-xs mb-1">Existing Loan Obligations</label>
            <input value={existingLoanInfo} onChange={(e) => setExistingLoanInfo(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
          </div>
          <div>
            <label className="block text-xs mb-1">Farming History Note</label>
            <input value={farmingHistoryNote} onChange={(e) => setFarmingHistoryNote(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
          </div>
          <div>
            <label className="block text-xs mb-1">Previous Repayment Note (Optional)</label>
            <input value={repaymentHistoryNote} onChange={(e) => setRepaymentHistoryNote(e.target.value)} placeholder="Static demo input field" className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm pt-2">
          <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
            <span className="text-xs text-[#737B73] block">A. Sample Requested Loan</span>
            <strong>{formatBDT(preview.requestedLoanBDT, 'en')}</strong>
          </div>
          <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
            <span className="text-xs text-[#737B73] block">B. Sample Need Reference</span>
            <strong className="text-[#245C42]">{formatBDT(preview.illustrativeNeedBDT, 'en')}</strong>
          </div>
          <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
            <span className="text-xs text-[#737B73] block">C. Sample Expense Split (Demo)</span>
            <span className="text-xs block">
              Inputs ৳{preview.expenseBreakdown.seedsAndInputsBDT.toLocaleString()} · Labor/Irr ৳{preview.expenseBreakdown.laborAndIrrigationBDT.toLocaleString()} · Harvest ৳{preview.expenseBreakdown.harvestAndHandlingBDT.toLocaleString()}
            </span>
          </div>
          <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
            <span className="text-xs text-[#737B73] block">E. Reference Notes Count</span>
            <strong>{preview.missingInfoNotes.length}</strong>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] space-y-1.5">
            <p className="font-bold text-sm text-[#252B26]">D. Settlement Notes & E. Reference Notes</p>
            <ul className="list-disc pl-4 space-y-1 text-[#252B26]">
              {preview.repaymentNotes.map((r: string) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            {preview.missingInfoNotes.length > 0 && (
              <ul className="list-disc pl-4 space-y-1 text-[#C6534D] pt-1">
                {preview.missingInfoNotes.map((m: string) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] space-y-1.5">
            <p className="font-bold text-sm text-[#252B26]">G. Officer Review Checklist Prompts (Demo)</p>
            <ul className="list-disc pl-4 space-y-1 text-[#252B26]">
              {preview.officerChecklistQuestions.map((q: string) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-2.5">
          <h2 className="text-base font-bold">F. Manual Review Notes (Static Demo)</h2>
          {preview.riskNotes.map((rk: StaticRiskNoteItem) => (
            <div key={rk.id} className="p-3.5 rounded-[10px] bg-white border border-[#E6E9E3] text-xs space-y-1">
              <p className="font-bold text-sm text-[#252B26]">{rk.title}</p>
              <p className="text-[#737B73]"><strong>Why it matters:</strong> {rk.whyItMatters}</p>
              <p className="text-[#252B26]"><strong>Supporting info:</strong> {rk.supportingInfo}</p>
              <p className="text-[#245C42]"><strong>Manual check note:</strong> {rk.recommendedAction}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

interface BuyerAiSectionProps {
  demoState: SharedDemoState;
  lang: 'bn' | 'en';
}

export const BuyerCropPriceInsightsCard: React.FC<BuyerAiSectionProps> = ({ demoState, lang }) => {
  const isBn = lang === 'bn';
  const crop = demoState.crops[0];

  const [cropType, setCropType] = useState<string>(crop?.cropNameEn || 'Rice');
  const [district, setDistrict] = useState<string>(crop?.districtEn || 'Bogura');
  const [qualityTier, setQualityTier] = useState<
    'Standard Demo Grade' | 'Well-Sorted Demo Lot'
  >('Standard Demo Grade');
  const [quantityKg, setQuantityKg] = useState<string>(String(crop?.availableQuantityKg ?? 1000));
  const [askingPrice, setAskingPrice] = useState<string>(String(crop?.pricePerKgBDT ?? 42));

  const pricePreview = STATIC_PRICE_PREVIEW_MOCK;

  return (
    <Card padding="lg" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold">
          {isBn ? 'ফসলের নমুনা দর ও বাজার তথ্য (ডেমো)' : 'Sample Crop Price & Market Context (Demo)'}
        </h2>
        <Badge tone="warning" lang={lang}>
          {isBn ? 'স্ট্যাটিক ডেমো — লাইভ বাজার নয়' : 'Static Demo Only'}
        </Badge>
      </div>

      <p className="text-xs text-[#737B73]">
        {isBn
          ? 'এটি কোনো লাইভ বা সরকারি বাজার দর নয়; শুধুমাত্র স্ট্যাটিক ডেমো প্রদর্শনের জন্য নমুনা তথ্য।'
          : `${pricePreview.badgeLabel} · Recent demo orders: ${summarizeStaticOrders(demoState.orders)}`}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-sm">
        <div>
          <label className="block text-xs mb-1">Crop</label>
          <input value={cropType} onChange={(e) => setCropType(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
        </div>
        <div>
          <label className="block text-xs mb-1">District</label>
          <input value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
        </div>
        <div>
          <label className="block text-xs mb-1">Lot Tier</label>
          <select value={qualityTier} onChange={(e) => setQualityTier(e.target.value as typeof qualityTier)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white">
            <option value="Standard Demo Grade">Standard Demo Grade</option>
            <option value="Well-Sorted Demo Lot">Well-Sorted Demo Lot</option>
          </select>
        </div>
        <div>
          <label className="block text-xs mb-1">Qty (kg)</label>
          <input type="number" value={quantityKg} onChange={(e) => setQuantityKg(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
        </div>
        <div>
          <label className="block text-xs mb-1">Asking Price (৳/kg)</label>
          <input type="number" value={askingPrice} onChange={(e) => setAskingPrice(e.target.value)} className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
          <span className="text-xs text-[#737B73] block">Sample Range / kg (Demo)</span>
          <strong className="text-[#245C42]">
            {formatBDT(pricePreview.sampleMinPricePerKgBDT, 'en')} – {formatBDT(pricePreview.sampleMaxPricePerKgBDT, 'en')}
          </strong>
        </div>
        <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
          <span className="text-xs text-[#737B73] block">Sample Ask vs Agreed (Demo)</span>
          <span>
            Ask: <strong>{formatBDT(pricePreview.farmerAskingPriceBDT, 'en')}/kg</strong> · Agreed:{' '}
            <strong>{pricePreview.agreedBuyerPriceBDT ? `${formatBDT(pricePreview.agreedBuyerPriceBDT, 'en')}/kg` : 'Pending'}</strong>
          </span>
        </div>
        <div className="p-3 rounded-[10px] bg-[#EAF2EB] border border-[#CFE0D2]">
          <span className="text-xs text-[#245C42] block">Sample Total Fixture (Demo)</span>
          <strong className="text-[#245C42]">{formatBDT(pricePreview.sampleTotalValueBDT, 'en')}</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#737B73]">
        <div>
          <p className="font-bold text-[#252B26] mb-1">What This Demo Shows</p>
          <p>Static layout for crop details, sample price notes, and manual review placeholders.</p>
        </div>
        <div>
          <p className="font-bold text-[#252B26] mb-1">Prototype Boundary</p>
          <p>No live market feed, automated pricing/assessment logic, loan approval, or payment execution.</p>
        </div>
      </div>
    </Card>
  );
};