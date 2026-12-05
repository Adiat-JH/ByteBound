import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_INFO } from '../../data/demoData';

interface FooterProps {
  lang?: 'bn' | 'en';
}

export const Footer: React.FC<FooterProps> = ({ lang = 'en' }) => {
  const isBn = lang === 'bn';

  return (
    <footer className="border-t border-[#E6E9E3] bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1 max-w-2xl">
          <p className="font-en text-sm font-semibold text-[#252B26]">
            {BRAND_INFO.name} — {BRAND_INFO.taglineEn}
          </p>
          <p className={`text-xs text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? BRAND_INFO.demoNoticeBn : BRAND_INFO.demoNoticeEn}
          </p>
        </div>

        <nav
          aria-label="Portal quick links"
          className="flex flex-wrap items-center gap-4 text-sm font-en"
        >
          <Link to="/" className="text-[#737B73] hover:text-[#245C42] transition-colors">
            Home
          </Link>
          <Link to="/farmer" className="text-[#737B73] hover:text-[#245C42] transition-colors">
            Farmer
          </Link>
          <Link to="/bank" className="text-[#737B73] hover:text-[#245C42] transition-colors">
            Bank & NGO
          </Link>
          <Link to="/buyer" className="text-[#737B73] hover:text-[#245C42] transition-colors">
            Buyer
          </Link>
        </nav>
      </div>
    </footer>
  );
};