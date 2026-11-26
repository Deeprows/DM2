import React from 'react';
import { ArrowRight, ShieldCheck, Building2, Store, Sparkles, CheckCircle2, Globe2 } from 'lucide-react';
import { CountryConfig } from '../types/marketplace';

interface HeroProps {
  userCountry: CountryConfig;
  userCity: string;
  onExploreMarketplace: () => void;
  onStartSelling: () => void;
  onOpenTrustModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  userCountry,
  userCity,
  onExploreMarketplace,
  onStartSelling,
  onOpenTrustModal,
}) => {
  return (
    <div className="relative bg-[#06281E] text-white overflow-hidden border-b border-emerald-950">
      {/* Subtle architectural background gradients (no neon or harsh AI gradients) */}
      <div className="absolute inset-0 bg-radial from-emerald-800/15 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline, Copy, Action CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Trust Kicker (Quiet unboxed inline text) */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>International African Marketplace with Physical Hub Inspection</span>
            </div>

            {/* Required Master Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15] font-display text-balance">
              Your community. Your marketplace. Everywhere.
            </h1>

            {/* Required Master Supporting Text */}
            <p className="text-base sm:text-lg text-stone-300 max-w-2xl leading-relaxed font-normal">
              Discover products, support African sellers and shop with confidence wherever you are.
            </p>

            {/* Master CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onExploreMarketplace}
                className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-stone-950 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md flex items-center gap-2 cursor-pointer active:scale-98"
              >
                <span>Explore Marketplace</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onStartSelling}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer active:scale-98"
              >
                <Store className="w-4 h-4 text-emerald-300" />
                <span>Start Selling</span>
              </button>

              <button
                type="button"
                onClick={onOpenTrustModal}
                className="text-stone-300 hover:text-white text-xs underline font-medium px-2 py-1 transition-colors"
              >
                How Verification Works
              </button>
            </div>

            {/* Destination Trust Note */}
            <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-stone-400">
              <Globe2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                Currently serving shoppers in <strong className="text-stone-200 font-semibold">{userCity || userCountry.name}</strong> ({userCountry.currency}) with verified cross-border logistics.
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Visual Anchor (Trust & Authenticity Showcase) */}
          <div className="lg:col-span-5">
            <div className="relative bg-emerald-950/60 border border-emerald-800/40 rounded-2xl p-6 sm:p-7 shadow-2xl backdrop-blur-xs space-y-5">
              <div className="flex items-center justify-between border-b border-emerald-900/60 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Live Quality Assurance Hubs
                  </span>
                </div>
                <span className="text-xs text-stone-400 font-mono">2026 Standards</span>
              </div>

              {/* Hub Showcase Cards */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300 shrink-0 mt-0.5">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div className="text-xs">
                    <div className="font-semibold text-white">Physical Inspection First</div>
                    <p className="text-stone-300 text-[11px] mt-0.5 leading-relaxed">
                      Lagos, Nairobi, Accra & London hubs physically test fabrics, verify serial numbers, and inspect food certifications before buyer dispatch.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300 shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="text-xs">
                    <div className="font-semibold text-white">Marketplace-Managed Escrow</div>
                    <p className="text-stone-300 text-[11px] mt-0.5 leading-relaxed">
                      Sellers get paid securely upon confirmed delivery; buyers never risk unverified overseas bank transfers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Hub Locations Badges */}
              <div className="pt-2">
                <div className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-2">
                  Operating Quality Corridors
                </div>
                <div className="flex flex-wrap gap-1.5 text-xs text-stone-200">
                  <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/10">🇳🇬 Lagos Hub</span>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/10">🇬🇭 Accra Hub</span>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/10">🇰🇪 Nairobi Hub</span>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/10">🇬🇧 London Hub</span>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/10">🇺🇸 Atlanta Hub</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Item KPI Proof Strip below the hero split */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-emerald-950 text-xs">
          <div>
            <div className="text-xl sm:text-2xl font-bold text-white font-mono tabular-nums">1,200+</div>
            <div className="text-stone-400 text-[11px] mt-0.5">Verified African Artisans & Merchants</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-white font-mono tabular-nums">100%</div>
            <div className="text-stone-400 text-[11px] mt-0.5">Inspection Gatekeeping on High-Value Items</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-white font-mono tabular-nums">5 Hubs</div>
            <div className="text-stone-400 text-[11px] mt-0.5">Africa, Europe & North America Quality Centres</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-white font-mono tabular-nums">10 Markets</div>
            <div className="text-stone-400 text-[11px] mt-0.5">Regulated Multi-Currency Corridors</div>
          </div>
        </div>
      </div>
    </div>
  );
};
