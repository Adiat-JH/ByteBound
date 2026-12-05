import React, { useState } from 'react';
import { Card, Badge, Button } from '../ui';
import { formatBDT } from '../../utils/format';
import {
  INDICATIVE_MARKET_PRICES,
  ORDER_TIMELINE_STAGES,
  type BuyerOrderRecord,
  type BuyerProfileRecord,
} from '../../data/buyerMockData';

interface BuyerOrdersViewProps {
  orders: BuyerOrderRecord[];
  lang: 'en' | 'bn';
}

export const BuyerOrdersView: React.FC<BuyerOrdersViewProps> = ({ orders, lang }) => {
  const isBn = lang === 'bn';
  const [selectedId, setSelectedId] = useState<string>(orders[0]?.orderId ?? '');
  const activeOrder = orders.find((o) => o.orderId === selectedId) ?? orders[0] ?? null;
  const activeStageIdx = activeOrder
    ? Math.max(0, ORDER_TIMELINE_STAGES.indexOf(activeOrder.status))
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className={`text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? 'আমার অর্ডারসমূহ (ডেমো)' : 'My Orders (Demo)'}
          </h1>
          <p className={`text-sm text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn
              ? 'সব অর্ডার ও অগ্রিম হিসাব শুধুমাত্র ডেমো প্রদর্শনের জন্য।'
              : 'All buyer orders and advance payment statuses are simulated demo records.'}
          </p>
        </div>
        <Badge tone="warning" lang={lang}>
          {isBn ? 'ডেমো অর্ডার ট্র্যাকার' : 'Simulated Orders'}
        </Badge>
      </div>

      <Card padding="md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm font-en">
            <thead>
              <tr className="border-b border-[#E6E9E3] text-[#737B73] text-xs">
                <th className="py-2.5 pr-4 font-semibold">Order ID</th>
                <th className="py-2.5 pr-4 font-semibold">Crop</th>
                <th className="py-2.5 pr-4 font-semibold">Farmer</th>
                <th className="py-2.5 pr-4 font-semibold">Qty</th>
                <th className="py-2.5 pr-4 font-semibold">Total</th>
                <th className="py-2.5 pr-4 font-semibold">Advance</th>
                <th className="py-2.5 pr-4 font-semibold">Delivery</th>
                <th className="py-2.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((ord) => (
                <tr
                  key={ord.orderId}
                  onClick={() => setSelectedId(ord.orderId)}
                  className={[
                    'border-b border-[#E6E9E3] last:border-none cursor-pointer',
                    activeOrder?.orderId === ord.orderId ? 'bg-[#EAF2EB]/50' : 'hover:bg-[#F8F8F3]',
                  ].join(' ')}
                >
                  <td className="py-3 pr-4 font-semibold whitespace-nowrap">{ord.orderId}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{ord.cropNameEn}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{ord.farmerNameEn}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{ord.quantityKg} kg</td>
                  <td className="py-3 pr-4 font-bold text-[#245C42] whitespace-nowrap">
                    {formatBDT(ord.totalValueBDT, 'en')}
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap">
                    {ord.advancePaidSimulated ? 'Simulated Paid' : 'Advance Pending'}
                  </td>
                  <td className="py-3 pr-4 text-[#737B73] whitespace-nowrap">{ord.deliveryDate}</td>
                  <td className="py-3 whitespace-nowrap">
                    <Badge tone="soft-green">{ord.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {activeOrder && (
        <Card padding="lg" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#252B26] font-en">
              Order Timeline — {activeOrder.orderId}
            </h2>
            <Badge tone="success">{activeOrder.status}</Badge>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-xs font-en">
            {ORDER_TIMELINE_STAGES.map((stage, idx) => (
              <div
                key={stage}
                className={[
                  'p-2.5 rounded-[8px] border',
                  idx <= activeStageIdx
                    ? 'bg-[#EAF2EB] border-[#43845C] text-[#245C42] font-semibold'
                    : 'bg-[#F8F8F3] border-[#E6E9E3] text-[#737B73]',
                ].join(' ')}
              >
                {stage}
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

interface HowItWorksViewProps {
  lang: 'en' | 'bn';
}

export const HowItWorksView: React.FC<HowItWorksViewProps> = ({ lang }) => {
  const isBn = lang === 'bn';

  return (
    <div className="space-y-6">
      <Card padding="lg" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h1 className={`text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? 'কীভাবে কাজ করে (ডেমো ধারণা)' : 'How It Works (Demo Concept)'}
          </h1>
          <Badge tone="warning" lang={lang}>
            {isBn ? 'নমুনা তথ্য' : 'Illustrative Demo Only'}
          </Badge>
        </div>
        <p className={`text-sm text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn
            ? 'ক্রেতা সরাসরি কৃষকের ফসলের তালিকা থেকে চাহিদা জানায় এবং ব্যাংক-সমন্বিত নমুনা অগ্রিম কাঠামো বোঝে। সব হিসাব ডেমো।'
            : 'Buyers explore crop listings from smallholder farmers, simulate an advance structure, and review indicative sample prices. All figures are illustrative demo estimates only.'}
        </p>
      </Card>

      <Card padding="md">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className={`text-lg font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? 'নমুনা বাজার দর তুলনা (ডেমো)' : 'Indicative Sample Price Comparison (Demo Only)'}
          </h2>
          <Badge tone="soft-green" lang="en">Sample Estimates</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm font-en">
            <thead>
              <tr className="border-b border-[#E6E9E3] text-[#737B73] text-xs">
                <th className="py-2.5 pr-4 font-semibold">Crop</th>
                <th className="py-2.5 pr-4 font-semibold">Sample Wholesale Estimate</th>
                <th className="py-2.5 pr-4 font-semibold">Marketplace Demo Price</th>
                <th className="py-2.5 font-semibold">Disclaimer</th>
              </tr>
            </thead>
            <tbody>
              {INDICATIVE_MARKET_PRICES.map((row) => (
                <tr key={row.cropEn} className="border-b border-[#E6E9E3] last:border-none">
                  <td className="py-3 pr-4 font-semibold">{isBn ? row.cropBn : row.cropEn}</td>
                  <td className="py-3 pr-4">{formatBDT(row.sampleWholesaleEstimateBDT, 'en')}/kg</td>
                  <td className="py-3 pr-4 text-[#245C42] font-bold">
                    {formatBDT(row.marketplaceDemoPriceBDT, 'en')}/kg
                  </td>
                  <td className="py-3 text-xs text-[#737B73]">{isBn ? row.noteBn : row.noteEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

interface BuyerProfileViewProps {
  profile: BuyerProfileRecord;
  lang: 'en' | 'bn';
  onSaveProfile: (updated: BuyerProfileRecord) => void;
}

export const BuyerProfileView: React.FC<BuyerProfileViewProps> = ({
  profile,
  lang,
  onSaveProfile,
}) => {
  const isBn = lang === 'bn';
  const [businessName, setBusinessName] = useState<string>(profile.businessName);
  const [contactPerson, setContactPerson] = useState<string>(profile.contactPerson);
  const [sourcingDistricts, setSourcingDistricts] = useState<string>(profile.sourcingDistricts);
  const [savedMsg, setSavedMsg] = useState<string>('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      businessName: businessName.trim() || profile.businessName,
      contactPerson: contactPerson.trim() || profile.contactPerson,
      sourcingDistricts: sourcingDistricts.trim() || profile.sourcingDistricts,
    });
    setSavedMsg(isBn ? 'ক্রেতা প্রোফাইল সংরক্ষিত হয়েছে (ডেমো)।' : 'Buyer demo profile saved locally.');
  };

  return (
    <Card padding="lg" className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h1 className={`text-xl sm:text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn ? 'ক্রেতা প্রোফাইল (ডেমো)' : 'Buyer Profile (Demo)'}
        </h1>
        <Badge tone="warning" lang={lang}>Demo Profile</Badge>
      </div>

      {savedMsg && (
        <p className="text-sm font-medium text-[#245C42] bg-[#EAF2EB] p-2.5 rounded-[8px]">
          {savedMsg}
        </p>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-en">
        <div>
          <label className="block text-xs font-medium mb-1">Business / Organization Name (Demo)</label>
          <input
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Contact Name</label>
          <input
            type="text"
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium mb-1">Preferred Sourcing Districts</label>
          <input
            type="text"
            value={sourcingDistricts}
            onChange={(e) => setSourcingDistricts(e.target.value)}
            className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white"
          />
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" variant="primary" size="md" lang={lang}>
            <span>{isBn ? 'সংরক্ষণ করুন' : 'Save Buyer Profile'}</span>
          </Button>
        </div>
      </form>
    </Card>
  );
};