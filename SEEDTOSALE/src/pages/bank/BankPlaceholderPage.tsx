import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BrandLogo, Footer } from '../../components/common';
import { PortalSwitcherBar } from '../../components/common/PortalSwitcherBar';
import { Badge, Card, Button } from '../../components/ui';
import { BankSidebar, BankMobileNav } from '../../components/bank';
import { formatBDT } from '../../utils/format';
import {
  calculateSettlementBreakdown,
  createInitialDemoState,
  loadSharedDemoState,
  saveSharedDemoState,
  type SharedDemoState,
} from '../../data/sharedDemoStore';
import type { BankSection as LegacyBankSection } from '../../data/bankMockData';
import { BankAiAssessmentSection } from '../../components/ai';
type BankSection = LegacyBankSection | 'ai-assessment';

export const BankPlaceholderPage: React.FC = () => {
  const [section, setSection] = useState<BankSection>('dashboard');
  const [demoState, setDemoState] = useState<SharedDemoState>(() => loadSharedDemoState());
  const [selectedLoanId, setSelectedLoanId] = useState<string>(demoState.loans[0]?.loanId ?? '');
  const [approvedInput, setApprovedInput] = useState<string>('20000');
  const [costInput, setCostInput] = useState<string>('1000');
  const [rejectReason, setRejectReason] = useState<string>('');
  const [infoMsg, setInfoMsg] = useState<string>('');
  const [actionFeedback, setActionFeedback] = useState<string>('');

  useEffect(() => {
    saveSharedDemoState(demoState);
  }, [demoState]);

  const handleResetDemo = () => {
    const fresh = createInitialDemoState();
    saveSharedDemoState(fresh);
    setDemoState(fresh);
    setSelectedLoanId(fresh.loans[0]?.loanId ?? '');
    setActionFeedback('Demo dataset reset to initial state.');
  };

  const activeLoan =
    demoState.loans.find((l) => l.loanId === selectedLoanId) ?? demoState.loans[0] ?? null;
  const linkedCrop = demoState.crops[0];
  const settlement = calculateSettlementBreakdown(activeLoan ?? undefined, demoState.orders);

  const appendLog = (state: SharedDemoState, msg: string): SharedDemoState => ({
    ...state,
    activityHistory: [msg, ...state.activityHistory],
  });

  const handleApproveLoan = () => {
    if (!activeLoan) return;
    const amt = Number(approvedInput) || activeLoan.requestedAmountBDT;
    const cost = Number(costInput) || 1000;
    const t1 = Math.round(amt * 0.6);
    const t2 = Math.max(0, amt - t1);

    setDemoState((prev) =>
      appendLog(
        {
          ...prev,
          loans: prev.loans.map((l) =>
            l.loanId === activeLoan.loanId
              ? {
                  ...l,
                  applicationStatus: 'Approved',
                  approvedAmountBDT: amt,
                  firstInstallmentBDT: t1,
                  secondInstallmentBDT: t2,
                  financingCostBDT: cost,
                  repaymentStatus: 'Active',
                }
              : l
          ),
          notifications: [
            {
              id: `N-${Date.now()}`,
              titleBn: `ঋণ আবেদন ${activeLoan.loanId} অনুমোদিত হয়েছে (ডেমো)।`,
              titleEn: `Your loan ${activeLoan.loanId} has been approved (Demo).`,
              detailBn: `অনুমোদিত: ৳${amt.toLocaleString('bn-BD')}`,
              detailEn: `Approved amount: ৳${amt.toLocaleString()} (Demo)`,
              read: false,
            },
            ...prev.notifications,
          ],
        },
        `Loan ${activeLoan.loanId} approved for ৳${amt} (Demo).`
      )
    );
    setActionFeedback(`Approved ${activeLoan.loanId} for ৳${amt} (Demo simulation).`);
  };

  const handleRejectLoan = () => {
    if (!activeLoan || !rejectReason.trim()) {
      setActionFeedback('Please provide a reason before rejecting.');
      return;
    }
    setDemoState((prev) =>
      appendLog(
        {
          ...prev,
          loans: prev.loans.map((l) =>
            l.loanId === activeLoan.loanId
              ? { ...l, applicationStatus: 'Rejected', rejectionReason: rejectReason.trim() }
              : l
          ),
        },
        `Loan ${activeLoan.loanId} rejected (Demo): ${rejectReason.trim()}`
      )
    );
    setRejectReason('');
    setActionFeedback(`Rejected ${activeLoan.loanId} (Demo).`);
  };

  const handleRequestMoreInfo = () => {
    if (!activeLoan || !infoMsg.trim()) {
      setActionFeedback('Please enter additional information requested.');
      return;
    }
    setDemoState((prev) =>
      appendLog(
        {
          ...prev,
          loans: prev.loans.map((l) =>
            l.loanId === activeLoan.loanId
              ? {
                  ...l,
                  applicationStatus: 'More Info Requested',
                  infoRequests: [infoMsg.trim(), ...l.infoRequests],
                }
              : l
          ),
        },
        `More info requested on ${activeLoan.loanId} (Demo): ${infoMsg.trim()}`
      )
    );
    setInfoMsg('');
    setActionFeedback(`More info logged on ${activeLoan.loanId} (Demo).`);
  };

  const handleDisburseFirstInstallment = () => {
    if (!activeLoan) return;
    if (activeLoan.applicationStatus !== 'Approved') {
      setActionFeedback('Approve application first before recording disbursement.');
      return;
    }
    if (activeLoan.firstInstallmentDisbursed) {
      setActionFeedback('First installment already recorded (Demo).');
      return;
    }

    const amt = activeLoan.firstInstallmentBDT;
    setDemoState((prev) =>
      appendLog(
        {
          ...prev,
          loans: prev.loans.map((l) =>
            l.loanId === activeLoan.loanId
              ? {
                  ...l,
                  firstInstallmentDisbursed: true,
                  disbursedPrincipalBDT: l.disbursedPrincipalBDT + amt,
                  repaymentStatus: 'Active',
                }
              : l
          ),
          transactions: [
            {
              txId: `SIM-TX-${Math.floor(1000 + Math.random() * 9000)}`,
              relatedId: activeLoan.loanId,
              counterparty: `${activeLoan.farmerNameEn} (Demo)`,
              type: 'Loan Disbursement',
              amountBDT: amt,
              date: new Date().toISOString().slice(0, 10),
              status: 'Simulated Completed',
              note: `Simulated 1st installment disbursement for ${activeLoan.loanId}`,
            },
            ...prev.transactions,
          ],
          notifications: [
            {
              id: `N-${Date.now()}`,
              titleBn: 'প্রথম কিস্তি বিতরণ সম্পন্ন হয়েছে (ডেমো)।',
              titleEn: 'First loan installment recorded as simulated disbursement (Demo).',
              detailBn: `পরিমাণ: ৳${amt.toLocaleString('bn-BD')}`,
              detailEn: `Amount: ৳${amt.toLocaleString()} (Demo)`,
              read: false,
            },
            ...prev.notifications,
          ],
        },
        `1st installment ৳${amt} recorded for ${activeLoan.loanId} (Demo).`
      )
    );
    setActionFeedback(`1st installment (৳${amt}) recorded (Demo).`);
  };

  const handleCompleteCropVerification = (cropId: string) => {
    setDemoState((prev) =>
      appendLog(
        {
          ...prev,
          crops: prev.crops.map((c) =>
            c.id === cropId ? { ...c, verificationStatus: 'Verified' } : c
          ),
          notifications: [
            {
              id: `N-${Date.now()}`,
              titleBn: 'আপনার ফসল যাচাই সম্পন্ন হয়েছে (ডেমো)।',
              titleEn: 'Your crop verification is complete (Demo).',
              detailBn: 'দ্বিতীয় কিস্তি পর্যালোচনার জন্য প্রস্তুত।',
              detailEn: 'Second installment is now eligible for review (Demo).',
              read: false,
            },
            ...prev.notifications,
          ],
        },
        `Crop ${cropId} marked Verified (Demo).`
      )
    );
    setActionFeedback(`Crop ${cropId} marked Verified (Demo).`);
  };

  const handleDisburseSecondInstallment = () => {
    if (!activeLoan) return;
    if (activeLoan.applicationStatus !== 'Approved') {
      setActionFeedback('Loan must be approved before disbursing 2nd installment.');
      return;
    }
    if (!activeLoan.firstInstallmentDisbursed) {
      setActionFeedback('Record 1st installment first.');
      return;
    }
    if (linkedCrop?.verificationStatus !== 'Verified') {
      setActionFeedback('Second installment cannot be released before crop verification is Verified.');
      return;
    }
    if (activeLoan.secondInstallmentDisbursed) {
      setActionFeedback('Second installment already recorded (Demo).');
      return;
    }

    const amt = activeLoan.secondInstallmentBDT;
    setDemoState((prev) =>
      appendLog(
        {
          ...prev,
          loans: prev.loans.map((l) =>
            l.loanId === activeLoan.loanId
              ? {
                  ...l,
                  secondInstallmentDisbursed: true,
                  disbursedPrincipalBDT: l.disbursedPrincipalBDT + amt,
                }
              : l
          ),
          transactions: [
            {
              txId: `SIM-TX-${Math.floor(1000 + Math.random() * 9000)}`,
              relatedId: activeLoan.loanId,
              counterparty: `${activeLoan.farmerNameEn} (Demo)`,
              type: 'Loan Disbursement',
              amountBDT: amt,
              date: new Date().toISOString().slice(0, 10),
              status: 'Simulated Completed',
              note: `Simulated 2nd installment disbursement for ${activeLoan.loanId}`,
            },
            ...prev.transactions,
          ],
          notifications: [
            {
              id: `N-${Date.now()}`,
              titleBn: 'দ্বিতীয় কিস্তি বিতরণ সম্পন্ন হয়েছে (ডেমো)।',
              titleEn: 'Second loan installment recorded as simulated disbursement (Demo).',
              detailBn: `পরিমাণ: ৳${amt.toLocaleString('bn-BD')}`,
              detailEn: `Amount: ৳${amt.toLocaleString()} (Demo)`,
              read: false,
            },
            ...prev.notifications,
          ],
        },
        `2nd installment ৳${amt} recorded for ${activeLoan.loanId} (Demo).`
      )
    );
    setActionFeedback(`2nd installment (৳${amt}) recorded (Demo).`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F3] text-[#252B26] font-en">
      <header className="bg-white border-b border-[#E6E9E3] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/" className="focus:outline-none">
              <BrandLogo lang="en" />
            </Link>
            <Badge tone="soft-green" className="hidden sm:inline-flex">
              Bank & NGO Portal
            </Badge>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-[#F8F8F3] text-xs sm:text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <PortalSwitcherBar lang="en" onResetDemo={handleResetDemo} />

      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col lg:flex-row gap-6">
        <div className="flex flex-col gap-2"><BankSidebar active={section === 'ai-assessment' ? 'applications' : section} onSelect={setSection} /><button type="button" onClick={() => setSection('ai-assessment')} className="px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white hover:bg-[#EAF2EB] text-xs font-semibold text-left cursor-pointer">AI Loan Assessment & Risk (Demo)</button></div>

        <div className="flex-1 min-w-0 space-y-6">
          <BankMobileNav active={section === 'ai-assessment' ? 'applications' : section} onSelect={setSection} />

          {actionFeedback && (
            <div className="p-3 rounded-[10px] bg-[#EAF2EB] border border-[#CFE0D2] text-xs sm:text-sm font-medium text-[#245C42]">
              {actionFeedback}
            </div>
          )}

          {section === 'dashboard' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold">Good morning, Loan Officer</h1>
                  <p className="text-sm text-[#737B73]">
                    Manage farmer applications, verification, and agricultural financing.
                  </p>
                </div>
                <Badge tone="warning">Illustrative Demo Data Only</Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <Card padding="md">
                  <p className="text-xs text-[#737B73]">Total Registered Farmers (Demo)</p>
                  <p className="text-2xl font-bold mt-1">1</p>
                </Card>
                <Card padding="md">
                  <p className="text-xs text-[#737B73]">Loan Applications (Demo)</p>
                  <p className="text-2xl font-bold mt-1">{demoState.loans.length}</p>
                </Card>
                <Card padding="md">
                  <p className="text-xs text-[#737B73]">Disbursed Principal (Demo)</p>
                  <p className="text-2xl font-bold text-[#245C42] mt-1">
                    {formatBDT(settlement.outstandingLoanPrincipalBDT, 'en')}
                  </p>
                </Card>
                <Card padding="md">
                  <p className="text-xs text-[#737B73]">Simulated Transactions</p>
                  <p className="text-2xl font-bold mt-1">{demoState.transactions.length}</p>
                </Card>
              </div>

              <Card padding="md">
                <h2 className="text-base font-bold mb-3">Final Settlement Breakdown (Demo)</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                    <span className="text-xs text-[#737B73] block">Crop Sale Value</span>
                    <strong className="text-base">{formatBDT(settlement.cropSaleValueBDT, 'en')}</strong>
                  </div>
                  <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                    <span className="text-xs text-[#737B73] block">Disbursed Loan + Cost</span>
                    <strong className="text-base">
                      {formatBDT(settlement.outstandingLoanPrincipalBDT + settlement.financingCostBDT, 'en')}
                    </strong>
                  </div>
                  <div className="p-3 rounded-[10px] bg-[#EAF2EB] border border-[#CFE0D2]">
                    <span className="text-xs text-[#245C42] block">Farmer Net Payout (Demo)</span>
                    <strong className="text-base text-[#245C42]">
                      {formatBDT(settlement.farmerNetPayoutBDT, 'en')}
                    </strong>
                  </div>
                </div>
              </Card>
            </>
          )}

                    {section === 'farmers' && (
            <div className="space-y-4">
              <div className="bg-white border border-[#E6E9E3] rounded-[12px] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h1 className="text-xl font-bold text-[#252B26]">Farmer Directory</h1>
                  <p className="text-xs sm:text-sm text-[#737B73] mt-1">
                    Registered farmers, plots, and active loan exposure.
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#EAF2EB] text-[#245C42] self-start">
                  {demoState.loans.length} Farmers
                </span>
              </div>

              <div className="bg-white border border-[#E6E9E3] rounded-[12px] overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E6E9E3] bg-[#F8F8F3] text-xs text-[#737B73] uppercase">
                      <th className="py-3 px-4">Farmer & ID</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4">Crop & Land</th>
                      <th className="py-3 px-4">Land Tenure</th>
                      <th className="py-3 px-4">Disbursed Exposure</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E9E3]">
                    {demoState.loans.map((ln) => (
                      <tr key={ln.farmerId + ln.loanId} className="hover:bg-[#F8F8F3]/60">
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-[#252B26]">{ln.farmerNameEn}</div>
                          <div className="text-xs text-[#737B73]">{ln.farmerNameBn} · {ln.farmerId}</div>
                        </td>
                        <td className="py-3.5 px-4 text-[#252B26]">{ln.village}, {ln.district}</td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-[#252B26]">{ln.cropType}</div>
                          <div className="text-xs text-[#737B73]">{ln.cultivationArea} · Harvest: {ln.expectedHarvest}</div>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#252B26]">{ln.landArrangement}</td>
                        <td className="py-3.5 px-4 font-semibold text-[#245C42]">
                          ৳{ln.disbursedPrincipalBDT.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EAF2EB] text-[#245C42]">
                            {ln.applicationStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === 'loans' && (
            <div className="space-y-4">
              <div className="bg-white border border-[#E6E9E3] rounded-[12px] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h1 className="text-xl font-bold text-[#252B26]">Loan Management</h1>
                  <p className="text-xs sm:text-sm text-[#737B73] mt-1">
                    Approved loans, tranche status, and principal/fee tracking.
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#EAF2EB] text-[#245C42] self-start">
                  0% Farmer Interest · Channel Fee Model
                </span>
              </div>

              {demoState.loans.filter((l) => l.applicationStatus === 'Approved').length === 0 ? (
                <div className="bg-white border border-[#E6E9E3] rounded-[12px] p-6 text-sm text-[#737B73]">
                  No approved loans yet. Approve a loan in <strong>Loan Applications</strong> first to manage tranches here.
                </div>
              ) : (
                <div className="space-y-4">
                  {demoState.loans
                    .filter((l) => l.applicationStatus === 'Approved')
                    .map((ln) => {
                      const hasVerifiedCrop = demoState.crops.some((c) => c.verificationStatus === 'Verified');
                      return (
                        <div key={ln.loanId} className="bg-white border border-[#E6E9E3] rounded-[12px] p-5 space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E9E3] pb-3">
                            <div>
                              <span className="text-xs font-semibold text-[#245C42]">{ln.loanId}</span>
                              <h2 className="text-base font-bold text-[#252B26]">
                                {ln.farmerNameEn} ({ln.farmerNameBn}) — {ln.cropType} ({ln.cultivationArea})
                              </h2>
                            </div>
                            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EAF2EB] text-[#245C42]">
                              {ln.repaymentStatus}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                            <div className="p-3 rounded-[8px] bg-[#F8F8F3]">
                              <span className="text-[#737B73] block">Approved Limit</span>
                              <strong className="text-sm text-[#252B26]">৳{ln.approvedAmountBDT.toLocaleString()}</strong>
                            </div>
                            <div className="p-3 rounded-[8px] bg-[#F8F8F3]">
                              <span className="text-[#737B73] block">Disbursed Principal</span>
                              <strong className="text-sm text-[#245C42]">৳{ln.disbursedPrincipalBDT.toLocaleString()}</strong>
                            </div>
                            <div className="p-3 rounded-[8px] bg-[#F8F8F3]">
                              <span className="text-[#737B73] block">1st Tranche (Inputs)</span>
                              <strong className="text-sm text-[#252B26]">
                                ৳{ln.firstInstallmentBDT.toLocaleString()} ({ln.firstInstallmentDisbursed ? 'Released' : 'Pending'})
                              </strong>
                            </div>
                            <div className="p-3 rounded-[8px] bg-[#F8F8F3]">
                              <span className="text-[#737B73] block">2nd Tranche (Harvest)</span>
                              <strong className="text-sm text-[#252B26]">
                                ৳{ln.secondInstallmentBDT.toLocaleString()} ({ln.secondInstallmentDisbursed ? 'Released' : hasVerifiedCrop ? 'Eligible' : 'Gated'})
                              </strong>
                            </div>
                          </div>

                          <div className="text-xs text-[#737B73] flex flex-wrap items-center justify-between gap-2 pt-1">
                            <span>
                              Crop Gate: <strong className={hasVerifiedCrop ? 'text-[#245C42]' : 'text-amber-700'}>{hasVerifiedCrop ? 'Verified (2nd Tranche Unlocked)' : 'Pending Verification (2nd Tranche Locked)'}</strong>
                            </span>
                            <span>
                              Channel Fee (Non-Farmer): <strong>৳{ln.financingCostBDT.toLocaleString()}</strong>
                            </span>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}

          {section === 'applications' && activeLoan && (
            <Card padding="lg" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-xl sm:text-2xl font-bold">
                  Loan & Application Review — {activeLoan.loanId}
                </h1>
                <Badge tone="soft-green">{activeLoan.applicationStatus}</Badge>
              </div>

              <div className="flex flex-wrap gap-2">
                {demoState.loans.map((l) => (
                  <button
                    key={l.loanId}
                    type="button"
                    onClick={() => setSelectedLoanId(l.loanId)}
                    className={[
                      'px-3 py-1.5 rounded-[8px] border text-xs cursor-pointer',
                      activeLoan.loanId === l.loanId
                        ? 'bg-[#245C42] text-white border-[#245C42]'
                        : 'bg-[#F8F8F3] border-[#E6E9E3]',
                    ].join(' ')}
                  >
                    {l.loanId} — {l.farmerNameEn} ({l.applicationStatus})
                  </button>
                ))}
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                  <dt className="text-xs text-[#737B73]">Farmer & District</dt>
                  <dd className="font-semibold">{activeLoan.farmerNameEn} · {activeLoan.district}</dd>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                  <dt className="text-xs text-[#737B73]">Requested / Approved</dt>
                  <dd className="font-bold text-[#245C42]">
                    {formatBDT(activeLoan.requestedAmountBDT, 'en')} / {formatBDT(activeLoan.approvedAmountBDT, 'en')}
                  </dd>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                  <dt className="text-xs text-[#737B73]">Disbursed Principal</dt>
                  <dd className="font-bold">{formatBDT(activeLoan.disbursedPrincipalBDT, 'en')}</dd>
                </div>
              </dl>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <input type="number" value={approvedInput} onChange={(e) => setApprovedInput(e.target.value)} placeholder="Approved Amount" className="min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                <input type="number" value={costInput} onChange={(e) => setCostInput(e.target.value)} placeholder="Financing Cost" className="min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                <Button variant="primary" size="sm" onClick={handleApproveLoan}>
                  Approve Application (Demo)
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex gap-2">
                  <input value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} placeholder="Rejection reason (required)" className="flex-1 min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                  <Button variant="outline" size="sm" onClick={handleRejectLoan}>Reject</Button>
                </div>
                <div className="flex gap-2">
                  <input value={infoMsg} onChange={(e) => setInfoMsg(e.target.value)} placeholder="Request more info note" className="flex-1 min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                  <Button variant="secondary" size="sm" onClick={handleRequestMoreInfo}>Request Info</Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t border-[#E6E9E3]">
                <Button variant="secondary" size="sm" onClick={handleDisburseFirstInstallment}>
                  Record 1st Installment ({formatBDT(activeLoan.firstInstallmentBDT, 'en')} — Demo)
                </Button>
                <Button variant="primary" size="sm" onClick={handleDisburseSecondInstallment}>
                  Record 2nd Installment ({formatBDT(activeLoan.secondInstallmentBDT, 'en')} — Demo)
                </Button>
              </div>
            </Card>
          )}

          {section === 'verification' && (
            <Card padding="lg" className="space-y-4">
              <h1 className="text-xl sm:text-2xl font-bold">Crop Verification Queue (Demo)</h1>
              {demoState.crops.map((c) => (
                <div key={c.id} className="p-4 rounded-[12px] bg-[#F8F8F3] border border-[#E6E9E3] flex flex-wrap items-center justify-between gap-3 text-sm">
                  <div>
                    <p className="font-bold">{c.farmerNameEn} — {c.cropNameEn} ({c.areaBigha} Bigha)</p>
                    <p className="text-xs text-[#737B73]">Status: {c.verificationStatus} · {c.farmerDescription}</p>
                  </div>
                  <Button variant="primary" size="sm" onClick={() => handleCompleteCropVerification(c.id)}>
                    Mark Verification Completed
                  </Button>
                </div>
              ))}
            </Card>
          )}

          {section === 'transactions' && (
            <Card padding="lg" className="space-y-3">
              <h1 className="text-xl sm:text-2xl font-bold">Simulated Transactions (Demo Only)</h1>
              {demoState.transactions.map((tx) => (
                <div key={tx.txId} className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] flex flex-wrap justify-between gap-2 text-sm">
                  <div>
                    <span className="font-bold">{tx.txId}</span> — {tx.type} ({tx.counterparty})
                    <p className="text-xs text-[#737B73]">{tx.note}</p>
                  </div>
                  <strong className="text-[#245C42]">{formatBDT(tx.amountBDT, 'en')}</strong>
                </div>
              ))}
            </Card>
          )}

          {section === 'disasters' && (
            <Card padding="lg" className="space-y-3">
              <h1 className="text-xl sm:text-2xl font-bold">Disaster & Damage Reports (Demo)</h1>
              {demoState.disasterReports.map((r) => (
                <div key={r.id} className="p-4 rounded-[12px] bg-[#F8F8F3] border border-[#E6E9E3] flex flex-wrap items-center justify-between gap-3 text-sm">
                  <div>
                    <p className="font-bold">{r.farmerNameEn} — {r.hazardType} ({r.cropAffected})</p>
                    <p className="text-xs text-[#737B73]">{r.reportedDamage} · Status: {r.reviewStatus}</p>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      setDemoState((prev) => ({
                        ...prev,
                        disasterReports: prev.disasterReports.map((item) =>
                          item.id === r.id
                            ? { ...item, reviewStatus: 'Extension Recommended (Demo)' }
                            : item
                        ),
                      }))
                    }
                  >
                    Recommend Extension Review (Demo)
                  </Button>
                </div>
              ))}
            </Card>
          )}

          {section === 'ai-assessment' && <BankAiAssessmentSection demoState={demoState} />}

          {(section === 'reports' || section === 'settings') && (
            <Card padding="lg" className="space-y-2 text-sm">
              <h1 className="text-xl font-bold">
                {section === 'reports' ? 'Illustrative Demo Summary' : 'Demo Workspace Info'}
              </h1>
              <p className="text-[#737B73]">
                All metrics, disbursements, and settlement calculations in this prototype are frontend demo simulations only.
              </p>
            </Card>
          )}
        </div>
      </div>

      <Footer lang="en" />
    </div>
  );
};