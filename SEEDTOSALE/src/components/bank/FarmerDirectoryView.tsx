import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import { formatBDT } from '../../utils/format';
import type { FarmerDirectoryRecord } from '../../data/bankMockData';

interface FarmerDirectoryViewProps {
  farmers: FarmerDirectoryRecord[];
}

export const FarmerDirectoryView: React.FC<FarmerDirectoryViewProps> = ({ farmers }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [districtFilter, setDistrictFilter] = useState<string>('ALL');
  const [cropFilter, setCropFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'name-asc' | 'amount-desc' | 'id-asc'>('id-asc');
  const [selectedFarmerId, setSelectedFarmerId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'personal' | 'agri' | 'financial' | 'verification' | 'history'>('personal');

  const districts = useMemo(
    () => Array.from(new Set(farmers.map((f) => f.district))),
    [farmers]
  );
  const crops = useMemo(
    () => Array.from(new Set(farmers.map((f) => f.cropType))),
    [farmers]
  );

  const filteredFarmers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = farmers.filter((f) => {
      const matchesQuery =
        !q ||
        f.farmerName.toLowerCase().includes(q) ||
        f.id.toLowerCase().includes(q);
      const matchesDistrict = districtFilter === 'ALL' || f.district === districtFilter;
      const matchesCrop = cropFilter === 'ALL' || f.cropType === cropFilter;
      const matchesStatus = statusFilter === 'ALL' || f.applicationStatus === statusFilter;
      return matchesQuery && matchesDistrict && matchesCrop && matchesStatus;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'name-asc') return a.farmerName.localeCompare(b.farmerName);
      if (sortBy === 'amount-desc') return b.requestedAmountBDT - a.requestedAmountBDT;
      return a.id.localeCompare(b.id);
    });
  }, [farmers, searchQuery, districtFilter, cropFilter, statusFilter, sortBy]);

  const selectedFarmer = farmers.find((f) => f.id === selectedFarmerId) ?? null;

  if (selectedFarmer) {
    return (
      <div className="space-y-6 font-en">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedFarmerId(null)}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Farmer Directory</span>
          </Button>
          <Badge tone="warning">Illustrative Demo Profile</Badge>
        </div>

        <Card padding="lg">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <h1 className="text-2xl font-bold text-[#252B26]">
                {selectedFarmer.farmerName} ({selectedFarmer.id})
              </h1>
              <p className="text-sm text-[#737B73]">
                {selectedFarmer.village}, {selectedFarmer.upazila}, {selectedFarmer.district}
              </p>
            </div>
            <Badge tone="soft-green">{selectedFarmer.applicationStatus}</Badge>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-[#E6E9E3] pb-3 mb-5">
            {[
              { id: 'personal', label: 'A. Personal Info' },
              { id: 'agri', label: 'B. Agricultural Info' },
              { id: 'financial', label: 'C. Financial Info' },
              { id: 'verification', label: 'D. Verification Info' },
              { id: 'history', label: 'E. Loan History' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={[
                  'px-3 py-2 rounded-[8px] text-xs sm:text-sm font-medium cursor-pointer min-h-[38px]',
                  activeTab === tab.id
                    ? 'bg-[#245C42] text-white'
                    : 'bg-[#F8F8F3] text-[#252B26] hover:bg-[#EAF2EB]',
                ].join(' ')}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'personal' && (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                <dt className="text-xs text-[#737B73]">Farmer Name</dt>
                <dd className="font-semibold mt-0.5">{selectedFarmer.farmerName}</dd>
              </div>
              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                <dt className="text-xs text-[#737B73]">Farmer ID</dt>
                <dd className="font-semibold mt-0.5">{selectedFarmer.id}</dd>
              </div>
              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                <dt className="text-xs text-[#737B73]">District & Village</dt>
                <dd className="font-semibold mt-0.5">
                  {selectedFarmer.village}, {selectedFarmer.district}
                </dd>
              </div>
              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                <dt className="text-xs text-[#737B73]">Mobile (Masked)</dt>
                <dd className="font-semibold mt-0.5">{selectedFarmer.mobileMasked}</dd>
              </div>
              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] sm:col-span-2">
                <dt className="text-xs text-[#737B73]">NID Verification Status (Demo)</dt>
                <dd className="font-semibold mt-0.5">
                  {selectedFarmer.nidMasked} —{' '}
                  {selectedFarmer.nidVerifiedDemo ? 'Demo NID Check Logged' : 'Pending'}
                </dd>
              </div>
            </dl>
          )}

          {activeTab === 'agri' && (
            <div className="space-y-3 text-sm">
              <p>
                <strong className="text-[#737B73]">Crop Types:</strong> {selectedFarmer.cropType} (Secondary: {selectedFarmer.secondaryCrop})
              </p>
              <p>
                <strong className="text-[#737B73]">Cultivation Area:</strong> {selectedFarmer.cultivationArea}
              </p>
              <p>
                <strong className="text-[#737B73]">Expected Harvest:</strong> {selectedFarmer.expectedHarvest}
              </p>
              <p>
                <strong className="text-[#737B73]">Crop History (Demo):</strong> {selectedFarmer.submittedEvidenceSummary}
              </p>
              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                <p className="text-xs font-semibold text-[#245C42]">Farming Photograph Reference (Demo)</p>
                <p className="text-xs text-[#737B73] mt-1">{selectedFarmer.photoLabel}</p>
              </div>
            </div>
          )}

          {activeTab === 'financial' && (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                <dt className="text-xs text-[#737B73]">Requested Loan Amount (Demo)</dt>
                <dd className="font-bold text-[#245C42] mt-0.5">
                  {formatBDT(selectedFarmer.requestedAmountBDT, 'en')}
                </dd>
              </div>
              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                <dt className="text-xs text-[#737B73]">Estimated Farming Expenses (Demo)</dt>
                <dd className="font-semibold mt-0.5">
                  {formatBDT(selectedFarmer.estimatedExpensesBDT, 'en')}
                </dd>
              </div>
              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                <dt className="text-xs text-[#737B73]">Existing Loan Info</dt>
                <dd className="font-medium mt-0.5">{selectedFarmer.existingLoanInfo}</dd>
              </div>
              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
                <dt className="text-xs text-[#737B73]">Previous Repayment History</dt>
                <dd className="font-medium mt-0.5">{selectedFarmer.previousRepaymentHistory}</dd>
              </div>
            </dl>
          )}

          {activeTab === 'verification' && (
            <div className="space-y-2.5 text-sm">
              <p>
                <strong className="text-[#737B73]">Crop Verification Status:</strong> {selectedFarmer.cropVerificationStatus}
              </p>
              <p>
                <strong className="text-[#737B73]">Field Inspection Status:</strong> {selectedFarmer.fieldInspectionStatus}
              </p>
              <p>
                <strong className="text-[#737B73]">Submitted Evidence:</strong> {selectedFarmer.submittedEvidenceSummary}
              </p>
              <p>
                <strong className="text-[#737B73]">Verification Notes:</strong> {selectedFarmer.verificationNotes}
              </p>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-3 text-sm">
              {selectedFarmer.loanHistory.length === 0 ? (
                <p className="text-[#737B73]">No prior demo loan history recorded.</p>
              ) : (
                selectedFarmer.loanHistory.map((h) => (
                  <div
                    key={h.code}
                    className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]"
                  >
                    <p className="font-semibold text-[#252B26]">
                      {h.code} — {h.season} ({formatBDT(h.amountBDT, 'en')})
                    </p>
                    <p className="text-xs text-[#245C42] mt-0.5">{h.status}</p>
                    <p className="text-xs text-[#737B73] mt-0.5">{h.repaymentNote}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-en">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#252B26]">Farmer Directory</h1>
          <p className="text-sm text-[#737B73]">
            Search, filter, and inspect illustrative Bangladesh farmer profiles.
          </p>
        </div>
        <Badge tone="warning">Demo Profiles Only</Badge>
      </div>

      <Card padding="md">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-5">
          <div className="relative lg:col-span-2">
            <Search
              className="w-4 h-4 text-[#737B73] absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name or Farmer ID..."
              aria-label="Search farmer name or ID"
              className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-sm"
            />
          </div>

          <select
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            aria-label="Filter by district"
            className="min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-sm"
          >
            <option value="ALL">All Districts</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            value={cropFilter}
            onChange={(e) => setCropFilter(e.target.value)}
            aria-label="Filter by crop"
            className="min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-sm"
          >
            <option value="ALL">All Crops</option>
            {crops.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-sm"
          >
            <option value="ALL">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Under Review">Under Review</option>
            <option value="Approved">Approved</option>
            <option value="More Info Requested">More Info Requested</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="flex items-center justify-between gap-2 mb-3 text-xs text-[#737B73]">
          <span>Showing {filteredFarmers.length} demo records</span>
          <div className="flex items-center gap-2">
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort farmers"
              className="px-2.5 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-[#252B26]"
            >
              <option value="id-asc">Farmer ID</option>
              <option value="name-asc">Farmer Name (A–Z)</option>
              <option value="amount-desc">Requested Amount (High–Low)</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E6E9E3] text-[#737B73] text-xs">
                <th className="py-2.5 pr-4 font-semibold">Farmer ID</th>
                <th className="py-2.5 pr-4 font-semibold">Farmer Name</th>
                <th className="py-2.5 pr-4 font-semibold">Mobile</th>
                <th className="py-2.5 pr-4 font-semibold">District</th>
                <th className="py-2.5 pr-4 font-semibold">Village</th>
                <th className="py-2.5 pr-4 font-semibold">Crop</th>
                <th className="py-2.5 pr-4 font-semibold">Area</th>
                <th className="py-2.5 pr-4 font-semibold">Status</th>
                <th className="py-2.5 font-semibold">Profile</th>
              </tr>
            </thead>
            <tbody>
              {filteredFarmers.map((farmer) => (
                <tr key={farmer.id} className="border-b border-[#E6E9E3] last:border-none">
                  <td className="py-3 pr-4 font-medium whitespace-nowrap">{farmer.id}</td>
                  <td className="py-3 pr-4 font-semibold text-[#252B26] whitespace-nowrap">
                    {farmer.farmerName}
                  </td>
                  <td className="py-3 pr-4 text-[#737B73] whitespace-nowrap">{farmer.mobileMasked}</td>
                  <td className="py-3 pr-4 text-[#737B73] whitespace-nowrap">{farmer.district}</td>
                  <td className="py-3 pr-4 text-[#737B73] whitespace-nowrap">{farmer.village}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{farmer.cropType}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{farmer.cultivationArea}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">
                    <Badge
                      tone={
                        farmer.applicationStatus === 'Approved'
                          ? 'success'
                          : farmer.applicationStatus === 'Rejected'
                          ? 'error'
                          : 'warning'
                      }
                    >
                      {farmer.applicationStatus}
                    </Badge>
                  </td>
                  <td className="py-3 whitespace-nowrap">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedFarmerId(farmer.id);
                        setActiveTab('personal');
                      }}
                    >
                      Profile
                    </Button>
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