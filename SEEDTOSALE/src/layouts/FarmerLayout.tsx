import React from 'react';
import { PortalTopBar, Footer } from '../components/common';

interface FarmerLayoutProps {
  children: React.ReactNode;
}

export const FarmerLayout: React.FC<FarmerLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F3] text-[#252B26] font-bn">
      <PortalTopBar portalLabel="কৃষক পোর্টাল" lang="bn" backLabel="হোমে ফিরুন" />
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>
      <Footer lang="bn" />
    </div>
  );
};