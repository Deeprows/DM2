import React, { useState } from 'react';
import { X, Globe2, MapPin, Check, Building2, AlertCircle } from 'lucide-react';
import { COUNTRIES } from '../data/mockMarketplaceData';
import { CountryConfig } from '../types/marketplace';

interface CountryLocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCountry: CountryConfig;
  onSelectCountry: (country: CountryConfig, city: string) => void;
  selectedCity: string;
}

export const CountryLocationModal: React.FC<CountryLocationModalProps> = ({
  isOpen,
  onClose,
  selectedCountry,
  onSelectCountry,
  selectedCity,
}) => {
  const [activeCountry, setActiveCountry] = useState<CountryConfig>(selectedCountry);
  const [activeCity, setActiveCity] = useState<string>(selectedCity || selectedCountry.cities[0]);
  const [viewScope, setViewScope] = useState<'global' | 'country' | 'local'>('global');

  if (!isOpen) return null;

  const handleCountryChange = (c: CountryConfig) => {
    setActiveCountry(c);
    setActiveCity(c.cities[0]);
  };

  const handleApply = () => {
    onSelectCountry(activeCountry, activeCity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="location-modal-title"
      >
        {/* Header */}
        <div className="p-6 border-b border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-[#06281E]">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <h2 id="location-modal-title" className="text-lg font-bold text-stone-900 font-display">
                Location & Delivery Preferences
              </h2>
              <p className="text-xs text-stone-500">
                Configure your destination for verified shipping corridors and localized pricing
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scope Selector */}
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
              Marketplace Browsing View
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setViewScope('global')}
                className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center transition-all ${
                  viewScope === 'global'
                    ? 'bg-[#06281E] text-white border-[#06281E] shadow-xs'
                    : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                }`}
              >
                Global Diaspora
              </button>
              <button
                type="button"
                onClick={() => setViewScope('country')}
                className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center transition-all ${
                  viewScope === 'country'
                    ? 'bg-[#06281E] text-white border-[#06281E] shadow-xs'
                    : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                }`}
              >
                Country View
              </button>
              <button
                type="button"
                onClick={() => setViewScope('local')}
                className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center transition-all ${
                  viewScope === 'local'
                    ? 'bg-[#06281E] text-white border-[#06281E] shadow-xs'
                    : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                }`}
              >
                Local / Near Me
              </button>
            </div>
          </div>

          {/* Select Country */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
              Select Destination Country ({COUNTRIES.length} Supported Markets)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-56 overflow-y-auto p-1 border border-stone-200 rounded-xl">
              {COUNTRIES.map((c) => {
                const isSelected = activeCountry.code === c.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => handleCountryChange(c)}
                    className={`flex items-center justify-between p-2.5 rounded-lg text-left transition-all ${
                      isSelected
                        ? 'bg-emerald-50 border border-emerald-600/40 text-[#06281E] font-medium'
                        : 'hover:bg-stone-50 text-stone-700 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="text-lg">{c.flag}</span>
                      <div className="truncate">
                        <div className="text-xs font-medium truncate">{c.name}</div>
                        <div className="text-[10px] text-stone-500 font-mono">
                          {c.currency} ({c.currencySymbol})
                        </div>
                      </div>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 ml-1" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* City Selection */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
              Metro Area / Delivery City
            </label>
            <div className="flex flex-wrap gap-2">
              {activeCountry.cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setActiveCity(city)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 ${
                    activeCity === city
                      ? 'bg-emerald-900/10 text-[#06281E] border-emerald-700 font-semibold'
                      : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  <MapPin className="w-3 h-3 text-stone-400" />
                  <span>{city}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Delivery & Physical Hub Status Indicator */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-stone-600">Cross-border Delivery:</span>
              <span className="font-semibold text-emerald-800 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                Active Verified Corridor
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-600">Physical Inspection Hub:</span>
              {activeCountry.hasPhysicalHub ? (
                <span className="font-semibold text-stone-800 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                  {activeCountry.hubLocation || 'Operational Hub'}
                </span>
              ) : (
                <span className="text-stone-500">Served via regional air courier</span>
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-600">Active Currency:</span>
              <span className="font-mono font-medium text-stone-800">
                1 USD ≈ {activeCountry.exchangeRateToUSD} {activeCountry.currency}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-stone-500">
            <AlertCircle className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span>Delivery estimates and tax calculations will adapt to your selected destination country.</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-stone-50 border-t border-stone-100 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="px-5 py-2 text-xs font-semibold text-white bg-[#06281E] hover:bg-[#0A4234] rounded-lg transition-colors shadow-xs"
          >
            Apply Location & Currency
          </button>
        </div>
      </div>
    </div>
  );
};
