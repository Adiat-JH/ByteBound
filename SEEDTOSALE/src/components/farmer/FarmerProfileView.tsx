import React, { useState } from 'react';
import { UserCircle2 } from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import type { CropRecord, FarmerProfileData } from '../../data/farmerMockData';

interface FarmerProfileViewProps {
  lang: 'bn' | 'en';
  profile: FarmerProfileData;
  crops: CropRecord[];
  onSaveProfile: (updated: FarmerProfileData) => void;
}

export const FarmerProfileView: React.FC<FarmerProfileViewProps> = ({
  lang,
  profile,
  crops,
  onSaveProfile,
}) => {
  const isBn = lang === 'bn';
  const [nameBn, setNameBn] = useState<string>(profile.nameBn);
  const [mobile, setMobile] = useState<string>(profile.mobile);
  const [villageBn, setVillageBn] = useState<string>(profile.villageBn);
  const [districtBn, setDistrictBn] = useState<string>(profile.districtBn);
  const [landArrangementBn, setLandArrangementBn] = useState<string>(profile.landArrangementBn);
  const [savedMsg, setSavedMsg] = useState<string>('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      nameBn: nameBn.trim() || profile.nameBn,
      mobile: mobile.trim() || profile.mobile,
      villageBn: villageBn.trim() || profile.villageBn,
      districtBn: districtBn.trim() || profile.districtBn,
      landArrangementBn: landArrangementBn.trim() || profile.landArrangementBn,
    });
    setSavedMsg(
      isBn
        ? 'প্রোফাইল তথ্য হালনাগাদ হয়েছে (ডেমো)।'
        : 'Profile updated locally (Demo).'
    );
  };

  return (
    <div className="space-y-6">
      <Card padding="lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <UserCircle2 className="w-6 h-6 text-[#245C42]" aria-hidden="true" />
            <h1 className={`text-xl sm:text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'আমার প্রোফাইল' : 'My Profile'}
            </h1>
          </div>
          <Badge tone="warning" lang={lang}>
            {isBn ? 'ডেমো প্রোফাইল' : 'Demo Profile'}
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-6 p-4 rounded-[10px] bg-[#F8F8F3] border border-[#E6E9E3]">
          <div>
            <span className="text-xs text-[#737B73] font-bn block">এনআইডি (আংশিক ডেমো)</span>
            <span className="font-en font-semibold">{profile.nidMasked}</span>
          </div>
          <div>
            <span className="text-xs text-[#737B73] font-bn block">ব্যাংক / এমএফএস অ্যাকাউন্ট (ডেমো)</span>
            <span className="font-en font-semibold">{profile.accountMasked}</span>
          </div>
          <div className="sm:col-span-2">
            <span className="text-xs text-[#737B73] font-bn block">নিবন্ধিত ফসল</span>
            <span className="font-bn font-semibold">
              {crops.map((c) => `${c.cropNameBn} (${c.areaBigha} বিঘা)`).join(', ')}
            </span>
          </div>
        </div>

        {savedMsg && (
          <p className="mb-3 text-sm font-medium text-[#43845C] font-bn">{savedMsg}</p>
        )}

        <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'কৃষকের নাম' : 'Farmer Name'}
            </label>
            <input
              type="text"
              value={nameBn}
              onChange={(e) => setNameBn(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-bn"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'মোবাইল নম্বর' : 'Mobile Number'}
            </label>
            <input
              type="text"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-en"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'গ্রাম' : 'Village'}
            </label>
            <input
              type="text"
              value={villageBn}
              onChange={(e) => setVillageBn(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-bn"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'জেলা' : 'District'}
            </label>
            <input
              type="text"
              value={districtBn}
              onChange={(e) => setDistrictBn(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-bn"
            />
          </div>

          <div className="sm:col-span-2">
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'চাষের ব্যবস্থা' : 'Farming Arrangement'}
            </label>
            <input
              type="text"
              value={landArrangementBn}
              onChange={(e) => setLandArrangementBn(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-bn"
            />
          </div>

          <div className="sm:col-span-2">
            <Button type="submit" variant="primary" size="md" lang={lang}>
              <span>{isBn ? 'তথ্য সংরক্ষণ করুন' : 'Save Demo Profile'}</span>
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};