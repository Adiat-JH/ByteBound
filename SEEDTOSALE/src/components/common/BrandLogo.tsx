import React from 'react';
import { Sprout } from 'lucide-react';
import { BRAND_INFO } from '../../data/demoData';

interface BrandLogoProps {
  showTagline?: boolean;
  lang?: 'bn' | 'en';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  showTagline = false,
  lang = 'en',
}) => {
  return (
    <div className="inline-flex items-center gap-3 min-w-0">
      <div className="w-10 h-10 rounded-[10px] bg-[#245C42] text-white flex items-center justify-center shrink-0">
        <Sprout className="w-5 h-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <div className="font-en font-bold text-lg tracking-tight text-[#252B26] leading-none">
          {BRAND_INFO.name}
        </div>
        {showTagline && (
          <p
            className={[
              'text-xs text-[#737B73] mt-1 truncate',
              lang === 'bn' ? 'font-bn' : 'font-en',
            ].join(' ')}
          >
            {lang === 'bn' ? BRAND_INFO.taglineBn : BRAND_INFO.taglineEn}
          </p>
        )}
      </div>
    </div>
  );
};