import React, { useState } from 'react';
import { Card, Badge, Button } from '../ui';
import { formatBDT } from '../../utils/format';
import type {
  BankLoanApplicationItem,
  BankSettingsConfig,
  FarmerDirectoryRecord,
  ManagedLoanRecord,
  VerificationTaskRecord,
} from '../../data/bankMockData';

interface BankReportsViewProps {
  farmers: FarmerDirectoryRecord[];
  applications: BankLoanApplicationItem[];
  loans: ManagedLoanRecord[];
  verificationTasks: VerificationTaskRecord[];
}

export const BankReportsView: React.FC<BankReportsViewProps> = ({
  farmers,
  applications,
  loans,
  verificationTasks,
}) => {
  const totalApps = applications.length;
  const approvedApps = applications.filter((a) => a.status === 'Approved').length;
  const approvalRate = totalApps > 0 ? Math.round((approvedApps / totalApps) * 100) : 0;
  const totalApprovedFinancing = loans.reduce((acc, l) => acc + l.approvedAmountBDT, 0);
  const pendingVerifications = verificationTasks.filter((v) => v.status !== 'Verified').length;

  const districtCounts = farmers.reduce<Record<string, number>>((acc, f) => {
    acc[f.district] = (acc[f.district] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6 font-en">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#252B26]">Reports & Analytics</h1>
          <p className="text-sm text-[#737B73]">
            Illustrative demo metrics only — not official market research or live bank reporting.
          </p>
        </div>
        <Badge tone="warning">Illustrative Demo Indicators</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card padding="md">
          <p className="text-xs text-[#737B73]">Total Applications (Demo)</p>
          <p className="text-xl font-bold mt-1">{totalApps}</p>
        </Card>
        <Card padding="md">
          <p className="text-xs text-[#737B73]">Approval Rate (Demo)</p>
          <p className="text-xl font-bold text-[#245C42] mt-1">{approvalRate}%</p>
        </Card>
        <Card padding="md">
          <p className="text-xs text-[#737B73]">Approved Financing (Demo)</p>
          <p className="text-xl font-bold text-[#245C42] mt-1">
            {formatBDT(totalApprovedFinancing, 'en')}
          </p>
        </Card>
        <Card padding="md">
          <p className="text-xs text-[#737B73]">Active Loans (Demo)</p>
          <p className="text-xl font-bold mt-1">{loans.length}</p>
        </Card>
        <Card padding="md">
          <p className="text-xs text-[#737B73]">Pending Verification (Demo)</p>
          <p className="text-xl font-bold mt-1">{pendingVerifications}</p>
        </Card>
      </div>

      <Card padding="md">
        <h2 className="text-base font-bold text-[#252B26] mb-3">
          Sample Farmers by District (Demo Distribution)
        </h2>
        <div className="space-y-2.5 text-sm">
          {Object.entries(districtCounts).map(([district, count]) => (
            <div key={district} className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span>{district}</span>
                <span>{count} demo profile(s)</span>
              </div>
              <div className="w-full h-2 bg-[#EAF2EB] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#245C42]"
                  style={{ width: `${Math.min(100, count * 35)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

interface BankSettingsViewProps {
  settings: BankSettingsConfig;
  onSaveSettings: (next: BankSettingsConfig) => void;
}

export const BankSettingsView: React.FC<BankSettingsViewProps> = ({
  settings,
  onSaveSettings,
}) => {
  const [officerName, setOfficerName] = useState<string>(settings.officerName);
  const [costPercent, setCostPercent] = useState<string>(
    String(settings.defaultFinancingCostPercentDemo)
  );
  const [savedText, setSavedText] = useState<string>('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      ...settings,
      officerName: officerName.trim() || 'Loan Officer',
      defaultFinancingCostPercentDemo: Number(costPercent) || 5,
    });
    setSavedText('Demo workspace preferences saved locally.');
  };

  return (
    <div className="space-y-6 font-en">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#252B26]">Settings</h1>
          <p className="text-sm text-[#737B73]">
            Configure local demonstration parameters for the Bank & NGO workspace.
          </p>
        </div>
        <Badge tone="warning">Demo Configuration Only</Badge>
      </div>

      <Card padding="lg">
        {savedText && (
          <p className="mb-3 text-sm font-medium text-[#245C42] bg-[#EAF2EB] p-2.5 rounded-[8px]">
            {savedText}
          </p>
        )}
        <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-medium mb-1">Officer Role Label (Demo)</label>
            <input
              type="text"
              value={officerName}
              onChange={(e) => setOfficerName(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">
              Default Illustrative Financing Cost % (Demo)
            </label>
            <input
              type="number"
              value={costPercent}
              onChange={(e) => setCostPercent(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white"
            />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" variant="primary" size="md">
              Save Demo Settings
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};