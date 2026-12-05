import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Languages } from 'lucide-react';
import { BrandLogo, Footer } from '../../components/common';
import { PortalSwitcherBar } from '../../components/common/PortalSwitcherBar';
import { Badge, Card, Button } from '../../components/ui';
import { CropListingCard } from '../../components/buyer';
import { formatBDT } from '../../utils/format';
import {
  createInitialDemoState,
  loadSharedDemoState,
  saveSharedDemoState,
  type SharedBuyerOrder,
  type SharedCropListing,
  type SharedDemoState,
} from '../../data/sharedDemoStore';

export const BuyerPlaceholderPage: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [viewMode, setViewMode] = useState<'market' | 'orders'>('market');
  const [demoState, setDemoState] = useState<SharedDemoState>(() => loadSharedDemoState());
  const [selectedCropId, setSelectedCropId] = useState<string>(demoState.crops[0]?.id ?? '');
  const [qtyInput, setQtyInput] = useState<string>('1000');
  const [advancePercent, setAdvancePercent] = useState<number>(20);
  const [buyerName, setBuyerName] = useState<string>('Padma Agro Demo Buyer');
  const [deliveryLocation, setDeliveryLocation] = useState<string>('Bogura Hub (Demo)');
  const [feedback, setFeedback] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    saveSharedDemoState(demoState);
  }, [demoState]);

  const handleResetDemo = () => {
    const fresh = createInitialDemoState();
    saveSharedDemoState(fresh);
    setDemoState(fresh);
    setSelectedCropId(fresh.crops[0]?.id ?? '');
    setFeedback('Demo state reset to initial sample data.');
  };

  const isBn = lang === 'bn';
  const activeCrop: SharedCropListing | undefined =
    demoState.crops.find((c) => c.id === selectedCropId) ?? demoState.crops[0];

  const qtyNum = Number(qtyInput) || 0;
  const pricePerKg = activeCrop?.pricePerKgBDT ?? 42;
  const totalOrderValue = qtyNum * pricePerKg;
  const advanceAmount = Math.round((totalOrderValue * advancePercent) / 100);
  const remainingAmount = Math.max(0, totalOrderValue - advanceAmount);

  const handlePlaceDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setFeedback('');

    if (!activeCrop) return;
    if (Number.isNaN(qtyNum) || qtyNum <= 0) {
      setErrorMsg('Enter a positive order quantity in kg.');
      return;
    }
    if (qtyNum > activeCrop.availableQuantityKg) {
      setErrorMsg(`Requested quantity (${qtyNum} kg) exceeds available stock (${activeCrop.availableQuantityKg} kg).`);
      return;
    }

    const orderId = `STS-ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: SharedBuyerOrder = {
      orderId,
      cropId: activeCrop.id,
      farmerId: activeCrop.farmerId,
      cropNameBn: activeCrop.cropNameBn,
      cropNameEn: activeCrop.cropNameEn,
      farmerNameBn: activeCrop.farmerNameBn,
      farmerNameEn: activeCrop.farmerNameEn,
      districtBn: activeCrop.districtBn,
      districtEn: activeCrop.districtEn,
      quantityKg: qtyNum,
      pricePerKgBDT: pricePerKg,
      totalValueBDT: totalOrderValue,
      advancePercent,
      advanceAmountBDT: advanceAmount,
      remainingAmountBDT: remainingAmount,
      advanceConfirmed: true,
      orderDate: new Date().toISOString().slice(0, 10),
      deliveryDate: '2026-12-30',
      status: 'Order Confirmed',
      buyerName: buyerName.trim() || 'Demo Buyer',
      buyerMobile: '017XX-XXX550',
      deliveryLocation: deliveryLocation.trim() || 'Demo Hub',
      instructions: 'Simulated demo order & advance — no real payment.',
    };

    setDemoState((prev) => ({
      ...prev,
      crops: prev.crops.map((c) =>
        c.id === activeCrop.id
          ? { ...c, availableQuantityKg: Math.max(0, c.availableQuantityKg - qtyNum) }
          : c
      ),
      orders: [newOrder, ...prev.orders],
      transactions: [
        {
          txId: `SIM-TX-${Math.floor(1000 + Math.random() * 9000)}`,
          relatedId: orderId,
          counterparty: `${newOrder.buyerName} → ${newOrder.farmerNameEn}`,
          type: 'Buyer Advance',
          amountBDT: advanceAmount,
          date: newOrder.orderDate,
          status: 'Simulated Completed',
          note: `Simulated ${advancePercent}% buyer advance on ${orderId} — no real transfer`,
        },
        ...prev.transactions,
      ],
      notifications: [
        {
          id: `N-${Date.now()}`,
          titleBn: `নতুন ক্রেতা অর্ডার (${orderId}) ও অগ্রিম নিশ্চিত হয়েছে (ডেমো)।`,
          titleEn: `Buyer placed & confirmed demo order (${orderId}) with ${advancePercent}% simulated advance.`,
          detailBn: `${activeCrop.cropNameBn} — ${qtyNum} kg (${formatBDT(totalOrderValue, 'bn')})`,
          detailEn: `${activeCrop.cropNameEn} — ${qtyNum} kg (${formatBDT(totalOrderValue, 'en')})`,
          read: false,
        },
        ...prev.notifications,
      ],
      activityHistory: [
        `Buyer order ${orderId} placed for ${qtyNum} kg ${activeCrop.cropNameEn} (Demo).`,
        ...prev.activityHistory,
      ],
    }));

    setFeedback(`Demo order ${orderId} placed & simulated advance recorded (no real payment).`);
  };

  const handleConfirmDeliveryReceipt = (orderId: string) => {
    setDemoState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.orderId === orderId && o.status === 'Ready for Delivery'
          ? { ...o, status: 'Completed' }
          : o
      ),
      notifications: [
        {
          id: `N-${Date.now()}`,
          titleBn: `অর্ডার ${orderId} ডেলিভারি ও সম্পন্ন হয়েছে (ডেমো)।`,
          titleEn: `Order ${orderId} delivery confirmed and completed (Demo).`,
          detailBn: 'চূড়ান্ত সমন্বয় হিসাব হালনাগাদ হয়েছে।',
          detailEn: 'Settlement breakdown reflects latest demo order data.',
          read: false,
        },
        ...prev.notifications,
      ],
    }));
    setFeedback(`Order ${orderId} marked Completed after simulated delivery confirmation.`);
  };

  return (
    <div
      className={[
        'min-h-screen flex flex-col bg-[#F8F8F3] text-[#252B26]',
        isBn ? 'font-bn' : 'font-en',
      ].join(' ')}
    >
      <header className="bg-white border-b border-[#E6E9E3] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Link to="/" className="focus:outline-none">
              <BrandLogo lang={lang} />
            </Link>
            <Badge tone="soft-green" className="hidden sm:inline-flex">
              Buyer Portal
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'market' ? 'primary' : 'outline'}
              size="sm"
              lang={lang}
              onClick={() => setViewMode('market')}
            >
              {isBn ? 'মার্কেটপ্লেস' : 'Marketplace'}
            </Button>
            <Button
              variant={viewMode === 'orders' ? 'primary' : 'outline'}
              size="sm"
              lang={lang}
              onClick={() => setViewMode('orders')}
            >
              {isBn ? 'আমার অর্ডার' : 'My Orders'} ({demoState.orders.length})
            </Button>
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
              className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-[8px] border border-[#CFE0D2] bg-[#EAF2EB] text-[#245C42] text-xs font-semibold cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isBn ? 'EN' : 'বাংলা'}</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-[8px] border border-[#E6E9E3] bg-[#F8F8F3] text-xs font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isBn ? 'হোম' : 'Home'}</span>
            </Link>
          </div>
        </div>
      </header>

      <PortalSwitcherBar lang={lang} onResetDemo={handleResetDemo} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {feedback && (
          <div className="p-3 rounded-[10px] bg-[#EAF2EB] border border-[#CFE0D2] text-xs sm:text-sm font-medium text-[#245C42]">
            {feedback}
          </div>
        )}
        {errorMsg && (
          <div className="p-3 rounded-[10px] bg-[#FDF1F0] border border-[#F2C6C3] text-xs sm:text-sm font-medium text-[#C6534D]">
            {errorMsg}
          </div>
        )}

        {viewMode === 'market' ? (
          <>
            <Card padding="lg" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-2xl sm:text-3xl font-bold">
                  {isBn ? 'তাজা ফসল। সরাসরি কৃষকের কাছ থেকে।' : 'Fresh crops. Direct from farmers.'}
                </h1>
                <Badge tone="warning" lang={lang}>
                  {isBn ? 'ডেমো মার্কেটপ্লেস' : 'Illustrative Demo Data'}
                </Badge>
              </div>
              <p className="text-sm text-[#737B73]">
                {isBn
                  ? 'কৃষক পোর্টালের ফসলের তালিকা ও অর্ডার এখন শেয়ার্ড ডেমো স্টেটে সংযুক্ত।'
                  : 'Connected to shared Farmer & Bank demo data. All orders and advances are simulated.'}
              </p>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {demoState.crops.map((crop) => (
                <CropListingCard
                  key={crop.id}
                  lang={lang}
                  onViewDetails={(id) => {
                    setSelectedCropId(id);
                    setQtyInput(String(Math.min(crop.availableQuantityKg, 500)));
                  }}
                  crop={{
                    id: crop.id,
                    cropNameEn: crop.cropNameEn,
                    cropNameBn: crop.cropNameBn,
                    category: crop.category,
                    farmerNameEn: crop.farmerNameEn,
                    farmerNameBn: crop.farmerNameBn,
                    villageEn: crop.villageEn,
                    villageBn: crop.villageBn,
                    districtEn: crop.districtEn,
                    districtBn: crop.districtBn,
                    cultivationAreaEn: `${crop.areaBigha} Bigha`,
                    cultivationAreaBn: `${crop.areaBigha} বিঘা`,
                    availableQuantityKg: crop.availableQuantityKg,
                    minOrderQuantityKg: crop.minOrderQuantityKg,
                    pricePerKgBDT: crop.pricePerKgBDT,
                    expectedHarvestEn: crop.expectedHarvestEn,
                    expectedHarvestBn: crop.expectedHarvestBn,
                    harvestSortRank: crop.harvestSortRank,
                    addedOrder: crop.addedOrder,
                    availabilityStatusEn:
                      crop.availableQuantityKg > 0 ? 'Available (Demo)' : 'Reserved (Demo)',
                    availabilityStatusBn:
                      crop.availableQuantityKg > 0 ? 'উপলব্ধ (ডেমো)' : 'সংরক্ষিত (ডেমো)',
                    descriptionEn: crop.farmerDescription,
                    descriptionBn: crop.farmerDescription,
                    imageUrl: crop.imageUrl,
                    farmerSummaryEn: `${crop.farmerNameEn} — ${crop.villageEn}, ${crop.districtEn} (Demo)`,
                    farmerSummaryBn: `${crop.farmerNameBn} — ${crop.villageBn}, ${crop.districtBn} (ডেমো)`,
                  }}
                />
              ))}
            </div>

            {activeCrop && (
              <Card padding="lg" className="space-y-4">
                <h2 className="text-lg font-bold">
                  Place Demo Order — {activeCrop.cropNameEn} ({activeCrop.availableQuantityKg} kg available)
                </h2>
                <form onSubmit={handlePlaceDemoOrder} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                  <div>
                    <label className="block text-xs mb-1">Quantity (kg)</label>
                    <input type="number" value={qtyInput} onChange={(e) => setQtyInput(e.target.value)} className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Simulated Advance %</label>
                    <select value={advancePercent} onChange={(e) => setAdvancePercent(Number(e.target.value))} className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white">
                      <option value={10}>10%</option>
                      <option value={20}>20%</option>
                      <option value={30}>30%</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Buyer Name (Demo)</label>
                    <input value={buyerName} onChange={(e) => setBuyerName(e.target.value)} className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs mb-1">Delivery Location</label>
                    <input value={deliveryLocation} onChange={(e) => setDeliveryLocation(e.target.value)} className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white" />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-4 p-3 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] text-xs space-y-1">
                    <p>
                      Total Order Value: <strong>{formatBDT(totalOrderValue, 'en')}</strong> · Simulated Advance ({advancePercent}%): <strong>{formatBDT(advanceAmount, 'en')}</strong> · Remaining: <strong>{formatBDT(remainingAmount, 'en')}</strong>
                    </p>
                  </div>
                  <div className="sm:col-span-2 lg:col-span-4">
                    <Button type="submit" variant="primary" size="md" lang={lang}>
                      {isBn ? 'ডেমো অর্ডার ও অগ্রিম নিশ্চিত করুন' : 'Confirm Demo Order & Advance'}
                    </Button>
                  </div>
                </form>
              </Card>
            )}
          </>
        ) : (
          <Card padding="lg" className="space-y-4">
            <h1 className="text-xl sm:text-2xl font-bold">
              {isBn ? 'আমার অর্ডার ও ডেলিভারি নিশ্চিতকরণ (ডেমো)' : 'My Orders & Delivery Confirmation (Demo)'}
            </h1>
            {demoState.orders.map((ord) => (
              <div key={ord.orderId} className="p-4 rounded-[12px] bg-[#F8F8F3] border border-[#E6E9E3] flex flex-wrap items-center justify-between gap-3 text-sm">
                <div>
                  <p className="font-bold">
                    {ord.orderId} — {ord.cropNameEn} ({ord.quantityKg} kg · {formatBDT(ord.totalValueBDT, 'en')})
                  </p>
                  <p className="text-xs text-[#737B73]">
                    Farmer: {ord.farmerNameEn} · Advance: {formatBDT(ord.advanceAmountBDT, 'en')} · Status: {ord.status}
                  </p>
                </div>
                {ord.status === 'Ready for Delivery' && (
                  <Button variant="primary" size="sm" onClick={() => handleConfirmDeliveryReceipt(ord.orderId)}>
                    Confirm Delivery Receipt (Demo)
                  </Button>
                )}
              </div>
            ))}
          </Card>
        )}
      </main>

      
      <Footer lang={lang} />
    </div>
  );
};