import React, { useState } from 'react';
import { Sprout, Camera } from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import type { CropRecord, VerificationState } from '../../data/farmerMockData';

interface MyCropsViewProps {
  lang: 'bn' | 'en';
  crops: CropRecord[];
  onAddCrop: (crop: CropRecord) => void;
  onUpdateCropVerification: (
    cropId: string,
    noteBn: string,
    photoPreview?: string
  ) => void;
}

export const MyCropsView: React.FC<MyCropsViewProps> = ({
  lang,
  crops,
  onAddCrop,
  onUpdateCropVerification,
}) => {
  const isBn = lang === 'bn';

  const [newCropName, setNewCropName] = useState<string>('ভুট্টা');
  const [newArea, setNewArea] = useState<string>('1.5');
  const [plantingDate, setPlantingDate] = useState<string>('2026-11-10');
  const [harvestLabel, setHarvestLabel] = useState<string>('৫০ দিন পর');
  const [expectedQty, setExpectedQty] = useState<string>('750');
  const [newCropPhoto, setNewCropPhoto] = useState<string>('');
  const [cropError, setCropError] = useState<string>('');

  const [selectedCropId, setSelectedCropId] = useState<string>(crops[0]?.id ?? 'crop-1');
  const [updateNote, setUpdateNote] = useState<string>('');
  const [updatePhoto, setUpdatePhoto] = useState<string>('');
  const [updateFeedback, setUpdateFeedback] = useState<string>('');

  const handleNewCropFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setNewCropPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setUpdatePhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateCrop = (e: React.FormEvent) => {
    e.preventDefault();
    setCropError('');
    const areaNum = Number(newArea);
    const qtyNum = Number(expectedQty);
    if (!newCropName.trim() || Number.isNaN(areaNum) || areaNum <= 0 || Number.isNaN(qtyNum) || qtyNum <= 0) {
      setCropError(
        isBn
          ? 'ফসলের নাম, সঠিক জমির পরিমাণ ও সম্ভাব্য পরিমাণ দিন।'
          : 'Enter crop name, valid area, and expected quantity.'
      );
      return;
    }
    const created: CropRecord = {
      id: `crop-${Date.now()}`,
      cropNameBn: newCropName.trim(),
      cropNameEn: newCropName.trim(),
      areaBigha: areaNum,
      plantingDate,
      expectedHarvestLabelBn: harvestLabel.trim() || '৩৫ দিন পর',
      expectedHarvestLabelEn: harvestLabel.trim() || 'In 35 days',
      expectedQuantityKg: qtyNum,
      growthStatusBn: 'প্রাথমিক বৃদ্ধি',
      growthStatusEn: 'Early Growth',
      verificationStatus: 'অপেক্ষমাণ',
      photoPreview: newCropPhoto || undefined,
      lastNoteBn: 'নতুন ফসল যুক্ত করা হয়েছে (ডেমো)',
      lastNoteEn: 'New crop added (Demo)',
    };
    onAddCrop(created);
    setSelectedCropId(created.id);
    setNewCropPhoto('');
  };

  const handleVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUpdateFeedback('');
    if (!selectedCropId) return;
    onUpdateCropVerification(
      selectedCropId,
      updateNote.trim() || 'হালনাগাদ ফসলের তথ্য পাঠানো হয়েছে (ডেমো)',
      updatePhoto || undefined
    );
    setUpdateNote('');
    setUpdatePhoto('');
    setUpdateFeedback(
      isBn
        ? 'হালনাগাদ তথ্য জমা হয়েছে (ডেমো যাচাই অবস্থা হালনাগাদ করা হয়েছে)।'
        : 'Crop update submitted (Demo verification status updated).'
    );
  };

  const verificationTone = (status: VerificationState) => {
    if (status === 'যাচাই সম্পন্ন') return 'success';
    if (status === 'যাচাই চলছে') return 'warning';
    return 'neutral';
  };

  return (
    <div className="space-y-6">
      <Card padding="lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <Sprout className="w-6 h-6 text-[#245C42]" aria-hidden="true" />
            <h1 className={`text-xl sm:text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'আমার ফসল' : 'My Crops'}
            </h1>
          </div>
          <Badge tone="warning" lang={lang}>
            {isBn ? 'ডেমো ফসলের তালিকা' : 'Demo Crop Records'}
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {crops.map((crop) => (
            <div
              key={crop.id}
              className="p-4 rounded-[12px] bg-[#F8F8F3] border border-[#E6E9E3] space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[#252B26] font-bn">
                  {crop.cropNameBn} — {crop.areaBigha} বিঘা
                </h2>
                <Badge tone={verificationTone(crop.verificationStatus)} lang="bn">
                  {crop.verificationStatus}
                </Badge>
              </div>
              <p className="text-sm text-[#252B26] font-bn">
                সম্ভাব্য ফসল কাটা: {crop.expectedHarvestLabelBn} · অবস্থা: {crop.growthStatusBn}
              </p>
              <p className="text-xs text-[#737B73] font-bn">
                রোপণ: {crop.plantingDate} · সম্ভাব্য ফলন: {crop.expectedQuantityKg} কেজি (ডেমো)
              </p>
              <p className="text-xs text-[#737B73] font-bn">{crop.lastNoteBn}</p>
              {crop.photoPreview && (
                <img
                  src={crop.photoPreview}
                  alt={crop.cropNameBn}
                  className="w-full h-32 object-cover rounded-[8px] border border-[#E6E9E3] mt-2"
                />
              )}
            </div>
          ))}
        </div>
      </Card>

      <Card padding="lg">
        <h2 className={`text-lg font-bold text-[#252B26] mb-4 ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn ? 'নতুন ফসল যুক্ত করুন' : 'Add a Crop'}
        </h2>

        {cropError && (
          <p className="mb-3 text-sm text-[#C6534D] font-bn">{cropError}</p>
        )}

        <form onSubmit={handleCreateCrop} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'ফসলের ধরন' : 'Crop Type'}
            </label>
            <select
              value={newCropName}
              onChange={(e) => setNewCropName(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-bn"
            >
              <option value="ধান">ধান</option>
              <option value="আলু">আলু</option>
              <option value="ভুট্টা">ভুট্টা</option>
              <option value="পেঁয়াজ">পেঁয়াজ</option>
              <option value="শাকসবজি">শাকসবজি</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'চাষের জমির পরিমাণ (বিঘা)' : 'Cultivation Area (Bigha)'}
            </label>
            <input
              type="number"
              step="0.5"
              value={newArea}
              onChange={(e) => setNewArea(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-en"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'রোপণের তারিখ' : 'Planting Date'}
            </label>
            <input
              type="date"
              value={plantingDate}
              onChange={(e) => setPlantingDate(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-en"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'সম্ভাব্য ফসল কাটার সময়' : 'Expected Harvest Time'}
            </label>
            <input
              type="text"
              value={harvestLabel}
              onChange={(e) => setHarvestLabel(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-bn"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'সম্ভাব্য পরিমাণ (কেজি)' : 'Expected Quantity (kg)'}
            </label>
            <input
              type="number"
              value={expectedQty}
              onChange={(e) => setExpectedQty(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-en"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'ফসলের ছবি (ডেমো)' : 'Crop Photograph (Demo)'}
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleNewCropFile}
              className="w-full text-xs py-2"
            />
          </div>

          <div className="sm:col-span-2">
            <Button type="submit" variant="primary" size="md" lang={lang}>
              <span>{isBn ? 'ফসল যুক্ত করুন' : 'Add Crop'}</span>
            </Button>
          </div>
        </form>
      </Card>

      <Card padding="lg">
        <div className="flex items-center gap-2 mb-2">
          <Camera className="w-5 h-5 text-[#245C42]" aria-hidden="true" />
          <h2 className={`text-lg font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? 'ফসলের হালনাগাদ ও যাচাই (ডেমো সিমুলেশন)' : 'Crop Update & Verification (Demo Simulation)'}
          </h2>
        </div>
        <p className={`text-xs text-[#737B73] mb-4 ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn
            ? 'দ্রষ্টব্য: এটি শুধুমাত্র ডেমো সিমুলেশন; কোনো আসল জিপিএস বা মাঠপর্যায়ের পরিদর্শন চলছে না।'
            : 'Note: Demo simulation only; no live GPS or real-world inspection is performed.'}
        </p>

        {updateFeedback && (
          <p className="mb-3 text-sm font-medium text-[#43845C] font-bn">{updateFeedback}</p>
        )}

        <form onSubmit={handleVerificationSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? 'নিবন্ধিত ফসল নির্বাচন করুন' : 'Select Registered Crop'}
              </label>
              <select
                value={selectedCropId}
                onChange={(e) => setSelectedCropId(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-bn"
              >
                {crops.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.cropNameBn} ({c.areaBigha} বিঘা) — {c.verificationStatus}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? 'নতুন ছবি নির্বাচন করুন (ডেমো)' : 'Upload Updated Photo (Demo)'}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleUpdateFile}
                className="w-full text-xs py-2"
              />
            </div>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'সংক্ষিপ্ত বিবরণ' : 'Short Description'}
            </label>
            <input
              type="text"
              value={updateNote}
              onChange={(e) => setUpdateNote(e.target.value)}
              placeholder={isBn ? 'যেমন: গাছের অবস্থা ভালো আছে (ডেমো)' : 'e.g., Crop growth looks healthy (Demo)'}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-bn"
            />
          </div>

          <Button type="submit" variant="secondary" size="md" lang={lang}>
            <span>{isBn ? 'হালনাগাদ জমা দিন' : 'Submit Crop Update'}</span>
          </Button>
        </form>
      </Card>
    </div>
  );
};