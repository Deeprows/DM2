import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Bell, 
  MapPin, 
  ShieldCheck, 
  X, 
  Menu, 
  Smartphone, 
  Monitor, 
  QrCode, 
  User, 
  Shuffle, 
  Plus,
  Globe
} from 'lucide-react';
import { CountryConfig, Product } from '../types/marketplace';
import { Language, TRANSLATIONS } from '../utils/translations';

interface JumiaHeaderProps {
  userCountry: CountryConfig;
  userCity: string;
  cartCount: number;
  unreadCount: number;
  onOpenLocationModal: () => void;
  onOpenCartDrawer: () => void;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
  onOpenAddListing: () => void;
  onOpenTracking: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
  isMobileDeviceFrame: boolean;
  onToggleDeviceFrame: () => void;
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export const JumiaHeader: React.FC<JumiaHeaderProps> = ({
  userCountry,
  userCity,
  cartCount,
  unreadCount,
  onOpenLocationModal,
  onOpenCartDrawer,
  onOpenNotifications,
  onOpenProfile,
  onOpenAddListing,
  onOpenTracking,
  searchQuery,
  onSearchChange,
  allProducts,
  onSelectProduct,
  isMobileDeviceFrame,
  onToggleDeviceFrame,
  currentLanguage,
  onLanguageChange,
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? allProducts.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sellerName.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <header className="sticky top-0 z-40 bg-[#06281E] text-white shadow-md">
      {/* Device Viewport Simulation & Language Switcher Bar */}
      <div className="bg-black/40 text-[11px] px-3 py-1 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenLocationModal}
            className="flex items-center gap-1 hover:text-amber-300 transition-colors"
          >
            <span>{userCountry.flag}</span>
            <span className="font-semibold text-emerald-300">{t.deliverTo} {userCity}</span>
            <span className="text-white/60">({userCountry.currency})</span>
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Language Switcher Pills */}
          <div className="flex items-center bg-white/15 rounded-md p-0.5 text-[10px] font-bold tracking-wider">
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-1.5 py-0.5 rounded transition-all cursor-pointer ${currentLanguage === 'en' ? 'bg-[#F68B1E] text-white shadow-xs' : 'text-stone-300 hover:text-white'}`}
              title="English"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('fr')}
              className={`px-1.5 py-0.5 rounded transition-all cursor-pointer ${currentLanguage === 'fr' ? 'bg-[#F68B1E] text-white shadow-xs' : 'text-stone-300 hover:text-white'}`}
              title="Français"
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('sw')}
              className={`px-1.5 py-0.5 rounded transition-all cursor-pointer ${currentLanguage === 'sw' ? 'bg-[#F68B1E] text-white shadow-xs' : 'text-stone-300 hover:text-white'}`}
              title="Kiswahili"
            >
              SW
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenTracking}
            className="hover:text-amber-300 transition-colors font-medium hidden sm:inline"
          >
            {t.trackParcel}
          </button>
          <span className="text-white/20 hidden sm:inline">|</span>

          {/* Toggle Native Phone Frame vs Full Web */}
          <button
            type="button"
            onClick={onToggleDeviceFrame}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 text-white font-semibold transition-all cursor-pointer"
            title="Switch between Android Mobile Frame and Full Screen View"
          >
            {isMobileDeviceFrame ? (
              <>
                <Monitor className="w-3 h-3 text-amber-300" />
                <span>{t.fullWebView}</span>
              </>
            ) : (
              <>
                <Smartphone className="w-3 h-3 text-amber-300" />
                <span>{t.androidAppView}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Jumia Top Bar */}
      <div className="px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-[#F68B1E] flex items-center justify-center font-black text-white text-base shadow-xs">
            D
          </div>
          <div className="leading-none hidden xs:block">
            <span className="font-black text-sm sm:text-base tracking-tight font-display text-white">
              DIASPORA<span className="text-[#F68B1E]">MALL</span>
            </span>
          </div>
        </div>

        {/* Jumia Search Input */}
        <div ref={searchRef} className="flex-1 max-w-xl relative">
          <div className="relative flex items-center">
            <Search className="absolute left-2.5 w-4 h-4 text-stone-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-8 pr-10 py-1.5 sm:py-2 text-xs bg-white text-stone-900 placeholder:text-stone-400 rounded-md focus:outline-hidden"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2 p-1 text-stone-400 hover:text-stone-700"
              >
                <X className="w-3 h-3" />
              </button>
            ) : (
              <div className="absolute right-1 p-1 bg-[#F68B1E] rounded text-white flex items-center justify-center">
                <Search className="w-3 h-3" />
              </div>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          {isSearchFocused && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl border border-stone-200 divide-y divide-stone-100 z-50 text-stone-900 text-xs overflow-hidden">
              {searchResults.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectProduct(item);
                    setIsSearchFocused(false);
                  }}
                  className="p-2.5 hover:bg-stone-50 cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-2 truncate">
                    <img src={item.images[0]} alt={item.title} className="w-8 h-8 rounded object-cover" />
                    <div className="truncate">
                      <div className="font-semibold text-stone-900 truncate">{item.title}</div>
                      <div className="text-[10px] text-stone-500">by {item.sellerName}</div>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-stone-950 text-xs ml-2 shrink-0">
                    ${item.price}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Post Listing shortcut */}
          <button
            type="button"
            onClick={onOpenAddListing}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-md bg-[#F68B1E] hover:bg-[#e07b16] text-white text-xs font-bold transition-all flex items-center gap-1 shadow-xs cursor-pointer"
            title="Post a listing"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden md:inline">{t.sell}</span>
          </button>

          {/* Profile shortcut */}
          <button
            type="button"
            onClick={onOpenProfile}
            className="p-1.5 rounded-md text-white/90 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1"
            title="My Profile & Listings"
          >
            <User className="w-5 h-5" />
            <span className="text-xs font-semibold hidden lg:inline">{t.profile}</span>
          </button>

          {/* Notifications */}
          <button
            type="button"
            onClick={onOpenNotifications}
            className="p-1.5 rounded-md text-white/90 hover:text-white hover:bg-white/10 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#F68B1E] text-white rounded-full text-[9px] font-bold flex items-center justify-center font-mono">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Cart Icon */}
          <button
            type="button"
            onClick={onOpenCartDrawer}
            className="p-1.5 rounded-md text-white/90 hover:text-white hover:bg-white/10 transition-colors relative"
            title="Cart"
          >
            <ShoppingBag className="w-5 h-5 text-amber-300" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#F68B1E] text-white rounded-full text-[9px] font-bold flex items-center justify-center font-mono">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
