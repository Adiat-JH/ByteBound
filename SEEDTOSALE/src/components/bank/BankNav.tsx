import React from 'react';
import {
  LayoutDashboard,
  Users,
  FileCheck2,
  ShieldCheck,
  Landmark,
  ArrowLeftRight,
  CloudLightning,
  BarChart3,
  Settings,
} from 'lucide-react';
import type { BankSection } from '../../data/bankMockData';

interface BankNavItem {
  id: BankSection;
  label: string;
  icon: React.ReactNode;
}

export const BANK_NAV_ITEMS: BankNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4 shrink-0" aria-hidden="true" /> },
  { id: 'farmers', label: 'Farmer Directory', icon: <Users className="w-4 h-4 shrink-0" aria-hidden="true" /> },
  { id: 'applications', label: 'Loan Applications', icon: <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" /> },
  { id: 'verification', label: 'Verification', icon: <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" /> },
  { id: 'loans', label: 'Loan Management', icon: <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" /> },
  { id: 'transactions', label: 'Transactions', icon: <ArrowLeftRight className="w-4 h-4 shrink-0" aria-hidden="true" /> },
  { id: 'disasters', label: 'Disaster Reports', icon: <CloudLightning className="w-4 h-4 shrink-0" aria-hidden="true" /> },
  { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4 shrink-0" aria-hidden="true" /> },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4 shrink-0" aria-hidden="true" /> },
];

interface BankSidebarProps {
  active: BankSection;
  onSelect: (section: BankSection) => void;
}

export const BankSidebar: React.FC<BankSidebarProps> = ({ active, onSelect }) => {
  return (
    <aside aria-label="Bank portal navigation" className="hidden lg:block w-60 shrink-0">
      <div className="bg-white border border-[#E6E9E3] rounded-[14px] p-2.5 sticky top-20 space-y-1 shadow-[0_2px_8px_rgba(37,43,38,0.04)]">
        {BANK_NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={[
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm text-left transition-colors cursor-pointer min-h-[42px] font-en',
                isActive
                  ? 'bg-[#EAF2EB] text-[#245C42] font-semibold border border-[#CFE0D2]'
                  : 'text-[#252B26] hover:bg-[#F8F8F3] border border-transparent',
              ].join(' ')}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

interface BankMobileNavProps {
  active: BankSection;
  onSelect: (section: BankSection) => void;
}

export const BankMobileNav: React.FC<BankMobileNavProps> = ({ active, onSelect }) => {
  return (
    <nav aria-label="Bank mobile navigation" className="lg:hidden mb-4">
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {BANK_NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={[
                'inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] border text-xs font-medium whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer font-en',
                isActive
                  ? 'bg-[#245C42] text-white border-[#245C42]'
                  : 'bg-white text-[#252B26] border-[#E6E9E3] hover:bg-[#EAF2EB]',
              ].join(' ')}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};