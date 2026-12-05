import React from 'react';
import { Card, Badge, Button } from '../ui';
import { formatBDT } from '../../utils/format';
import type {
  BankLoanApplicationItem,
  BankSection,
  FarmerDirectoryRecord,
  ManagedLoanRecord,
  VerificationTaskRecord,
} from '../../data/bankMockData';

interface BankDashboardViewProps {
  farmers: FarmerDirectoryRecord[];
  applications: BankLoanApplicationItem[];
  verificationTasks: VerificationTaskRecord[];
  loans: ManagedLoanRecord[];
  onNavigate: (section: BankSection) => void;
  onOpenApplication: (appId: string) => void;
}

export const BankDashboardView: React.FC<BankDashboardViewProps> = ({
  farmers,
  applications,
  verificationTasks,
  loans,
  onNavigate,
  onOpenApplication,
}) => {
  const pendingCount = applications.filter(
    (a) => a.status === 'Pending' || a.status === 'Under Review'
  ).length;
  const approvedCount = applications.filter((a) => a.status === 'Approved').length;
  const activeVerificationCount = verificationTasks.filter(
    (v) => v.status !== 'Verified'
  ).length;

  const totalApprovedPortfolioBDT = loans.reduce(
    (sum, item) => sum + item.approvedAmountBDT,
    0
  );
  const totalDisbursedPortfolioBDT = loans.reduce(
    (sum, item) => sum + item.disbursedAmountBDT,
    0
  );

  return (
    <div className="space-y-6 font-en">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#252B26]">
            Good morning, Loan Officer
          </h1>
          <p className="text-sm text-[#737B73] mt-1">
            Manage farmer applications, verification, and agricultural financing.
          </p>
        </div>
        <Badge tone="warning" lang="en">
          Illustrative Demo Data Only
        </Badge>
      </div>

      {/* 4 Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card padding="md">
          <p className="text-xs font-medium text-[#737B73]">Total Registered Farmers (Demo)</p>
          <p className="text-2xl font-bold text-[#252B26] mt-1">{farmers.length}</p>
          <p className="text-xs text-[#3D7857] mt-1">Sample Bangladesh profiles</p>
        </Card>

        <Card padding="md">
          <p className="text-xs font-medium text-[#737B73]">Pending Applications (Demo)</p>
          <p className="text-2xl font-bold text-[#252B26] mt-1">{pendingCount}</p>
          <p className="text-xs text-[#737B73] mt-1">Pending & under review</p>
        </Card>

        <Card padding="md">
          <p className="text-xs font-medium text-[#737B73]">Approved Loans (Demo)</p>
          <p className="text-2xl font-bold text-[#245C42] mt-1">{approvedCount}</p>
          <p className="text-xs text-[#737B73] mt-1">Simulated demo approvals</p>
        </Card>

        <Card padding="md">
          <p className="text-xs font-medium text-[#737B73]">Active Verification Tasks (Demo)</p>
          <p className="text-2xl font-bold text-[#252B26] mt-1">{activeVerificationCount}</p>
          <p className="text-xs text-[#737B73] mt-1">Awaiting review or completion</p>
        </Card>
      </div>

      {/* Recent Loan Applications Table */}
      <Card padding="md">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-base sm:text-lg font-bold text-[#252B26]">
            Recent Loan Applications (Demo Queue)
          </h2>
          <Button variant="outline" size="sm" onClick={() => onNavigate('applications')}>
            View All Applications
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E6E9E3] text-[#737B73] text-xs">
                <th className="py-2.5 pr-4 font-semibold">Farmer Name</th>
                <th className="py-2.5 pr-4 font-semibold">District</th>
                <th className="py-2.5 pr-4 font-semibold">Crop Type</th>
                <th className="py-2.5 pr-4 font-semibold">Requested Amount</th>
                <th className="py-2.5 pr-4 font-semibold">Application Date</th>
                <th className="py-2.5 pr-4 font-semibold">Status</th>
                <th className="py-2.5 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {applications.slice(0, 6).map((app) => (
                <tr key={app.id} className="border-b border-[#E6E9E3] last:border-none">
                  <td className="py-3 pr-4 font-medium text-[#252B26] whitespace-nowrap">
                    {app.farmerName}
                    {app.isFromFarmerPortal && (
                      <Badge tone="soft-green" className="ml-2">
                        Farmer Portal
                      </Badge>
                    )}
                  </td>
                  <td className="py-3 pr-4 text-[#737B73] whitespace-nowrap">{app.district}</td>
                  <td className="py-3 pr-4 text-[#252B26] whitespace-nowrap">{app.cropType}</td>
                  <td className="py-3 pr-4 font-semibold text-[#245C42] whitespace-nowrap">
                    {formatBDT(app.requestedAmountBDT, 'en')}
                  </td>
                  <td className="py-3 pr-4 text-[#737B73] whitespace-nowrap">{app.applicationDate}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">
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
                  </td>
                  <td className="py-3 whitespace-nowrap">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onOpenApplication(app.id)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Compact Loan Portfolio Overview */}
        <Card padding="md">
          <h2 className="text-base font-bold text-[#252B26] mb-3">
            Compact Portfolio Overview (Demo)
          </h2>
          <dl className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between py-1.5 border-b border-[#E6E9E3]">
              <dt className="text-[#737B73]">Tracked Demo Loans</dt>
              <dd className="font-semibold text-[#252B26]">{loans.length}</dd>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-[#E6E9E3]">
              <dt className="text-[#737B73]">Illustrative Approved Total</dt>
              <dd className="font-semibold text-[#245C42]">
                {formatBDT(totalApprovedPortfolioBDT, 'en')}
              </dd>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <dt className="text-[#737B73]">Illustrative Disbursed Total</dt>
              <dd className="font-semibold text-[#252B26]">
                {formatBDT(totalDisbursedPortfolioBDT, 'en')}
              </dd>
            </div>
          </dl>
        </Card>

        {/* Recent Activity */}
        <Card padding="md">
          <h2 className="text-base font-bold text-[#252B26] mb-3">
            Recent Activity (Demo Log)
          </h2>
          <ul className="space-y-2 text-sm text-[#252B26]">
            {applications.slice(0, 3).map((item) => (
              <li
                key={item.id}
                className="p-2.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]"
              >
                <span className="font-semibold">{item.farmerName}</span> ({item.id}) —{' '}
                <span className="text-[#737B73]">{item.status}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
};