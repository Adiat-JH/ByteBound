import React from 'react';
import { Home, RotateCcw } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface PortalSwitcherBarProps {
  lang?: 'bn' | 'en';
  onDemoReset?: () => void;
  onResetDemo?: () => void;
}

export const PortalSwitcherBar: React.FC<PortalSwitcherBarProps> = ({
  lang = 'bn',
  onDemoReset,
  onResetDemo,
}) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isBn = lang === 'bn';

  const onReset = () => {
    localStorage.removeItem('seedtosell_shared_demo_v5');
    onDemoReset?.();
    onResetDemo?.();
    window.dispatchEvent(new Event('seedtosell-demo-reset'));
  };

  return (
    <div className="w-full bg-[#F8F8F3] border-b border-[#E6E9E3] px-4 py-1.5 text-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {pathname !== '/' && (
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white hover:bg-[#EAF2EB] border border-[#E6E9E3] text-[#245C42] font-medium cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{isBn ? 'হোমে ফিরুন' : 'Back to Home'}</span>
            </button>
          )}
          <span className="text-[#737B73]">{isBn ? 'ডেমো মোড' : 'Demo Mode'}</span>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white hover:bg-[#EAF2EB] border border-[#E6E9E3] text-[#252B26] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#245C42]" />
          <span>{isBn ? 'ডেমো রিসেট' : 'Reset Demo'}</span>
        </button>
      </div>
    </div>
  );
};