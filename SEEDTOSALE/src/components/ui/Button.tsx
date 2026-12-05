import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  lang?: 'bn' | 'en';
  fullWidth?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#245C42] text-white hover:bg-[#3D7857] focus-visible:ring-[#245C42] border border-transparent',
  secondary:
    'bg-[#EAF2EB] text-[#245C42] hover:bg-[#dce9de] focus-visible:ring-[#3D7857] border border-[#CFE0D2]',
  outline:
    'bg-white text-[#252B26] hover:bg-[#F8F8F3] focus-visible:ring-[#245C42] border border-[#E6E9E3]',
  ghost:
    'bg-transparent text-[#252B26] hover:bg-[#EAF2EB]/60 focus-visible:ring-[#245C42] border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-3.5 py-2 text-sm rounded-[8px]',
  md: 'min-h-[44px] px-4 py-2.5 text-sm sm:text-[15px] rounded-[10px]',
  lg: 'min-h-[48px] px-5 py-3 text-base rounded-[10px]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  lang = 'en',
  fullWidth = false,
  className = '',
  children,
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      className={[
        'inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F8F3]',
        'disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
        lang === 'bn' ? 'font-bn' : 'font-en',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  );
};