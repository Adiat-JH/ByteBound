import React, { useState } from 'react';
import { CloudAlert, AlertTriangle } from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import type { DisasterAlertItem } from '../../data/farmerMockData';

interface DisasterAlertsViewProps {
  lang: 'bn' | 'en';
  alerts: DisasterAlertItem[];
}

export const DisasterAlertsView: React.FC<DisasterAlertsViewProps> = ({ lang, alerts }) => {
  const isBn = lang === 'bn';
  const [damageCrop, setDamageCrop] = useState<string>('ধান');
  const [damageCause, setDamageCause] = useState<string>('বন্যা');
  const [damageNote, setDamageNote] = useState<string>('');
  const [submittedDamage, setSubmittedDamage] = useState<string>('');

  const handleDamageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedDamage(
      isBn
        ? `${damageCrop} ফসলের (${damageCause}) ডেমো ক্ষতির তথ্য সংরক্ষণ করা হয়েছে।`
        : `Demo damage note recorded for ${damageCrop} (${damageCause}).`
    );
    setDamageNote('');
  };

  return (
    <div className="space-y-6">
      <Card padding="lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <CloudAlert className="w-6 h-6 text-[#D99A36]" aria-hidden="true" />
            <h1 className={`text-xl sm:text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'দুর্যোগ সতর্কতা' : 'Disaster Alerts'}
            </h1>
          </div>
          <Badge tone="warning" lang={lang}>
            {isBn ? 'ডেমো সতর্কতা (লাইভ আবহাওয়া নয়)' : 'Demo Alerts Only (No Live Weather)'}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="p-4 rounded-[12px] bg-[#F8F8F3] border border-[#E6E9E3] space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#252B26] font-bn">
                  <AlertTriangle className="w-4 h-4 text-[#D99A36]" aria-hidden="true" />
                  {isBn ? alert.typeBn : alert.typeEn}
                </span>
                <Badge tone="warning" lang={lang}>
                  {isBn ? alert.severityBn : alert.severityEn}
                </Badge>
              </div>
              <p className={`text-sm font-semibold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? alert.titleBn : alert.titleEn}
              </p>
              <p className={`text-xs text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? `এলাকা: ${alert.affectedAreaBn}` : `Area: ${alert.affectedAreaEn}`}
              </p>
              <p className={`text-sm text-[#252B26]/90 ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? alert.safetyNoteBn : alert.safetyNoteEn}
              </p>
              <p className={`text-xs text-[#737B73] pt-1 ${isBn ? 'font-bn' : 'font-en'}`}>
                {isBn ? alert.updatedAtBn : alert.updatedAtEn}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card padding="lg">
        <h2 className={`text-lg font-bold text-[#252B26] mb-3 ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn ? 'ফসলের ক্ষতির তথ্য জানান (ডেমো)' : 'Report Crop Damage (Demo)'}
        </h2>

        {submittedDamage && (
          <p className="mb-3 text-sm font-medium text-[#43845C] font-bn">{submittedDamage}</p>
        )}

        <form onSubmit={handleDamageSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'ক্ষতিগ্রস্ত ফসল' : 'Affected Crop'}
            </label>
            <input
              type="text"
              value={damageCrop}
              onChange={(e) => setDamageCrop(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-bn"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'দুর্যোগের ধরন' : 'Hazard Type'}
            </label>
            <select
              value={damageCause}
              onChange={(e) => setDamageCause(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-bn"
            >
              <option value="বন্যা">বন্যা</option>
              <option value="ঘূর্ণিঝড়">ঘূর্ণিঝড়</option>
              <option value="খরা">খরা</option>
              <option value="অতিবৃষ্টি">অতিবৃষ্টি</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className={`block text-sm font-medium mb-1 ${isBn ? 'font-bn' : 'font-en'}`}>
              {isBn ? 'সংক্ষিপ্ত বিবরণ (ডেমো)' : 'Brief Note (Demo)'}
            </label>
            <input
              type="text"
              value={damageNote}
              onChange={(e) => setDamageNote(e.target.value)}
              placeholder={isBn ? 'অবস্থার সংক্ষিপ্ত নোট লিখুন' : 'Enter a short demo note'}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#E6E9E3] bg-white font-bn"
            />
          </div>

          <div className="sm:col-span-2">
            <Button type="submit" variant="primary" size="md" lang={lang}>
              <span>{isBn ? 'ক্ষতির তথ্য জমা দিন' : 'Submit Demo Report'}</span>
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};