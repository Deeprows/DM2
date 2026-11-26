import React, { useState } from 'react';
import { Shuffle, Filter, ShieldCheck, Sparkles, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { CountryConfig, Product } from '../types/marketplace';
import { JumiaProductCard } from './JumiaProductCard';

interface GeneralMarketplaceProps {
  products: Product[];
  userCountry: CountryConfig;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onViewSellerProfile: (sellerId: string, sellerName: string) => void;
  onShuffleProducts: () => void;
  selectedPreference: string;
  onSelectPreference: (pref: string) => void;
}

export const GeneralMarketplace: React.FC<GeneralMarketplaceProps> = ({
  products,
  userCountry,
  onQuickView,
  onAddToCart,
  wishlistIds,
  onToggleWishlist,
  onViewSellerProfile,
  onShuffleProducts,
  selectedPreference,
  onSelectPreference,
}) => {
  const preferences = [
    { id: 'all', label: 'All Listings' },
    { id: 'random', label: '🔀 Random Discovery' },
    { id: 'groceries', label: 'Supermarket' },
    { id: 'traditional', label: 'Traditional Wear' },
    { id: 'fashion', label: 'Fashion' },
    { id: 'electronics', label: 'Phones & Tech' },
    { id: 'beauty', label: 'Beauty & Skincare' },
    { id: 'under50', label: 'Under $50' },
    { id: 'verified', label: 'Verified Hubs Only' },
  ];

  return (
    <div id="general-market-section" className="space-y-4">
      {/* General Market Header */}
      <div className="bg-white rounded-xl border border-stone-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#06281E] text-white px-2 py-0.5 rounded-sm">
              General Market
            </span>
            <span className="text-xs text-stone-500 font-medium">
              {products.length} live listings from community sellers
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-stone-900 font-display mt-1">
            Community Marketplace & User Listings
          </h2>
        </div>

        {/* Shuffle / Randomize Action Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onShuffleProducts}
            className="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95"
            title="Randomize product display order"
          >
            <Shuffle className="w-3.5 h-3.5 text-amber-700" />
            <span>Randomize Discovery</span>
          </button>
        </div>
      </div>

      {/* User Preferences Filter Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {preferences.map((p) => {
          const isSelected = selectedPreference === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                if (p.id === 'random') {
                  onShuffleProducts();
                  onSelectPreference('all');
                } else {
                  onSelectPreference(p.id);
                }
              }}
              className={`px-3 py-1.5 text-xs rounded-full font-semibold transition-all whitespace-nowrap shrink-0 border cursor-pointer ${
                isSelected
                  ? 'bg-[#06281E] text-white border-[#06281E] shadow-xs'
                  : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid (Compact Jumia 2-column on mobile, 4-column on desktop) */}
      {products.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {products.map((product) => (
            <JumiaProductCard
              key={product.id}
              product={product}
              userCountry={userCountry}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onViewSellerProfile={onViewSellerProfile}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 p-12 text-center space-y-2">
          <h3 className="text-sm font-bold text-stone-800">No products match this preference</h3>
          <p className="text-xs text-stone-500">Try selecting "All Listings" to view community items.</p>
          <button
            type="button"
            onClick={() => onSelectPreference('all')}
            className="px-4 py-1.5 bg-[#06281E] text-white text-xs font-semibold rounded-lg mt-2"
          >
            Show All Listings
          </button>
        </div>
      )}
    </div>
  );
};
