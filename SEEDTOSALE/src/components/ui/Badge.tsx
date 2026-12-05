import React from 'react';

type BadgeTone = 'neutral' | 'soft-green' | 'success' | 'warning' | 'error';

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  lang?: 'bn' | 'en';
  className?: string;
}

const toneMap: Record<BadgeTone, string> = {
  neutral: 'bg-[#F8F8F3] text-[#737B73] border-[#E6E9E3]',
  'soft-green': 'bg-[#EAF2EB] text-[#245C42] border-[#CFE0D2]',
  success: 'bg-[#EAF2EB] text-[#43845C] border-[#BBD6C4]',
  warning: 'bg-[#FDF6EA] text-[#9A6816] border-[#F2D9A6]',
  error: 'bg-[#FDF1F0] text-[#C6534D] border-[#F2C6C3]',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  tone = 'soft-green',
  lang = 'en',
  className = '',
}) => {
  return (
    <span
      className={[
        'inline-flex items-center px-2.5 py-1 rounded-[6px] border text-xs font-medium',
        lang === 'bn' ? 'font-bn' : 'font-en',
        toneMap[tone],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  );
};