import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Bell, 
  MapPin, 
  ShieldCheck, 
  X, 
  Menu, 
  ArrowRight,
  Sparkles,
  ChevronDown,
  Store,
  Truck
} from 'lucide-react';
import { Category, CountryConfig, NotificationItem, Product } from '../types/marketplace';
import { CATEGORIES } from '../data/mockMarketplaceData';

interface HeaderProps {
  userCountry: CountryConfig;
  userCity: string;
  cartCount: number;
  unreadCount: number;
  onOpenLocationModal: () => void;
  onOpenCartDrawer: () => void;
  onOpenNotifications: () => void;
  onOpenAccountModal: () => void;
  onOpenSellerWizard: () => void;
  onOpenTrustModal: () => void;
  onOpenTracking?: () => void;
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
}

export const Header: React.FC<HeaderProps> = ({
  userCountry,
  userCity,
  cartCount,
  unreadCount,
  onOpenLocationModal,
  onOpenCartDrawer,
  onOpenNotifications,
  onOpenAccountModal,
  onOpenSellerWizard,
  onOpenTrustModal,
  onOpenTracking,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  allProducts,
  onSelectProduct,
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close search suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filtered search suggestions
  const searchResults = searchQuery.trim()
    ? allProducts.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.originCountry.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const popularSearches = ['Bonwire Kente', 'Ethiopian Coffee', 'Adire Linen', 'Raw Shea Butter', 'Moroccan Leather', 'Baule Mask'];

  return (
    <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-md border-b border-stone-200">
      {/* Top Regional Trust & Location Strip */}
      <div className="bg-[#06281E] text-stone-300 text-[11px] py-1.5 px-4 sm:px-8 border-b border-emerald-950 flex items-center justify-between">
        <div className="flex items-center gap-2 truncate">
          <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Physical Hub Verified</span>
          </span>
          <span aria-hidden="true" className="text-white/20 hidden sm:inline">|</span>
          <span className="hidden sm:inline text-stone-300">
            Shop African · Sell globally · Trade with trust across Africa, UK, US, Canada & EU
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* Location Trigger */}
          <button
            type="button"
            onClick={onOpenLocationModal}
            className="flex items-center gap-1.5 text-stone-200 hover:text-white transition-colors cursor-pointer"
            aria-label="Change delivery location"
          >
            <span>{userCountry.flag}</span>
            <span className="font-medium truncate max-w-[110px] sm:max-w-none">
              Deliver to <span className="text-emerald-400 font-semibold">{userCity || userCountry.name}</span>
            </span>
            <ChevronDown className="w-3 h-3 text-stone-400" />
          </button>

          <span aria-hidden="true" className="text-white/20">|</span>

          {/* Trust Link */}
          <button
            type="button"
            onClick={onOpenTrustModal}
            className="text-stone-300 hover:text-white transition-colors font-medium hidden md:inline"
          >
            Trust & Verification Hubs
          </button>

          <span aria-hidden="true" className="text-white/20 hidden md:inline">|</span>

          {/* Track Order Link */}
          {onOpenTracking && (
            <>
              <button
                type="button"
                onClick={onOpenTracking}
                className="text-stone-300 hover:text-white transition-colors font-medium flex items-center gap-1 cursor-pointer"
              >
                <Truck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Track Order</span>
              </button>
              <span aria-hidden="true" className="text-white/20 hidden md:inline">|</span>
            </>
          )}

          {/* Sell CTA */}
          <button
            type="button"
            onClick={onOpenSellerWizard}
            className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
          >
            <Store className="w-3 h-3" />
            <span>Sell on Diaspora Mall</span>
          </button>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-6">
        {/* Brand Zone: Wordmark + App Icon Concept */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onSelectCategory(null);
              onSearchChange('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left group"
            aria-label="Diaspora Mall Home"
          >
            {/* Bespoke Emblem Concept */}
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-linear-to-br from-[#06281E] via-[#0E382C] to-[#0A4234] border border-emerald-600/40 flex items-center justify-center text-white shadow-xs group-hover:border-emerald-400 transition-colors shrink-0 relative overflow-hidden">
              <div className="absolute inset-0 bg-radial from-amber-400/20 to-transparent pointer-events-none"></div>
              {/* Stylized Geometric Emblem Motif */}
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-emerald-300">
                <path d="M12 2L19.5 6.5V17.5L12 22L4.5 17.5V6.5L12 2Z" stroke="currentColor" strokeWidth="1.75" />
                <path d="M12 6L16 8.5V14.5L12 17L8 14.5V8.5L12 6Z" fill="#D97706" fillOpacity="0.3" stroke="#F59E0B" strokeWidth="1.25" />
                <circle cx="12" cy="11.5" r="2" fill="#34D399" />
              </svg>
            </div>

            <div className="flex flex-col">
              <span className="text-base sm:text-xl font-extrabold tracking-tight text-[#06281E] font-display uppercase leading-none">
                DIASPORA<span className="text-emerald-700 font-semibold ml-1">MALL</span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-medium tracking-wider text-stone-500 uppercase mt-0.5">
                Shop African · Sell Globally
              </span>
            </div>
          </button>
        </div>

        {/* Search Bar Zone */}
        <div ref={searchContainerRef} className="flex-1 max-w-xl relative hidden md:block">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-stone-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search authentic African foods, fashion, crafts, wellness..."
              className="w-full pl-10 pr-9 py-2 text-xs sm:text-sm bg-stone-100/80 hover:bg-stone-100 focus:bg-white text-stone-900 placeholder:text-stone-400 rounded-xl border border-stone-200 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 transition-all outline-hidden"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 p-1 rounded-full text-stone-400 hover:text-stone-700"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Autocomplete / Suggestions Dropdown */}
          {isSearchFocused && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-stone-200 p-3 z-50 text-xs">
              {searchQuery.trim() ? (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 px-2 block mb-1">
                    Matching Products & Brands
                  </span>
                  {searchResults.length > 0 ? (
                    <div className="divide-y divide-stone-100">
                      {searchResults.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => {
                            onSelectProduct(item);
                            setIsSearchFocused(false);
                          }}
                          className="flex items-center justify-between p-2 hover:bg-stone-50 rounded-lg cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded bg-stone-100 overflow-hidden shrink-0 flex items-center justify-center">
                              {item.images[0] ? (
                                <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
                              ) : (
                                <Sparkles className="w-3 h-3 text-emerald-700" />
                              )}
                            </div>
                            <div className="truncate">
                              <div className="font-semibold text-stone-900 truncate">{item.title}</div>
                              <div className="text-[11px] text-stone-500">{item.brand} · {item.city}</div>
                            </div>
                          </div>
                          <span className="font-mono font-bold text-stone-900 text-xs shrink-0 ml-2">
                            ${item.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-4 text-center text-stone-400 text-xs">
                      No matching verified products found for "{searchQuery}"
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 px-2 block mb-2">
                    Popular Searches across the Diaspora
                  </span>
                  <div className="flex flex-wrap gap-1.5 p-1">
                    {popularSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          onSearchChange(term);
                          setIsSearchFocused(false);
                        }}
                        className="px-2.5 py-1 rounded-md bg-stone-100 hover:bg-emerald-50 hover:text-emerald-900 text-stone-700 text-xs transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Actions Zone */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={onOpenNotifications}
              className="p-2 sm:p-2.5 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-emerald-700 text-white rounded-full text-[10px] font-bold flex items-center justify-center font-mono ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* Cart Icon & Count */}
          <button
            type="button"
            onClick={onOpenCartDrawer}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200/80 text-stone-800 transition-colors"
            aria-label={`Shopping Cart with ${cartCount} items`}
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-[#06281E]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-[#06281E] text-white rounded-full text-[10px] font-bold flex items-center justify-center font-mono">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-xs font-bold text-stone-900 hidden sm:inline">
              Bag
            </span>
          </button>

          {/* Profile / Account Toggle */}
          <button
            type="button"
            onClick={onOpenAccountModal}
            className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-xl border border-stone-200 hover:border-emerald-700 hover:bg-stone-50 transition-colors text-stone-800"
            aria-label="Account Profile"
          >
            <div className="w-7 h-7 rounded-lg bg-[#06281E] text-emerald-300 font-bold text-xs flex items-center justify-center">
              KM
            </div>
            <span className="text-xs font-semibold text-stone-800 hidden sm:inline">
              Kwame
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 md:hidden transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Input (Visible only on mobile) */}
      <div className="p-3 border-t border-stone-100 md:hidden bg-stone-50/50">
        <div className="relative flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-stone-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search African foods, fashion, crafts..."
            className="w-full pl-9 pr-8 py-2 text-xs bg-white text-stone-900 placeholder:text-stone-400 rounded-lg border border-stone-200 focus:border-emerald-700 outline-hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 p-1 text-stone-400"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Navigation Strip */}
      <nav aria-label="Category navigation" className="bg-[#FAF9F5] border-t border-stone-200/70 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 sm:gap-2 py-2 text-xs whitespace-nowrap">
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer shrink-0 ${
              selectedCategory === null
                ? 'bg-[#06281E] text-white font-semibold'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/60'
            }`}
          >
            All Products
          </button>

          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-[#06281E] text-white font-semibold'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/60'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-stone-200 p-4 space-y-4 animate-in slide-in-from-top-2 duration-150">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Navigation</span>
            <button
              type="button"
              onClick={() => {
                onOpenLocationModal();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between p-2.5 text-xs text-stone-800 hover:bg-stone-50 rounded-lg text-left"
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-700" />
                <span>Delivery: {userCity}, {userCountry.name}</span>
              </span>
              <span className="text-stone-400">Change</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenTrustModal();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-2 p-2.5 text-xs text-stone-800 hover:bg-stone-50 rounded-lg text-left"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Trust & Physical Verification Hubs</span>
            </button>

            {onOpenTracking && (
              <button
                type="button"
                onClick={() => {
                  onOpenTracking();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-2 p-2.5 text-xs text-stone-800 hover:bg-stone-50 rounded-lg text-left"
              >
                <Truck className="w-4 h-4 text-emerald-700" />
                <span>Track Active Orders & Inspection</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onOpenSellerWizard();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-2 p-2.5 text-xs text-stone-800 hover:bg-stone-50 rounded-lg text-left font-semibold text-emerald-900"
            >
              <Store className="w-4 h-4 text-emerald-700" />
              <span>Seller Centre & Storefront Onboarding</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
