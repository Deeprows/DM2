import React, { useState } from 'react';
import { X, User, Store, ShieldCheck, Heart, MapPin, Package, Settings, LogOut, ArrowUpRight } from 'lucide-react';
import { CountryConfig } from '../types/marketplace';

interface AccountPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  userCountry: CountryConfig;
  userCity: string;
  onOpenSellerWizard: () => void;
  onOpenTrustModal: () => void;
  onOpenTracking?: (orderId: string) => void;
}

export const AccountPreviewModal: React.FC<AccountPreviewModalProps> = ({
  isOpen,
  onClose,
  userCountry,
  userCity,
  onOpenSellerWizard,
  onOpenTrustModal,
  onOpenTracking,
}) => {
  const [activeTab, setActiveTab] = useState<'buyer' | 'seller'>('buyer');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-modal-title"
      >
        {/* Header */}
        <div className="bg-[#06281E] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-emerald-600/30 border border-emerald-400/40 flex items-center justify-center text-lg font-bold text-emerald-200">
              KM
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="account-modal-title" className="text-lg font-bold text-white font-display">
                  Kwame Mensah
                </h2>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-semibold border border-emerald-400/30">
                  Verified Identity
                </span>
              </div>
              <p className="text-xs text-stone-300 flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3 h-3 text-emerald-400" />
                <span>{userCity}, {userCountry.name} · Member since Oct 2024</span>
              </p>
            </div>
          </div>

          {/* Unified Buyer / Seller Dual Mode Tabs */}
          <div className="flex bg-black/30 p-1 rounded-xl mt-6">
            <button
              type="button"
              onClick={() => setActiveTab('buyer')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'buyer'
                  ? 'bg-white text-[#06281E] shadow-xs'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Buyer Profile</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('seller')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'seller'
                  ? 'bg-white text-[#06281E] shadow-xs'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>Seller Centre (Unified Account)</span>
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6">
          {activeTab === 'buyer' ? (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-xl border border-stone-200 bg-stone-50 flex items-center gap-2.5">
                  <Package className="w-4 h-4 text-emerald-700" />
                  <div>
                    <span className="text-stone-500 text-[10px] uppercase font-bold block">Active Orders</span>
                    <span className="text-sm font-bold text-stone-900">2 In Transit</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-stone-200 bg-stone-50 flex items-center gap-2.5">
                  <Heart className="w-4 h-4 text-rose-600" />
                  <div>
                    <span className="text-stone-500 text-[10px] uppercase font-bold block">Saved Items</span>
                    <span className="text-sm font-bold text-stone-900">5 Products</span>
                  </div>
                </div>
              </div>

              {/* Recent Orders Preview */}
              <div className="border border-stone-200 rounded-xl p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-900">Recent Buyer Transactions</span>
                  <span className="text-[11px] text-emerald-800 font-semibold cursor-pointer">View all</span>
                </div>
                <div 
                  onClick={() => {
                    if (onOpenTracking) {
                      onClose();
                      onOpenTracking('DM-942188');
                    }
                  }}
                  className="p-2.5 bg-stone-50 hover:bg-emerald-50/50 rounded-lg flex items-center justify-between cursor-pointer border border-transparent hover:border-emerald-300 transition-all"
                >
                  <div>
                    <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                      <span>Order #DM-9421 · Bonwire Kente Stole</span>
                    </div>
                    <div className="text-[11px] text-stone-500">Passed Physical Hub Inspection (Accra) · In Transit</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-emerald-100 text-emerald-900 font-bold px-2 py-0.5 rounded">
                      In Transit
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-800 underline">Track</span>
                  </div>
                </div>
              </div>

              {/* Trust & Protection Note */}
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-950 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Buyer Protection Active on all orders</span>
                </div>
                <button
                  type="button"
                  onClick={onOpenTrustModal}
                  className="text-emerald-800 underline font-semibold text-[11px]"
                >
                  View Details
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-xs">
              <div className="p-4 bg-emerald-50/70 border border-emerald-900/20 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-emerald-950 text-sm">One Account, Double Power</h4>
                  <span className="text-[10px] bg-emerald-200 text-emerald-900 font-bold px-2 py-0.5 rounded">
                    Stage 2 & 3 Feature
                  </span>
                </div>
                <p className="text-stone-600 leading-relaxed text-xs">
                  Diaspora Mall allows any registered user to launch a storefront without registering a second account. Sell to customers in London, Atlanta, Paris, and across Africa with physical hub drop-off routing.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSellerWizard();
                  }}
                  className="px-4 py-2 bg-[#06281E] text-white rounded-lg font-semibold hover:bg-[#0A4234] transition-colors flex items-center gap-1.5 mt-2"
                >
                  <span>Open Seller Registration Wizard</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Seller Features Preview */}
              <div className="grid grid-cols-2 gap-2 text-stone-700">
                <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200">
                  <span className="font-bold block text-stone-900">Physical Hub Logistics</span>
                  <span className="text-[11px] text-stone-500">Drop items off at Ikeja, Kilimani, Greenwich or Airport City.</span>
                </div>
                <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200">
                  <span className="font-bold block text-stone-900">Multi-Currency Wallet</span>
                  <span className="text-[11px] text-stone-500">Automated payouts in local bank accounts or Stripe Connect.</span>
                </div>
              </div>
            </div>
          )}

          {/* Settings & Sign Out */}
          <div className="pt-4 mt-4 border-t border-stone-200 flex items-center justify-between text-xs text-stone-500">
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1.5 hover:text-stone-900 transition-colors"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Preferences & Security</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1.5 text-rose-600 hover:text-rose-800 transition-colors font-medium"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
