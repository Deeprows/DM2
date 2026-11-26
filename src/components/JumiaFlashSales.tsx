import React, { useState, useEffect } from 'react';
import { Zap, ChevronRight, Star, ShoppingBag, ShieldCheck } from 'lucide-react';
import { CountryConfig, Product } from '../types/marketplace';

interface JumiaFlashSalesProps {
  products: Product[];
  userCountry: CountryConfig;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onViewAll?: () => void;
}

export const JumiaFlashSales: React.FC<JumiaFlashSalesProps> = ({
  products,
  userCountry,
  onQuickView,
  onAddToCart,
  onViewAll,
}) => {
  // Live ticking countdown
  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 42, seconds: 19 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 4, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashItems = products.slice(0, 6);

  return (
    <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-xs">
      {/* Flash Sale Header Strip */}
      <div className="bg-[#E61601] text-white p-3 px-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-300 fill-amber-300" />
          <span className="font-extrabold text-sm sm:text-base tracking-tight font-display uppercase">
            Flash Sales | Top Deals
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-xs">
            <span className="text-white/80 hidden sm:inline">Time Left:</span>
            <span className="bg-black/30 font-mono font-bold px-1.5 py-0.5 rounded text-amber-300">
              {String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s
            </span>
          </div>

          {onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="text-xs font-bold text-white hover:text-amber-200 flex items-center gap-0.5"
            >
              <span>SEE ALL</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Horizontal Carousel of Deals */}
      <div className="p-3 overflow-x-auto scrollbar-none flex gap-3">
        {flashItems.map((product) => {
          const discount = 25;
          const originalUSD = Math.round(product.price * 1.33);
          const priceLocal = Math.round(product.price * userCountry.exchangeRateToUSD);
          const origLocal = Math.round(originalUSD * userCountry.exchangeRateToUSD);
          const itemsLeft = Math.max(3, product.quantity % 10 + 2);

          return (
            <div
              key={product.id}
              onClick={() => onQuickView(product)}
              className="w-36 sm:w-44 shrink-0 bg-stone-50 rounded-lg border border-stone-200/80 p-2 flex flex-col justify-between hover:border-amber-500 hover:shadow-xs transition-all cursor-pointer relative"
            >
              {/* Discount Tag */}
              <div className="absolute top-2 left-2 bg-[#F68B1E] text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-xs z-10">
                -{discount}%
              </div>

              {/* Image */}
              <div className="aspect-square w-full rounded bg-white overflow-hidden mb-2">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title & Price */}
              <div className="space-y-1">
                <h4 className="text-[11px] font-medium text-stone-900 line-clamp-1">
                  {product.title}
                </h4>
                <div className="flex items-baseline gap-1">
                  <span className="text-xs sm:text-sm font-bold text-stone-950 font-mono">
                    {userCountry.currencySymbol}{priceLocal.toLocaleString()}
                  </span>
                  <span className="text-[10px] line-through text-stone-400 font-mono">
                    {userCountry.currencySymbol}{origLocal.toLocaleString()}
                  </span>
                </div>

                {/* Stock Left Progress Bar */}
                <div className="space-y-0.5 pt-1">
                  <div className="w-full bg-stone-200 h-1 rounded-full overflow-hidden">
                    <div className="bg-[#E61601] h-full rounded-full" style={{ width: '75%' }} />
                  </div>
                  <div className="text-[9px] text-stone-500 font-semibold">
                    {itemsLeft} items left
                  </div>
                </div>
              </div>

              {/* Add button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(product);
                }}
                className="mt-2 w-full py-1 bg-[#F68B1E] hover:bg-[#e07b16] text-white text-[10px] font-bold rounded transition-colors"
              >
                ADD
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
