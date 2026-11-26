import React from 'react';
import { ShieldCheck, MapPin, Building2, Globe2, Mail, Phone, Heart, ArrowUp } from 'lucide-react';
import { CountryConfig } from '../types/marketplace';
import { COUNTRIES, INSPECTION_HUBS } from '../data/mockMarketplaceData';

interface FooterProps {
  userCountry: CountryConfig;
  onOpenLocationModal: () => void;
  onOpenTrustModal: () => void;
  onOpenSellerWizard: () => void;
  onSelectCategory: (categoryId: string | null) => void;
}

export const Footer: React.FC<FooterProps> = ({
  userCountry,
  onOpenLocationModal,
  onOpenTrustModal,
  onOpenSellerWizard,
  onSelectCategory,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#06281E] text-stone-300 border-t border-emerald-950 pt-16 pb-24 md:pb-16 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Tier: Brand, Tagline & Quick Mission */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-emerald-950">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-emerald-400">
                  <path d="M12 2L19.5 6.5V17.5L12 22L4.5 17.5V6.5L12 2Z" stroke="currentColor" strokeWidth="1.75" />
                  <circle cx="12" cy="12" r="2" fill="#D97706" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-display uppercase">
                DIASPORA<span className="text-emerald-400 font-semibold ml-1">MALL</span>
              </span>
            </div>

            <p className="text-stone-300 font-semibold text-sm">
              Shop African. Sell globally. Trade with trust.
            </p>

            <p className="text-stone-400 text-xs leading-relaxed max-w-sm">
              Diaspora Mall is the premier international multi-vendor marketplace connecting African creators, producers, and shoppers across the continent and global diaspora through physical hub inspection, remote verification, and buyer protection.
            </p>

            {/* Quick Country Switcher Pill */}
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenLocationModal}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-400/40 text-stone-200 transition-colors"
              >
                <span>{userCountry.flag}</span>
                <span>Shopping from <strong>{userCountry.name}</strong> ({userCountry.currency})</span>
                <span className="text-emerald-400 text-[10px] uppercase font-bold">Change</span>
              </button>
            </div>
          </div>

          {/* Links Column 1: Marketplace & Categories */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider font-display">
              Marketplace
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('groceries')}
                  className="hover:text-white transition-colors"
                >
                  African Groceries & Spices
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('traditional')}
                  className="hover:text-white transition-colors"
                >
                  Authentic Kente & Adire
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('fashion')}
                  className="hover:text-white transition-colors"
                >
                  Contemporary Fashion
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('beauty')}
                  className="hover:text-white transition-colors"
                >
                  Pure Raw Nilotica Shea
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('crafts')}
                  className="hover:text-white transition-colors"
                >
                  Carved Art & Artifacts
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('jewelry')}
                  className="hover:text-white transition-colors"
                >
                  Leather Bags & Jewelry
                </button>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Trust, Verification & Hubs */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider font-display">
              Trust & Verification
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button
                  type="button"
                  onClick={onOpenTrustModal}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Physical Hub Inspection Policy</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTrustModal}
                  className="hover:text-white transition-colors"
                >
                  Remote Media Verification
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTrustModal}
                  className="hover:text-white transition-colors"
                >
                  Buyer Protection & Escrow
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTrustModal}
                  className="hover:text-white transition-colors"
                >
                  Inspection Hub Locations:
                </button>
                <div className="pl-2 pt-1 text-[11px] text-stone-500 space-y-0.5">
                  <div>· Lagos Hub (Ikeja, Nigeria)</div>
                  <div>· Nairobi Hub (Kilimani, Kenya)</div>
                  <div>· Accra Hub (Airport City, Ghana)</div>
                  <div>· London Hub (Greenwich, UK)</div>
                  <div>· Atlanta Hub (Peachtree, US)</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Links Column 3: Selling & Support */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider font-display">
              Sell & Support
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button
                  type="button"
                  onClick={onOpenSellerWizard}
                  className="hover:text-emerald-400 font-semibold transition-colors"
                >
                  Sell on Diaspora Mall
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSellerWizard}
                  className="hover:text-white transition-colors"
                >
                  Seller Onboarding Guide
                </button>
              </li>
              <li>
                <span className="text-stone-300">Delivery Corridors</span>
              </li>
              <li>
                <span className="text-stone-300">14-Day Return Policy</span>
              </li>
              <li>
                <span className="text-stone-300">Dispute & Claims Desk</span>
              </li>
              <li>
                <span className="text-stone-300">Contact Support:</span>
                <div className="text-[11px] text-emerald-400 font-mono mt-0.5">
                  support@diasporamall.com
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Tier: Legal, Terms, Privacy, Social and Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 text-[11px]">
          <div>
            © 2026 Diaspora Mall International Inc. All rights reserved. Registered trademark.
          </div>

          <div className="flex flex-wrap items-center gap-4 text-stone-400">
            <span className="hover:text-stone-200 cursor-pointer">Privacy Policy</span>
            <span aria-hidden="true">·</span>
            <span className="hover:text-stone-200 cursor-pointer">Terms of Service</span>
            <span aria-hidden="true">·</span>
            <span className="hover:text-stone-200 cursor-pointer">Merchant Code of Conduct</span>
            <span aria-hidden="true">·</span>
            <span className="hover:text-stone-200 cursor-pointer">Anti-Counterfeit Pledge</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-stone-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
