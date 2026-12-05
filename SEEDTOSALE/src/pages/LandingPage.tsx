import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, Landmark, ShoppingBasket, ArrowRight } from 'lucide-react';
import { BrandLogo, Footer } from '../components/common';
import { Button, Card, Badge } from '../components/ui';
import { BRAND_INFO, PORTAL_CARDS, type PortalRole } from '../data/demoData';

const roleIcons: Record<PortalRole, React.ReactNode> = {
  farmer: <Sprout className="w-5 h-5 text-[#245C42]" aria-hidden="true" />,
  bank: <Landmark className="w-5 h-5 text-[#245C42]" aria-hidden="true" />,
  buyer: <ShoppingBasket className="w-5 h-5 text-[#245C42]" aria-hidden="true" />,
};

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F3] text-[#252B26]">
      <header className="bg-white border-b border-[#E6E9E3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <BrandLogo showTagline lang="en" />
          <Badge tone="soft-green" lang="en">
            Part 1 Foundation
          </Badge>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <section className="max-w-3xl mb-8 sm:mb-10">
          <p className="font-en text-xs font-semibold uppercase tracking-wider text-[#3D7857] mb-2">
            {BRAND_INFO.name} · {BRAND_INFO.taglineEn}
          </p>
          <h1 className="font-bn text-2xl sm:text-3xl md:text-4xl font-bold text-[#252B26] mb-3">
            ক্ষুদ্র কৃষকের জন্য কৃষি ঋণ ও সরাসরি ফসল বিক্রির সংযোগ
          </h1>
          <p className="font-en text-sm sm:text-base text-[#737B73]">
            {BRAND_INFO.shortDescEn}
          </p>
        </section>

        <section aria-label="Portal selection" className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {PORTAL_CARDS.map((portal) => {
            const isBn = portal.lang === 'bn';
            return (
              <Card key={portal.id} padding="md" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-[10px] bg-[#EAF2EB] flex items-center justify-center shrink-0">
                      {roleIcons[portal.id]}
                    </div>
                    <Badge tone={isBn ? 'success' : 'neutral'} lang={isBn ? 'bn' : 'en'}>
                      {isBn ? 'বাংলা অগ্রাধিকার' : 'English'}
                    </Badge>
                  </div>

                  <h2
                    className={[
                      'text-lg sm:text-xl font-bold text-[#252B26] mb-1',
                      isBn ? 'font-bn' : 'font-en',
                    ].join(' ')}
                  >
                    {portal.title}
                  </h2>
                  <p
                    className={[
                      'text-xs text-[#737B73] mb-3',
                      isBn ? 'font-bn' : 'font-en',
                    ].join(' ')}
                  >
                    {portal.subtitle}
                  </p>
                  <p
                    className={[
                      'text-sm text-[#252B26]/90 mb-6',
                      isBn ? 'font-bn' : 'font-en',
                    ].join(' ')}
                  >
                    {portal.description}
                  </p>
                </div>

                <Button
                  variant="primary"
                  size="md"
                  lang={portal.lang}
                  fullWidth
                  onClick={() => navigate(portal.route)}
                >
                  <span>{portal.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button>
              </Card>
            );
          })}
        </section>
      </main>

      <Footer lang="en" />
    </div>
  );
};