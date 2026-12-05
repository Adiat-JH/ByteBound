import React, { useMemo } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import { CropListingCard } from './CropListingCard';
import {
  CROP_CATEGORIES,
  type CropCategoryKey,
  type MarketplaceCropListing,
} from '../../data/buyerMockData';

export type SortOptionKey = 'recently-added' | 'price-asc' | 'price-desc' | 'harvest-asc';

interface MarketplaceBrowseViewProps {
  lang: 'en' | 'bn';
  listings: MarketplaceCropListing[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: 'ALL' | CropCategoryKey;
  onCategoryChange: (cat: 'ALL' | CropCategoryKey) => void;
  selectedDistrict: string;
  onDistrictChange: (d: string) => void;
  maxPricePerKg: number;
  onMaxPriceChange: (p: number) => void;
  minQtyKg: number;
  onMinQtyChange: (q: number) => void;
  harvestFilter: 'ALL' | 'SOON' | 'LATER';
  onHarvestFilterChange: (h: 'ALL' | 'SOON' | 'LATER') => void;
  sortBy: SortOptionKey;
  onSortChange: (s: SortOptionKey) => void;
  onResetFilters: () => void;
  onViewDetails: (cropId: string) => void;
}

export const MarketplaceBrowseView: React.FC<MarketplaceBrowseViewProps> = ({
  lang,
  listings,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedDistrict,
  onDistrictChange,
  maxPricePerKg,
  onMaxPriceChange,
  minQtyKg,
  onMinQtyChange,
  harvestFilter,
  onHarvestFilterChange,
  sortBy,
  onSortChange,
  onResetFilters,
  onViewDetails,
}) => {
  const isBn = lang === 'bn';

  const districts = useMemo(
    () => Array.from(new Set(listings.map((l) => l.districtEn))),
    [listings]
  );

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = listings.filter((item) => {
      const matchesSearch =
        !q ||
        item.cropNameEn.toLowerCase().includes(q) ||
        item.cropNameBn.toLowerCase().includes(q) ||
        item.farmerNameEn.toLowerCase().includes(q) ||
        item.farmerNameBn.toLowerCase().includes(q) ||
        item.districtEn.toLowerCase().includes(q) ||
        item.districtBn.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === 'ALL' || item.category === selectedCategory;

      const matchesDistrict =
        selectedDistrict === 'ALL' || item.districtEn === selectedDistrict;

      const matchesPrice = item.pricePerKgBDT <= maxPricePerKg;

      const matchesQty = item.availableQuantityKg >= minQtyKg;

      const matchesHarvest =
        harvestFilter === 'ALL' ||
        (harvestFilter === 'SOON' && item.harvestSortRank <= 30) ||
        (harvestFilter === 'LATER' && item.harvestSortRank > 30);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDistrict &&
        matchesPrice &&
        matchesQty &&
        matchesHarvest
      );
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePerKgBDT - b.pricePerKgBDT;
      if (sortBy === 'price-desc') return b.pricePerKgBDT - a.pricePerKgBDT;
      if (sortBy === 'harvest-asc') return a.harvestSortRank - b.harvestSortRank;
      return b.addedOrder - a.addedOrder;
    });
  }, [
    listings,
    searchQuery,
    selectedCategory,
    selectedDistrict,
    maxPricePerKg,
    minQtyKg,
    harvestFilter,
    sortBy,
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className={`text-2xl font-bold text-[#252B26] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn ? 'ফসল ব্রাউজ করুন (ডেমো মার্কেটপ্লেস)' : 'Browse Crops (Demo Marketplace)'}
          </h1>
          <p className={`text-sm text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn
              ? 'ফসল, কৃষক বা জেলা দিয়ে খুঁজুন এবং ফিল্টার করুন। সব তথ্য ডেমো।'
              : 'Search by crop, farmer, or district and refine with filters. Illustrative demo data only.'}
          </p>
        </div>
        <Badge tone="warning" lang={lang}>
          {isBn ? 'ডেমো তালিকা' : 'Illustrative Demo Data'}
        </Badge>
      </div>

      <Card padding="md" className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative md:col-span-2">
            <Search
              className="w-4 h-4 text-[#737B73] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={
                isBn
                  ? 'ধান, আলু, পেঁয়াজ, সবজি বা কৃষকের নাম খুঁজুন...'
                  : 'Search rice, potato, onion, vegetables...'
              }
              aria-label="Search crops"
              className="w-full min-h-[42px] pl-10 pr-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-sm"
            />
          </div>

          <select
            value={selectedDistrict}
            onChange={(e) => onDistrictChange(e.target.value)}
            aria-label="Filter by district"
            className="min-h-[42px] px-3 py-2 rounded-[10px] border border-[#E6E9E3] bg-white text-sm font-en"
          >
            <option value="ALL">{isBn ? 'সব জেলা' : 'All Districts'}</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCategoryChange('ALL')}
            className={[
              'px-3 py-1.5 rounded-[8px] border text-xs sm:text-sm font-medium cursor-pointer font-en',
              selectedCategory === 'ALL'
                ? 'bg-[#245C42] text-white border-[#245C42]'
                : 'bg-[#F8F8F3] text-[#252B26] border-[#E6E9E3] hover:bg-[#EAF2EB]',
            ].join(' ')}
          >
            All Categories
          </button>
          {CROP_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={[
                'px-3 py-1.5 rounded-[8px] border text-xs sm:text-sm font-medium cursor-pointer font-en',
                selectedCategory === cat
                  ? 'bg-[#245C42] text-white border-[#245C42]'
                  : 'bg-[#F8F8F3] text-[#252B26] border-[#E6E9E3] hover:bg-[#EAF2EB]',
              ].join(' ')}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Secondary Filters & Sort */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#E6E9E3] text-sm">
          <div>
            <label className="block text-xs text-[#737B73] mb-1 font-en">
              Max Price per kg: ৳{maxPricePerKg}
            </label>
            <input
              type="range"
              min={20}
              max={100}
              step={2}
              value={maxPricePerKg}
              onChange={(e) => onMaxPriceChange(Number(e.target.value))}
              className="w-full accent-[#245C42]"
            />
          </div>

          <div>
            <label className="block text-xs text-[#737B73] mb-1 font-en">
              Min Available Qty (kg)
            </label>
            <input
              type="number"
              min={0}
              step={50}
              value={minQtyKg}
              onChange={(e) => onMinQtyChange(Math.max(0, Number(e.target.value) || 0))}
              className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm font-en"
            />
          </div>

          <div>
            <label className="block text-xs text-[#737B73] mb-1 font-en">
              Harvest Window
            </label>
            <select
              value={harvestFilter}
              onChange={(e) => onHarvestFilterChange(e.target.value as typeof harvestFilter)}
              className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm font-en"
            >
              <option value="ALL">Any Harvest Window</option>
              <option value="SOON">Within 30 days (Demo)</option>
              <option value="LATER">Over 30 days (Demo)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-[#737B73] mb-1 font-en">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOptionKey)}
              className="w-full min-h-[38px] px-3 py-1.5 rounded-[8px] border border-[#E6E9E3] bg-white text-sm font-en"
            >
              <option value="recently-added">Recently Added</option>
              <option value="price-asc">Lowest Price</option>
              <option value="price-desc">Highest Price</option>
              <option value="harvest-asc">Harvest Date</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-xs text-[#737B73] font-en">
            Showing {filteredListings.length} listing(s) (Demo)
          </span>
          <Button variant="outline" size="sm" lang={lang} onClick={onResetFilters}>
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isBn ? 'ফিল্টার রিসেট করুন' : 'Reset Filters'}</span>
          </Button>
        </div>
      </Card>

      {filteredListings.length === 0 ? (
        <Card padding="lg">
          <p className={`text-sm text-[#737B73] ${isBn ? 'font-bn' : 'font-en'}`}>
            {isBn
              ? 'কোনো ফসলের তালিকা পাওয়া যায়নি। ফিল্টার রিসেট করে আবার চেষ্টা করুন।'
              : 'No matching crop listings found. Reset filters to view all demo crops.'}
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredListings.map((crop) => (
            <CropListingCard
              key={crop.id}
              crop={crop}
              lang={lang}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}
    </div>
  );
};