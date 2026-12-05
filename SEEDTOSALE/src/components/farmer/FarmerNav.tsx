import React from 'react';
import {
  Home,
  FilePlus2,
  Sprout,
  PackageCheck,
  Wallet,
  CloudAlert,
  UserCircle2,
} from 'lucide-react';
import type { FarmerSection } from '../../data/farmerMockData';

interface NavItemConfig {
  id: FarmerSection;
  labelBn: string;
  labelEn: string;
  shortBn: string;
  shortEn: string;
  icon: React.ReactNode;
}

export const FARMER_NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'home',
    labelBn: 'হোম',
    labelEn: 'Home',
    shortBn: 'হোম',
    shortEn: 'Home',
    icon: <Home className="w-4 h-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: 'loan-apply',
    labelBn: 'ঋণের আবেদন',
    labelEn: 'Loan Application',
    shortBn: 'আবেদন',
    shortEn: 'Loan',
    icon: <FilePlus2 className="w-4 h-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: 'my-crops',
    labelBn: 'আমার ফসল',
    labelEn: 'My Crops',
    shortBn: 'ফসল',
    shortEn: 'Crops',
    icon: <Sprout className="w-4 h-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: 'buyer-orders',
    labelBn: 'ক্রেতার অর্ডার',
    labelEn: 'Buyer Orders',
    shortBn: 'অর্ডার',
    shortEn: 'Orders',
    icon: <PackageCheck className="w-4 h-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: 'loan-tracking',
    labelBn: 'ঋণের হিসাব',
    labelEn: 'Loan & Settlement',
    shortBn: 'হিসাব',
    shortEn: 'Ledger',
    icon: <Wallet className="w-4 h-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: 'disaster-alerts',
    labelBn: 'দুর্যোগ সতর্কতা',
    labelEn: 'Disaster Alerts',
    shortBn: 'সতর্কতা',
    shortEn: 'Alerts',
    icon: <CloudAlert className="w-4 h-4 shrink-0" aria-hidden="true" />,
  },
  {
    id: 'profile',
    labelBn: 'আমার প্রোফাইল',
    labelEn: 'My Profile',
    shortBn: 'প্রোফাইল',
    shortEn: 'Profile',
    icon: <UserCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />,
  },
];

interface FarmerSidebarProps {
  active: FarmerSection;
  onSelect: (section: FarmerSection) => void;
  lang: 'bn' | 'en';
}

export const FarmerSidebar: React.FC<FarmerSidebarProps> = ({
  active,
  onSelect,
  lang,
}) => {
  const isBn = lang === 'bn';

  return (
    <aside
      aria-label={isBn ? 'কৃষক মেনু' : 'Farmer navigation'}
      className="hidden lg:block w-60 shrink-0"
    >
      <div className="bg-white border border-[#E6E9E3] rounded-[14px] p-3 sticky top-20 space-y-1 shadow-[0_2px_8px_rgba(37,43,38,0.04)]">
        {FARMER_NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={[
                'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-left transition-colors cursor-pointer min-h-[44px]',
                isBn ? 'font-bn text-[15px]' : 'font-en text-sm',
                isActive
                  ? 'bg-[#EAF2EB] text-[#245C42] font-semibold border border-[#CFE0D2]'
                  : 'text-[#252B26] hover:bg-[#F8F8F3] border border-transparent',
              ].join(' ')}
            >
              {item.icon}
              <span className="truncate">{isBn ? item.labelBn : item.labelEn}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

interface FarmerBottomNavProps {
  active: FarmerSection;
  onSelect: (section: FarmerSection) => void;
  lang: 'bn' | 'en';
}

export const FarmerBottomNav: React.FC<FarmerBottomNavProps> = ({
  active,
  onSelect,
  lang,
}) => {
  const isBn = lang === 'bn';

  return (
    <nav
      aria-label={isBn ? 'মোবাইল নেভিগেশন' : 'Mobile navigation'}
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E6E9E3] px-1 py-1.5"
    >
      <div className="flex items-center justify-around gap-0.5 overflow-x-auto">
        {FARMER_NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={[
                'flex flex-col items-center justify-center min-w-[48px] min-h-[48px] px-1.5 py-1 rounded-[8px] cursor-pointer transition-colors',
                isBn ? 'font-bn text-[11px]' : 'font-en text-[10px]',
                isActive
                  ? 'bg-[#EAF2EB] text-[#245C42] font-semibold'
                  : 'text-[#737B73] hover:text-[#252B26]',
              ].join(' ')}
            >
              {item.icon}
              <span className="mt-0.5 leading-tight whitespace-nowrap">
                {isBn ? item.shortBn : item.shortEn}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};