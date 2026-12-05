import React, { useState } from 'react';
import { Card, Badge, Button } from '../ui';
import { formatBDT } from '../../utils/format';
import type {
  BankApplicationStatus,
  BankLoanApplicationItem,
} from '../../data/bankMockData';

interface LoanApplicationsViewProps {
  applications: BankLoanApplicationItem[];
  selectedAppId: string | null;
  onSelectApp: (id: string | null) => void;
  onApproveDemo: (appId: string, approvedAmountBDT: number, financingCostBDT: number, note: string) => void;
  onRejectDemo: (appId: string, reason: string) => void;
  onRequestMoreInfoDemo: (appId: string, message: string) => void;
}

const STATUS_TABS: ('All' | BankApplicationStatus)[] = [
  'All',
  'Pending',
  'Under Review',
  'Approved',
  'Rejected',
  'More Info Requested',
];

export const LoanApplicationsView: React.FC<LoanApplicationsViewProps> = ({
  applications,
  selectedAppId,
  onSelectApp,
  onApproveDemo,
  onRejectDemo,
  onRequestMoreInfoDemo,
}) => {
  const [statusTab, setStatusTab] = useState<'All' | BankApplicationStatus>('All');
  const [actionMode, setActionMode] = useState<'none' | 'approve' | 'reject' | 'info'>('none');

  const selectedApp =
    applications.find((a) => a.id === selectedAppId) ?? applications[0] ?? null;

  const [approvedInput, setApprovedInput] = useState<string>('20000');
  const [costInput, setCostInput] = useState<string>('1000');
  const [approveNote, setApproveNote] = useState<string>('Simulated officer approval for demo.');
  const [rejectReason, setRejectReason] = useState<string>('');
  const [infoText, setInfoText] = useState<string>('');
  const [validationError, setValidationError] = useState<string>('');
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  const filteredApps =
    statusTab === 'All'
      ? applications
      : applications.filter((a) => a.status === statusTab);

  const openAction = (mode: 'approve' | 'reject' | 'info', app: BankLoanApplicationItem) => {
    setValidationError('');
    setFeedbackMsg('');
    setActionMode(mode);
    setApprovedInput(String(app.approvedAmountBDT ?? app.requestedAmountBDT));
    setCostInput(String(app.financingCostAssumptionBDT ?? Math.round(app.requestedAmountBDT * 0.05)));
    setRejectReason(app.rejectionReason ?? '');
    setInfoText('');
  };

  const confirmApprove = (app: BankLoanApplicationItem) => {
    const amt = Number(approvedInput);
    const cost = Number(costInput);
    if (Number.isNaN(amt) || amt <= 0 || Number.isNaN(cost) || cost < 0) {
      setValidationError('Please enter a valid positive approved amount and non-negative cost.');
      return;
    }
    onApproveDemo(app.id, amt, cost, approveNote.trim());
    setActionMode('none');
    setValidationError('');
    setFeedbackMsg(`Simulated approval recorded for ${app.farmerName} (${app.id}).`);
  };

  const confirmReject = (app: BankLoanApplicationItem) => {
    if (!rejectReason.trim()) {
      setValidationError('A rejection reason is required before confirming.');
      return;
    }
    onRejectDemo(app.id, rejectReason.trim());
    setActionMode('none');
    setValidationError('');
    setFeedbackMsg(`Simulated rejection recorded for ${app.farmerName} (${app.id}).`);
  };

  const confirmMoreInfo = (app: BankLoanApplicationItem) => {
    if (!infoText.trim()) {
      setValidationError('Please write the additional information requested.');
      return;
    }
    onRequestMoreInfoDemo(app.id, infoText.trim());
    setInfoText('');
    setActionMode('none');
    setValidationError('');
    setFeedbackMsg(`Additional info request logged for ${app.farmerName} (${app.id}).`);
  };

  return (
    <div className="space-y-6 font-en">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#252B26]">Loan Applications</h1>
          <p className="text-sm text-[#737B73]">
            Officer-led review simulation. AI does not auto-approve or reject loans.
          </p>
        </div>
        <Badge tone="warning">Simulated Decisions Only</Badge>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusTab(tab)}
            className={[
              'px-3 py-2 rounded-[8px] border text-xs sm:text-sm font-medium cursor-pointer min-h-[38px]',
              statusTab === tab
                ? 'bg-[#245C42] text-white border-[#245C42]'
                : 'bg-white text-[#252B26] border-[#E6E9E3] hover:bg-[#EAF2EB]',
            ].join(' ')}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Queue List */}
        <div className="lg:col-span-5 space-y-3">
          {filteredApps.map((app) => {
            const isSelected = selectedApp?.id === app.id;
            return (
              <div
                key={app.id}
                onClick={() => {
                  onSelectApp(app.id);
                  setActionMode('none');
                  setValidationError('');
                  setFeedbackMsg('');
                }}
                className={[
                  'p-4 rounded-[12px] border cursor-pointer transition-colors bg-white',
                  isSelected
                    ? 'border-[#245C42] ring-1 ring-[#245C42]'
                    : 'border-[#E6E9E3] hover:bg-[#F8F8F3]',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-[#252B26]">{app.farmerName}</span>
                  <Badge
                    tone={
                      app.status === 'Approved'
                        ? 'success'
                        : app.status === 'Rejected'
                        ? 'error'
                        : 'warning'
                    }
                  >
                    {app.status}
                  </Badge>
                </div>
                <p className="text-xs text-[#737B73]">
                  {app.id} · {app.district} · {app.cropType} ({app.cultivationArea})
                </p>
                <p className="text-sm font-semibold text-[#245C42] mt-1.5">
                  Requested: {formatBDT(app.requestedAmountBDT, 'en')}
                </p>
              </div>
            );
          })}
        </div>

        {/* Detailed Review Panel */}
        <div className="lg:col-span-7">
          {selectedApp ? (
            <Card padding="lg" className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl font-bold text-[#252B26]">
                    {selectedApp.farmerName} — {selectedApp.id}
                  </h2>
                  <p className="text-xs text-[#737B73]">
                    Submitted: {selectedApp.applicationDate} · {selectedApp.village}, {selectedApp.district}
                  </p>
                </div>
                <Badge tone="soft-green">{selectedApp.status}</Badge>
              </div>

              {feedbackMsg && (
                <div className="p-3 rounded-[10px] bg-[#EAF2EB] border border-[#CFE0D2] text-xs sm:text-sm font-medium text-[#245C42]">
                  {feedbackMsg}
                </div>
              )}

              {validationError && (
                <div className="p-3 rounded-[10px] bg-[#FDF1F0] border border-[#F2C6C3] text-xs sm:text-sm font-medium text-[#C6534D]">
                  {validationError}
                </div>
              )}

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                  <dt className="text-xs text-[#737B73]">1. Farmer Details</dt>
                  <dd className="font-medium mt-0.5">
                    {selectedApp.farmerName} ({selectedApp.farmerId}) — {selectedApp.farmingLocation}
                  </dd>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                  <dt className="text-xs text-[#737B73]">2. Farming Information</dt>
                  <dd className="font-medium mt-0.5">
                    {selectedApp.cropType} · {selectedApp.cultivationArea} ({selectedApp.landArrangement})
                  </dd>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                  <dt className="text-xs text-[#737B73]">3. Requested Amount</dt>
                  <dd className="font-bold text-[#245C42] mt-0.5">
                    {formatBDT(selectedApp.requestedAmountBDT, 'en')}
                  </dd>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                  <dt className="text-xs text-[#737B73]">4. Estimated Cultivation Expenses</dt>
                  <dd className="font-semibold mt-0.5">
                    {formatBDT(selectedApp.estimatedExpensesBDT, 'en')}
                  </dd>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                  <dt className="text-xs text-[#737B73]">5. Expected Harvest</dt>
                  <dd className="font-medium mt-0.5">{selectedApp.expectedHarvest}</dd>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                  <dt className="text-xs text-[#737B73]">6. Existing Loan Information</dt>
                  <dd className="font-medium mt-0.5">{selectedApp.existingLoanInfo}</dd>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                  <dt className="text-xs text-[#737B73]">7. Submitted Crop Photographs (Demo)</dt>
                  <dd className="font-medium mt-0.5">{selectedApp.photoSummary}</dd>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                  <dt className="text-xs text-[#737B73]">8. Verification Records</dt>
                  <dd className="font-medium mt-0.5">{selectedApp.verificationSummary}</dd>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] sm:col-span-2">
                  <dt className="text-xs text-[#737B73]">9. Illustrative Repayment Information</dt>
                  <dd className="font-medium mt-0.5">{selectedApp.illustrativeRepaymentNote}</dd>
                </div>
              </dl>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button variant="primary" size="md" onClick={() => openAction('approve', selectedApp)}>
                  Approve (Demo)
                </Button>
                <Button variant="outline" size="md" onClick={() => openAction('reject', selectedApp)}>
                  Reject (Demo)
                </Button>
                <Button variant="secondary" size="md" onClick={() => openAction('info', selectedApp)}>
                  Request More Information
                </Button>
              </div>

              {/* Approval Confirmation Dialog */}
              {actionMode === 'approve' && (
                <div className="p-4 rounded-[12px] bg-[#EAF2EB]/70 border border-[#CFE0D2] space-y-3">
                  <p className="text-sm font-bold text-[#245C42]">
                    Confirm Simulated Approval
                  </p>
                  <p className="text-xs text-[#252B26]">
                    Actual financing terms, disbursement, and rates require authorized bank approval. This action updates local demo state only.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium mb-1">Approved Amount (৳)</label>
                      <input
                        type="number"
                        value={approvedInput}
                        onChange={(e) => setApprovedInput(e.target.value)}
                        className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">
                        Illustrative Financing Cost (৳)
                      </label>
                      <input
                        type="number"
                        value={costInput}
                        onChange={(e) => setCostInput(e.target.value)}
                        className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Officer Note (Demo)</label>
                    <input
                      type="text"
                      value={approveNote}
                      onChange={(e) => setApproveNote(e.target.value)}
                      className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="primary" size="sm" onClick={() => confirmApprove(selectedApp)}>
                      Confirm Approval
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setActionMode('none')}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {/* Rejection Confirmation Step */}
              {actionMode === 'reject' && (
                <div className="p-4 rounded-[12px] bg-[#FDF1F0] border border-[#F2C6C3] space-y-3">
                  <p className="text-sm font-bold text-[#C6534D]">
                    Confirm Simulated Rejection (Reason Required)
                  </p>
                  <input
                    type="text"
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder="Enter reason for rejection..."
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm"
                  />
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => confirmReject(selectedApp)}>
                      Confirm Rejection
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setActionMode('none')}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {/* Request More Information */}
              {actionMode === 'info' && (
                <div className="p-4 rounded-[12px] bg-[#F8F8F3] border border-[#E6E9E3] space-y-3">
                  <p className="text-sm font-bold text-[#252B26]">
                    Request Additional Information (Logged to Activity History)
                  </p>
                  <input
                    type="text"
                    value={infoText}
                    onChange={(e) => setInfoText(e.target.value)}
                    placeholder="Specify what additional evidence or detail is requested..."
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm"
                  />
                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm" onClick={() => confirmMoreInfo(selectedApp)}>
                      Log Information Request
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setActionMode('none')}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {/* Activity History */}
              <div className="pt-3 border-t border-[#E6E9E3]">
                <h3 className="text-sm font-bold text-[#252B26] mb-2">
                  Application Activity History (Demo)
                </h3>
                <ul className="space-y-1.5 text-xs text-[#737B73]">
                  {selectedApp.activityLog.map((entry, idx) => (
                    <li key={`${selectedApp.id}-log-${idx}`} className="p-2 rounded-[8px] bg-[#F8F8F3]">
                      {entry}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ) : (
            <Card padding="lg">
              <p className="text-sm text-[#737B73]">No application selected.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};