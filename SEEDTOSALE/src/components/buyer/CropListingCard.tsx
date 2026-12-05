import React from 'react';
import { MapPin, Calendar, Package } from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import { formatBDT } from '../../utils/format';
import type { MarketplaceCropListing } from '../../data/buyerMockData';

interface CropListingCardProps {
  crop: MarketplaceCropListing;
  lang: 'en' | 'bn';
  onViewDetails: (cropId: string) => void;
}

export const CropListingCard: React.FC<CropListingCardProps> = ({
  crop,
  lang,
  onViewDetails,
}) => {
  const isBn = lang === 'bn';

  return (
    <Card padding="sm" className="flex flex-col justify-between h-full">
      <div>
        <div className="aspect-[16/10] w-full rounded-[10px] overflow-hidden bg-[#EAF2EB] border border-[#E6E9E3] mb-3.5">
          <img
            src={crop.imageUrl}
            alt={isBn ? crop.cropNameBn : crop.cropNameEn}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex items-center justify-between gap-2 mb-1.5">
          <Badge tone="soft-green" lang={lang}>
            {crop.category}
          </Badge>
          <Badge tone="warning" lang={lang}>
            {isBn ? crop.availabilityStatusBn : crop.availabilityStatusEn}
          </Badge>
        </div>

        <h3 className={`text-base sm:text-lg font-bold text-[#252B26] mt-1 ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn ? crop.cropNameBn : crop.cropNameEn}
        </h3>

        <p className={`text-xs sm:text-sm text-[#737B73] mt-0.5 ${isBn ? 'font-bn' : 'font-en'}`}>
          {isBn ? `কৃষক: ${crop.farmerNameBn}` : `Farmer: ${crop.farmerNameEn}`}
        </p>

        <div className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#252B26]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[#737B73]">
              <MapPin className="w-3.5 h-3.5 text-[#3D7857]" aria-hidden="true" />
              <span className={isBn ? 'font-bn' : 'font-en'}>
                {isBn ? crop.districtBn : crop.districtEn}
              </span>
            </span>
            <span className="font-bold text-[#245C42] font-bn">
              {formatBDT(crop.pricePerKgBDT, 'bn')}/kg
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[#737B73]">
              <Package className="w-3.5 h-3.5 text-[#3D7857]" aria-hidden="true" />
              <span className="font-en">{crop.availableQuantityKg.toLocaleString()} kg</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[#737B73]">
              <Calendar className="w-3.5 h-3.5 text-[#3D7857]" aria-hidden="true" />
              <span className={isBn ? 'font-bn' : 'font-en'}>
                {isBn ? crop.expectedHarvestBn : crop.expectedHarvestEn}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E6E9E3]">
        <Button
          variant="primary"
          size="md"
          lang={lang}
          fullWidth
          onClick={() => onViewDetails(crop.id)}
        >
          <span>{isBn ? 'বিস্তারিত দেখুন' : 'View Details'}</span>
        </Button>
      </div>
    </Card>
  );
};