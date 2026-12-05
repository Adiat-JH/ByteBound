import React, { useState } from 'react';
import { Card, Badge } from '../ui';
import { formatBDT } from '../../utils/format';
import type { SimulatedTransactionRecord } from '../../data/bankMockData';

interface TransactionsViewProps {
  transactions: SimulatedTransactionRecord[];
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({ transactions }) => {
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filtered = transactions.filter((tx) => {
    const matchType = typeFilter === 'ALL' || tx.type === typeFilter;
    const matchStatus = statusFilter === 'ALL' || tx.status === statusFilter;
    return matchType && matchStatus;
  });

  return (
    <div className="space-y-6 font-en">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#252B26]">Transactions</h1>
          <p className="text-sm text-[#737B73]">
            Simulated ledger entries only — no real money or live bank transfers occur.
          </p>
        </div>
        <Badge tone="warning">Simulated Demo Ledger</Badge>
      </div>

      <Card padding="md">
        <div className="flex flex-wrap gap-3 mb-4">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by transaction type"
            className="min-h-[40px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-sm"
          >
            <option value="ALL">All Transaction Types</option>
            <option value="Loan Disbursement">Loan Disbursement</option>
            <option value="Buyer Advance">Buyer Advance</option>
            <option value="Harvest Settlement">Harvest Settlement</option>
            <option value="Loan Repayment">Loan Repayment</option>
            <option value="Farmer Payout">Farmer Payout</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by transaction status"
            className="min-h-[40px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-sm"
          >
            <option value="ALL">All Statuses</option>
            <option value="Simulated Completed">Simulated Completed</option>
            <option value="Simulated Scheduled">Simulated Scheduled</option>
            <option value="Under Review">Under Review</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E6E9E3] text-[#737B73] text-xs">
                <th className="py-2.5 pr-4 font-semibold">Transaction ID</th>
                <th className="py-2.5 pr-4 font-semibold">Farmer / Buyer</th>
                <th className="py-2.5 pr-4 font-semibold">Type</th>
                <th className="py-2.5 pr-4 font-semibold">Amount (৳)</th>
                <th className="py-2.5 pr-4 font-semibold">Date</th>
                <th className="py-2.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.txId} className="border-b border-[#E6E9E3] last:border-none">
                  <td className="py-3 pr-4 font-semibold whitespace-nowrap">{tx.txId}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{tx.counterparty}</td>
                  <td className="py-3 pr-4 text-[#737B73] whitespace-nowrap">{tx.type}</td>
                  <td className="py-3 pr-4 font-bold text-[#245C42] whitespace-nowrap">
                    {formatBDT(tx.amountBDT, 'en')}
                  </td>
                  <td className="py-3 pr-4 text-[#737B73] whitespace-nowrap">{tx.date}</td>
                  <td className="py-3 whitespace-nowrap">
                    <Badge tone="soft-green">{tx.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};