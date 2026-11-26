import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Zap, ShieldCheck } from 'lucide-react';

interface JumiaBannerCarouselProps {
  onShopCategory: (category: string) => void;
  onOpenFlashDeals?: () => void;
}

export const JumiaBannerCarousel: React.FC<JumiaBannerCarouselProps> = ({
  onShopCategory,
  onOpenFlashDeals,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      badge: 'DIASPORA EXPRESS',
      badgeColor: 'bg-[#F68B1E]',
      title: 'Authentic African Supermarket & Spices',
      subtitle: 'Single-origin Ethiopian coffee, Ghanaian cacao & herbal teas',
      cta: 'SHOP SUPERMARKET',
      category: 'groceries',
      bgGradient: 'from-[#06281E] via-[#0A4234] to-[#0E382C]',
      icon: '☕',
    },
    {
      id: 2,
      badge: 'HERITAGE TEXTILES',
      badgeColor: 'bg-emerald-600',
      title: 'Bonwire Kente & Adire Linen Outerwear',
      subtitle: '100% Double-heddle loom certified with guild seals',
      cta: 'EXPLORE FASHION',
      category: 'traditional',
      bgGradient: 'from-[#1A2E26] via-[#103D2E] to-[#06281E]',
      icon: '👑',
    },
    {
      id: 3,
      badge: '⚡ FLASH SALES',
      badgeColor: 'bg-[#E61601]',
      title: 'Up to 35% OFF High-Demand Essentials',
      subtitle: 'Limited quantities passing through Lagos & Accra Hubs',
      cta: 'CLAIM DEALS',
      isFlash: true,
      bgGradient: 'from-[#2A1208] via-[#4A1A0C] to-[#1A0B05]',
      icon: '🔥',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-stone-900 shadow-md">
      <div className={`p-5 sm:p-7 bg-linear-to-r ${slide.bgGradient} text-white flex flex-col justify-between min-h-[140px] sm:min-h-[160px] transition-all duration-300`}>
        <div className="flex items-start justify-between">
          <div className="space-y-1.5 max-w-lg">
            <span className={`inline-block ${slide.badgeColor} text-white text-[10px] font-extrabold px-2 py-0.5 rounded-sm tracking-wider uppercase`}>
              {slide.badge}
            </span>
            <h2 className="text-base sm:text-xl font-extrabold tracking-tight font-display text-white leading-tight">
              {slide.title}
            </h2>
            <p className="text-xs text-stone-300 font-normal line-clamp-1">
              {slide.subtitle}
            </p>
          </div>
          <span className="text-3xl sm:text-4xl hidden sm:inline">{slide.icon}</span>
        </div>

        <div className="flex items-center justify-between pt-3">
          <button
            type="button"
            onClick={() => {
              if (slide.isFlash && onOpenFlashDeals) {
                onOpenFlashDeals();
              } else if (slide.category) {
                onShopCategory(slide.category);
              }
            }}
            className="px-4 py-1.5 bg-white text-stone-950 hover:bg-[#F68B1E] hover:text-white font-bold text-xs rounded transition-colors shadow-xs"
          >
            {slide.cta}
          </button>

          {/* Dots */}
          <div className="flex items-center gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  currentSlide === idx ? 'w-6 bg-[#F68B1E]' : 'w-2 bg-white/40'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
