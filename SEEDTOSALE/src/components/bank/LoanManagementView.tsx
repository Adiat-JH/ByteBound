import React, { useState } from 'react';
import { Card, Badge, Button } from '../ui';
import { formatBDT } from '../../utils/format';
import type { ManagedLoanRecord, RepaymentStatusLabel } from '../../data/bankMockData';

interface LoanManagementViewProps {
  loans: ManagedLoanRecord[];
  onUpdateRepaymentStatus: (loanId: string, status: RepaymentStatusLabel) => void;
}

export const LoanManagementView: React.FC<LoanManagementViewProps> = ({
  loans,
  onUpdateRepaymentStatus,
}) => {
  const [selectedLoanId, setSelectedLoanId] = useState<string>(loans[0]?.loanId ?? '');
  const activeLoan = loans.find((l) => l.loanId === selectedLoanId) ?? loans[0] ?? null;

  return (
    <div className="space-y-6 font-en">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#252B26]">Loan Management</h1>
          <p className="text-sm text-[#737B73]">
            Illustrative loan portfolio, tranche schedules, and demo repayment status updates.
          </p>
        </div>
        <Badge tone="warning">Illustrative Portfolio Demo</Badge>
      </div>

      <Card padding="md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E6E9E3] text-[#737B73] text-xs">
                <th className="py-2.5 pr-4 font-semibold">Loan ID</th>
                <th className="py-2.5 pr-4 font-semibold">Farmer</th>
                <th className="py-2.5 pr-4 font-semibold">Approved</th>
                <th className="py-2.5 pr-4 font-semibold">Disbursed</th>
                <th className="py-2.5 pr-4 font-semibold">Outstanding</th>
                <th className="py-2.5 pr-4 font-semibold">Financing Cost</th>
                <th className="py-2.5 pr-4 font-semibold">Repayment Status</th>
                <th className="py-2.5 font-semibold">Next Due Date</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
                <tr
                  key={loan.loanId}
                  onClick={() => setSelectedLoanId(loan.loanId)}
                  className={[
                    'border-b border-[#E6E9E3] last:border-none cursor-pointer',
                    activeLoan?.loanId === loan.loanId ? 'bg-[#EAF2EB]/50' : 'hover:bg-[#F8F8F3]',
                  ].join(' ')}
                >
                  <td className="py-3 pr-4 font-semibold whitespace-nowrap">{loan.loanId}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{loan.farmerName}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{formatBDT(loan.approvedAmountBDT, 'en')}</td>
                  <td className="py-3 pr-4 text-[#245C42] font-medium whitespace-nowrap">
                    {formatBDT(loan.disbursedAmountBDT, 'en')}
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap">{formatBDT(loan.outstandingBalanceBDT, 'en')}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{formatBDT(loan.financingCostBDT, 'en')}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">
                    <Badge tone="soft-green">{loan.repaymentStatus}</Badge>
                  </td>
                  <td className="py-3 text-[#737B73] whitespace-nowrap">{loan.nextDueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {activeLoan && (
        <Card padding="lg" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#252B26]">
                Loan Detail — {activeLoan.loanId} ({activeLoan.farmerName})
              </h2>
              <p className="text-xs text-[#737B73]">
                {activeLoan.district} · Crop: {activeLoan.cropType}
              </p>
            </div>
            <Badge tone="warning">Demo Status Controls</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {activeLoan.installments.map((inst) => (
              <div
                key={inst.label}
                className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]"
              >
                <p className="text-xs font-semibold text-[#252B26]">{inst.label}</p>
                <p className="text-base font-bold text-[#245C42] mt-1">
                  {formatBDT(inst.amountBDT, 'en')}
                </p>
                <p className="text-xs text-[#737B73] mt-0.5">{inst.status}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {(['Active', 'On Track', 'Partial Repaid', 'Settlement Pending'] as RepaymentStatusLabel[]).map(
              (st) => (
                <Button
                  key={st}
                  variant={activeLoan.repaymentStatus === st ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => onUpdateRepaymentStatus(activeLoan.loanId, st)}
                >
                  Set: {st}
                </Button>
              )
            )}
          </div>
        </Card>
      )}
    </div>
  );
};