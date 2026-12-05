import React from 'react';
import { PortalTopBar, Footer } from '../components/common';

interface BuyerLayoutProps {
  children: React.ReactNode;
}

export const BuyerLayout: React.FC<BuyerLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F3] text-[#252B26] font-en">
      <PortalTopBar portalLabel="Buyer Portal" lang="en" backLabel="Back to Home" />
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>
      <Footer lang="en" />
    </div>
  );
};