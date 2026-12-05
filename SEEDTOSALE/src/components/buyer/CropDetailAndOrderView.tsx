import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import { formatBDT } from '../../utils/format';
import type {
  BuyerOrderRecord,
  BuyerProfileRecord,
  MarketplaceCropListing,
} from '../../data/buyerMockData';

interface CropDetailAndOrderViewProps {
  crop: MarketplaceCropListing;
  lang: 'en' | 'bn';
  buyerProfile: BuyerProfileRecord;
  onBackToBrowse: () => void;
  onCreateOrder: (order: BuyerOrderRecord) => void;
  onOpenMyOrders: () => void;
}

export const CropDetailAndOrderView: React.FC<CropDetailAndOrderViewProps> = ({
  crop,
  lang,
  buyerProfile,
  onBackToBrowse,
  onCreateOrder,
  onOpenMyOrders,
}) => {
  const isBn = lang === 'bn';
  const [step, setStep] = useState<number>(1);
  const [quantityKg, setQuantityKg] = useState<string>(String(crop.minOrderQuantityKg));
  const [advancePercent, setAdvancePercent] = useState<number>(
    buyerProfile.defaultAdvancePercent || 20
  );
  const [simulateAdvanceNow, setSimulateAdvanceNow] = useState<boolean>(true);

  const [buyerName, setBuyerName] = useState<string>(buyerProfile.businessName);
  const [buyerMobile, setBuyerMobile] = useState<string>(buyerProfile.mobileMasked);
  const [deliveryLocation, setDeliveryLocation] = useState<string>(
    `${crop.districtEn} Collection Hub (Demo)`
  );
  const [deliveryDate, setDeliveryDate] = useState<string>('2026-12-30');
  const [instructions, setInstructions] = useState<string>('Illustrative demo order — no real funds.');

  const [errorMsg, setErrorMsg] = useState<string>('');
  const [placedOrder, setPlacedOrder] = useState<BuyerOrderRecord | null>(null);

  const qtyNum = Number(quantityKg) || 0;
  const totalValueBDT = qtyNum * crop.pricePerKgBDT;
  const advanceAmountBDT = Math.round((totalValueBDT * advancePercent) / 100);
  const remainingAmountBDT = Math.max(0, totalValueBDT - advanceAmountBDT);

  const validateOrder = (): boolean => {
    setErrorMsg('');
    if (
      Number.isNaN(qtyNum) ||
      qtyNum < crop.minOrderQuantityKg ||
      qtyNum > crop.availableQuantityKg
    ) {
      setErrorMsg(
        isBn
          ? `পরিমাণ অবশ্যই ${crop.minOrderQuantityKg} কেজি থেকে ${crop.availableQuantityKg} কেজির মধ্যে হতে হবে।`
          : `Quantity must be between ${crop.minOrderQuantityKg} kg and ${crop.availableQuantityKg} kg.`
      );
      return false;
    }
    if (!buyerName.trim() || !buyerMobile.trim() || !deliveryLocation.trim() || !deliveryDate.trim()) {
      setErrorMsg(
        isBn
          ? 'ক্রেতার নাম, মোবাইল, সরবরাহের স্থান এবং তারিখ পূরণ করুন।'
          : 'Please complete buyer name, mobile, delivery location, and delivery date.'
      );
      return false;
    }
    return true;
  };

  const handleConfirmOrder = () => {
    if (!validateOrder()) return;
    const codeNum = Math.floor(1000 + Math.random() * 9000);
    const created: BuyerOrderRecord = {
      orderId: `STS-ORD-${codeNum}`,
      cropId: crop.id,
      cropNameEn: crop.cropNameEn,
      cropNameBn: crop.cropNameBn,
      farmerNameEn: crop.farmerNameEn,
      farmerNameBn: crop.farmerNameBn,
      districtEn: crop.districtEn,
      districtBn: crop.districtBn,
      quantityKg: qtyNum,
      pricePerKgBDT: crop.pricePerKgBDT,
      totalValueBDT,
      advancePercent,
      advanceAmountBDT,
      remainingAmountBDT,
      advancePaidSimulated: simulateAdvanceNow,
      orderDate: new Date().toISOString().slice(0, 10),
      deliveryDate,
      status: simulateAdvanceNow ? 'Order Confirmed' : 'Advance Pending',
      buyerName: buyerName.trim(),
      buyerMobile: buyerMobile.trim(),
      deliveryLocation: deliveryLocation.trim(),
      instructions: instructions.trim(),
    };
    onCreateOrder(created);
    setPlacedOrder(created);
  };

  if (placedOrder) {
    return (
      <div className="space-y-6">
        <Card padding="lg" className="space-y-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-7 h-7 text-[#43845C] shrink-0" aria-hidden="true" />
            <div>
              <h1 className={`text-xl sm:text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn
                  ? 'আপনার ডেমো অর্ডার সফলভাবে সম্পন্ন হয়েছে।'
                  : 'Your order has been placed successfully.'}
              </h1>
              <p className={`text-xs sm:text-sm text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn
                  ? 'এটি শুধুমাত্র ফ্রন্টএন্ড ডেমো সিমুলেশন; কোনো বাস্তব ক্রয় বা টাকা লেনদেন হয়নি।'
                  : 'Simulated frontend demo order only; no real purchase, payment gateway, or funds transfer occurred.'}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm p-4 rounded-[10px] bg-[#EAF2EB]/70 border border-[#CFE0D2]">
            <div>
              <dt className="text-xs text-[#737B73] font-en">Demo Order ID</dt>
              <dd className="font-bold text-[#252B26] font-en">{placedOrder.orderId}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#737B73] font-en">Order Status</dt>
              <dd className="font-bold text-[#245C42] font-en">{placedOrder.status}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#737B73] font-en">Selected Crop & Quantity</dt>
              <dd className="font-semibold font-bn">
                {placedOrder.cropNameBn} — {placedOrder.quantityKg} kg
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#737B73] font-en">Estimated Total Value (Demo)</dt>
              <dd className="font-bold text-[#245C42] font-bn">
                {formatBDT(placedOrder.totalValueBDT, 'bn')}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#737B73] font-en">Buyer</dt>
              <dd className="font-medium font-en">{placedOrder.buyerName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#737B73] font-en">Simulated Advance</dt>
              <dd className="font-medium font-bn">
                {formatBDT(placedOrder.advanceAmountBDT, 'bn')} ({placedOrder.advancePercent}%)
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="md" lang={lang} onClick={onOpenMyOrders}>
              {isBn ? 'আমার অর্ডার দেখুন' : 'Go to My Orders'}
            </Button>
            <Button variant="outline" size="md" lang={lang} onClick={onBackToBrowse}>
              {isBn ? 'আরও ফসল দেখুন' : 'Back to Browse Crops'}
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="outline" size="sm" lang={lang} onClick={onBackToBrowse}>
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{isBn ? 'তালিকায় ফিরুন' : 'Back to Listings'}</span>
        </Button>
        <Badge tone="warning" lang={lang}>
          {isBn ? 'ডেমো অর্ডার সিমুলেশন' : 'Demo Order Simulation'}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Crop & Farmer Transparency */}
        <div className="lg:col-span-6 space-y-5">
          <Card padding="md" className="space-y-4">
            <div className="aspect-[16/10] w-full rounded-[10px] overflow-hidden bg-[#EAF2EB] border border-[#E6E9E3]">
              <img
                src={crop.imageUrl}
                alt={isBn ? crop.cropNameBn : crop.cropNameEn}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <h1 className={`text-xl sm:text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? crop.cropNameBn : crop.cropNameEn}
              </h1>
              <Badge tone="soft-green" lang="en">{crop.category}</Badge>
            </div>

            <p className={`text-sm text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? crop.descriptionBn : crop.descriptionEn}
            </p>

            <dl className="grid grid-cols-2 gap-3 text-sm pt-2 border-t border-[#E6E9E3]">
              <div>
                <dt className="text-xs text-[#737B73] font-en">Price per kg (Demo)</dt>
                <dd className="font-bold text-[#245C42] font-bn">
                  {formatBDT(crop.pricePerKgBDT, 'bn')}/kg
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#737B73] font-en">Available Stock</dt>
                <dd className="font-semibold font-en">{crop.availableQuantityKg} kg</dd>
              </div>
              <div>
                <dt className="text-xs text-[#737B73] font-en">Min Order Qty</dt>
                <dd className="font-semibold font-en">{crop.minOrderQuantityKg} kg</dd>
              </div>
              <div>
                <dt className="text-xs text-[#737B73] font-en">Expected Harvest</dt>
                <dd className="font-semibold font-bn">
                  {isBn ? crop.expectedHarvestBn : crop.expectedHarvestEn}
                </dd>
              </div>
            </dl>
          </Card>

          <Card padding="md" className="space-y-2">
            <h2 className="text-base font-bold text-[#252B26] font-en">
              Farmer Transparency Summary (Demo)
            </h2>
            <p className="text-sm font-semibold text-[#245C42] font-bn">
              {crop.farmerNameBn} ({crop.farmerNameEn})
            </p>
            <p className="text-xs text-[#737B73] font-bn">
              গ্রাম ও জেলা: {crop.villageBn}, {crop.districtBn} · চাষের জমি: {crop.cultivationAreaBn}
            </p>
            <p className="text-xs text-[#252B26] font-en">{crop.farmerSummaryEn}</p>
          </Card>
        </div>

        {/* Right: 6-Step Buyer Order & Advance Simulation */}
        <div className="lg:col-span-6">
          <Card padding="lg" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#252B26] font-en">
                Buyer Order Flow — Step {step} of 6
              </h2>
              <Badge tone="soft-green" lang="en">Demo Only</Badge>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-[10px] bg-[#FDF1F0] border border-[#F2C6C3] text-xs sm:text-sm text-[#C6534D]">
                {errorMsg}
              </div>
            )}

            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-semibold text-[#252B26] mb-1 font-en">
                  1–2. Selected Crop & Required Quantity (kg)
                </label>
                <input
                  type="number"
                  min={crop.minOrderQuantityKg}
                  max={crop.availableQuantityKg}
                  value={quantityKg}
                  onChange={(e) => {
                    setQuantityKg(e.target.value);
                    setStep(2);
                  }}
                  className="w-full min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-en"
                />
              </div>

              <div className="p-3.5 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3] space-y-1">
                <p className="text-xs font-semibold text-[#737B73] font-en">
                  3. Dynamic Price & Advance Payment Simulation (Demo)
                </p>
                <p className="text-sm font-bold text-[#245C42] font-bn">
                  মোট আনুমানিক মূল্য: {formatBDT(totalValueBDT, 'bn')} ({qtyNum} kg × {formatBDT(crop.pricePerKgBDT, 'bn')})
                </p>

                <div className="flex items-center gap-3 pt-2">
                  <label className="text-xs text-[#737B73] font-en">Advance %:</label>
                  <select
                    value={advancePercent}
                    onChange={(e) => setAdvancePercent(Number(e.target.value))}
                    className="px-2.5 py-1 rounded-[8px] border border-[#E6E9E3] bg-white text-xs font-en"
                  >
                    <option value={10}>10%</option>
                    <option value={20}>20%</option>
                    <option value={30}>30%</option>
                  </select>
                </div>

                <p className="text-xs text-[#252B26] font-bn pt-1">
                  অগ্রিম ({advancePercent}%): <strong>{formatBDT(advanceAmountBDT, 'bn')}</strong> · অবশিষ্ট: <strong>{formatBDT(remainingAmountBDT, 'bn')}</strong>
                </p>

                <label className="inline-flex items-center gap-2 text-xs text-[#245C42] pt-1 cursor-pointer font-en">
                  <input
                    type="checkbox"
                    checked={simulateAdvanceNow}
                    onChange={(e) => setSimulateAdvanceNow(e.target.checked)}
                  />
                  <span>Simulate advance confirmation in demo (no real payment)</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1 font-en">4. Buyer / Business Name</label>
                  <input
                    type="text"
                    value={buyerName}
                    onChange={(e) => {
                      setBuyerName(e.target.value);
                      setStep(4);
                    }}
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1 font-en">Mobile Number</label>
                  <input
                    type="text"
                    value={buyerMobile}
                    onChange={(e) => setBuyerMobile(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1 font-en">Delivery Location</label>
                  <input
                    type="text"
                    value={deliveryLocation}
                    onChange={(e) => setDeliveryLocation(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1 font-en">Required Delivery Date</label>
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1 font-en">5. Additional Instructions</label>
                <input
                  type="text"
                  value={instructions}
                  onChange={(e) => {
                    setInstructions(e.target.value);
                    setStep(5);
                  }}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm"
                />
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                lang={lang}
                fullWidth
                onClick={() => {
                  setStep(6);
                  handleConfirmOrder();
                }}
              >
                <span>{isBn ? '৬. ডেমো অর্ডার নিশ্চিত করুন' : '6. Confirm Demo Order'}</span>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};