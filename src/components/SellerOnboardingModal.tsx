import React, { useState } from 'react';
import { X, Store, Building2, CheckCircle2, ArrowRight, ShieldCheck, Globe, DollarSign } from 'lucide-react';
import { COUNTRIES } from '../data/mockMarketplaceData';

interface SellerOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SellerOnboardingModal: React.FC<SellerOnboardingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [storeName, setStoreName] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('NG');
  const [city, setCity] = useState('');
  const [category, setCategory] = useState('traditional');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    setStoreName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="seller-onboarding-title"
      >
        {/* Banner */}
        <div className="bg-[#06281E] text-white p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
            <Store className="w-4 h-4" />
            <span>Diaspora Mall Seller Centre</span>
          </div>

          <h2 id="seller-onboarding-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2 font-display">
            Sell African. Reach the world.
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 max-w-lg leading-relaxed">
            Connect directly with millions of Africans in the UK, North America, Europe, and across the continent with physical inspection hub support and guaranteed payouts.
          </p>

          {/* Stepper Header */}
          {!submitted && (
            <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/10 text-xs">
              <span className={`px-2.5 py-1 rounded font-semibold ${step === 1 ? 'bg-emerald-500 text-stone-950' : 'bg-white/10 text-stone-300'}`}>
                1. Store Profile
              </span>
              <span className="text-white/30">→</span>
              <span className={`px-2.5 py-1 rounded font-semibold ${step === 2 ? 'bg-emerald-500 text-stone-950' : 'bg-white/10 text-stone-300'}`}>
                2. Inspection Hub
              </span>
              <span className="text-white/30">→</span>
              <span className={`px-2.5 py-1 rounded font-semibold ${step === 3 ? 'bg-emerald-500 text-stone-950' : 'bg-white/10 text-stone-300'}`}>
                3. Verification & Payout
              </span>
            </div>
          )}
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 font-display">
                Seller Application Received!
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                Thank you for applying to sell <span className="font-semibold text-stone-900">{storeName || 'with Diaspora Mall'}</span>. Our onboarding compliance team will review your details and issue your Seller Hub intake credentials within 24 hours.
              </p>
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-600 max-w-md mx-auto text-left space-y-2">
                <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>Next Steps for Merchant Verification</span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-stone-600">
                  <li>Upload government-issued identification or business registration</li>
                  <li>Link your bank account or approved payment provider for weekly payouts</li>
                  <li>Receive free packaging supplies and nearest hub drop-off routing</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-2.5 bg-[#06281E] text-white rounded-xl text-xs font-semibold hover:bg-[#0A4234] transition-colors"
              >
                Return to Marketplace
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
                      Store or Artisan Collective Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      placeholder="e.g. Osu Leatherworks or Ashanti Kente Guild"
                      className="w-full px-3.5 py-2 text-xs border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
                        Country of Origin *
                      </label>
                      <select
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-700 bg-white"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
                        City / Production Workshop *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Kumasi, Lagos, Nairobi, London"
                        className="w-full px-3.5 py-2 text-xs border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
                      Primary Product Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-700 bg-white"
                    >
                      <option value="groceries">African Groceries & Single-Origin Foods</option>
                      <option value="traditional">Traditional & Cultural Attire (Kente, Adire, Boubous)</option>
                      <option value="fashion">Contemporary Fashion & Streetwear</option>
                      <option value="beauty">Beauty & Raw Botanical Skincare</option>
                      <option value="home">Home & Handcarved Furniture</option>
                      <option value="crafts">Authentic Art, Bronze & Crafts</option>
                      <option value="jewelry">Artisanal Jewelry & Leather Goods</option>
                      <option value="electronics">Electronics & Verified Solar Gear</option>
                    </select>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-stone-900 font-display">
                    Inspection Hub & Quality Assurance Selection
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Diaspora Mall inspects products before international dispatch to protect both buyers and sellers from disputes.
                  </p>

                  <div className="space-y-3">
                    <label className="flex items-start gap-3 p-3.5 border border-emerald-700/50 bg-emerald-50/50 rounded-xl cursor-pointer">
                      <input type="radio" name="hubPref" defaultChecked className="mt-1 text-emerald-800" />
                      <div className="text-xs">
                        <div className="font-semibold text-emerald-950 flex items-center gap-1.5">
                          <Building2 className="w-4 h-4 text-emerald-700" />
                          <span>Physical Hub Drop-Off / Local Courier Pick-up (Recommended)</span>
                        </div>
                        <p className="text-stone-600 mt-1">
                          Drop off sold items at your nearest hub (Lagos, Nairobi, Accra, London, Atlanta) or have our contracted local courier collect them. Hub staff verify and seal the order.
                        </p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-3.5 border border-stone-200 bg-white rounded-xl cursor-pointer">
                      <input type="radio" name="hubPref" className="mt-1 text-emerald-800" />
                      <div className="text-xs">
                        <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-stone-600" />
                          <span>Remote Verification Workflow</span>
                        </div>
                        <p className="text-stone-600 mt-1">
                          For regional producers distant from physical hubs, upload high-resolution inspection media and batch documentation prior to dispatch.
                        </p>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4 text-xs">
                  <h4 className="text-sm font-bold text-stone-900 font-display">
                    Payout & Business Verification Agreement
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-stone-700">
                    <div className="p-3 bg-stone-50 rounded-lg border border-stone-200">
                      <Globe className="w-4 h-4 text-emerald-700 mb-1" />
                      <div className="font-bold text-stone-900">Multi-Currency</div>
                      <p className="text-[11px] text-stone-500 mt-0.5">Receive payouts in NGN, GHS, KES, USD, GBP, or EUR.</p>
                    </div>
                    <div className="p-3 bg-stone-50 rounded-lg border border-stone-200">
                      <DollarSign className="w-4 h-4 text-emerald-700 mb-1" />
                      <div className="font-bold text-stone-900">Prompt Payouts</div>
                      <p className="text-[11px] text-stone-500 mt-0.5">Funds released upon verified hub check & confirmed delivery.</p>
                    </div>
                    <div className="p-3 bg-stone-50 rounded-lg border border-stone-200">
                      <ShieldCheck className="w-4 h-4 text-emerald-700 mb-1" />
                      <div className="font-bold text-stone-900">Seller Protection</div>
                      <p className="text-[11px] text-stone-500 mt-0.5">Protection against fraudulent chargebacks and off-platform scams.</p>
                    </div>
                  </div>

                  <label className="flex items-start gap-2 pt-2">
                    <input type="checkbox" required className="mt-0.5 text-emerald-800 rounded" />
                    <span className="text-stone-600">
                      I agree to the Diaspora Mall Merchant Agreement, Authenticity Pledge, and Verification Standards. I confirm that all listed products are genuine and free from unauthorized copies.
                    </span>
                  </label>
                </div>
              )}

              {/* Form Navigation Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-stone-200">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s - 1) as 1 | 2)}
                    className="px-4 py-2 text-xs font-semibold text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors"
                  >
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (!storeName.trim() && step === 1) {
                        alert('Please enter your store or artisan name');
                        return;
                      }
                      setStep((s) => (s + 1) as 2 | 3);
                    }}
                    className="px-5 py-2 text-xs font-semibold text-white bg-[#06281E] hover:bg-[#0A4234] rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-6 py-2 text-xs font-bold text-white bg-[#06281E] hover:bg-[#0A4234] rounded-lg transition-colors shadow-xs"
                  >
                    Submit Seller Application
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
