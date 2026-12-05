import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Badge } from '../ui';

interface PortalTopBarProps {
  portalLabel: string;
  lang?: 'bn' | 'en';
  backLabel?: string;
}

export const PortalTopBar: React.FC<PortalTopBarProps> = ({
  portalLabel,
  lang = 'en',
  backLabel,
}) => {
  const isBn = lang === 'bn';

  return (
    <header className="bg-white border-b border-[#E6E9E3] sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link to="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#245C42] rounded-[10px]">
            <BrandLogo lang={lang} />
          </Link>
          <span className="hidden sm:inline text-[#E6E9E3]">/</span>
          <Badge tone="soft-green" lang={lang} className="truncate">
            {portalLabel}
          </Badge>
        </div>

        <Link
          to="/"
          className={[
            'inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-[8px]',
            'border border-[#E6E9E3] bg-[#F8F8F3] text-[#252B26] hover:bg-[#EAF2EB] hover:text-[#245C42]',
            'text-sm font-medium transition-colors shrink-0',
            isBn ? 'font-bn' : 'font-en',
          ].join(' ')}
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{backLabel ?? (isBn ? 'হোমে ফিরুন' : 'Back to Home')}</span>
        </Link>
      </div>
    </header>
  );
};