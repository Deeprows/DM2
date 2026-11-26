import React, { useState } from 'react';
import { ShieldCheck, Star, ShoppingBag, Heart } from 'lucide-react';
import { CountryConfig, Product } from '../types/marketplace';

interface JumiaProductCardProps {
  product: Product;
  userCountry: CountryConfig;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (productId: string) => void;
  onViewSellerProfile?: (sellerId: string, sellerName: string) => void;
}

export const JumiaProductCard: React.FC<JumiaProductCardProps> = ({
  product,
  userCountry,
  onQuickView,
  onAddToCart,
  isWishlisted = false,
  onToggleWishlist,
  onViewSellerProfile,
}) => {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Discount calculation
  const discountPercent = product.isTrending ? 20 : product.isNew ? 15 : 10;
  const originalPriceUSD = Math.round(product.price * (1 + discountPercent / 100));

  const convertedPrice = Math.round(product.price * userCountry.exchangeRateToUSD);
  const convertedOriginalPrice = Math.round(originalPriceUSD * userCountry.exchangeRateToUSD);

  const formattedPrice = `${userCountry.currencySymbol}${convertedPrice.toLocaleString()}`;
  const formattedOriginalPrice = `${userCountry.currencySymbol}${convertedOriginalPrice.toLocaleString()}`;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleWishlist) onToggleWishlist(product.id);
  };

  return (
    <div
      onClick={() => onQuickView(product)}
      className="group bg-white rounded-lg border border-stone-200/90 hover:border-amber-500/60 hover:shadow-md transition-all duration-150 cursor-pointer flex flex-col justify-between overflow-hidden relative"
    >
      {/* Top Image Box */}
      <div className="relative aspect-square w-full bg-stone-100 overflow-hidden flex items-center justify-center">
        {!imgError && product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.title}
            onError={() => setImgError(true)}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-200"
          />
        ) : (
          <div className="w-full h-full bg-stone-800 text-white flex flex-col items-center justify-center p-3 text-center">
            <span className="text-[10px] uppercase font-bold text-amber-400">{product.brand}</span>
            <span className="text-xs font-semibold line-clamp-2 mt-1">{product.title}</span>
          </div>
        )}

        {/* Jumia Discount Tag */}
        <div className="absolute top-2 left-2 bg-[#F68B1E] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm shadow-xs">
          -{discountPercent}%
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label="Wishlist"
          className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white text-stone-600 hover:text-rose-600 transition-colors shadow-xs"
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
        </button>

        {/* Express / Hub Verified Ribbon */}
        {product.inspectionMethod === 'PHYSICAL_HUB' && (
          <div className="absolute bottom-2 left-2 bg-[#06281E]/95 text-amber-300 text-[9px] font-bold px-1.5 py-0.5 rounded-xs flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-amber-400 shrink-0" />
            <span>DIASPORA EXPRESS</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-2.5 flex-1 flex flex-col justify-between space-y-2">
        <div>
          {/* Seller / User Profile Link */}
          <div className="flex items-center justify-between text-[10px] text-stone-400 mb-0.5 truncate">
            <span 
              onClick={(e) => {
                if (onViewSellerProfile) {
                  e.stopPropagation();
                  onViewSellerProfile(product.sellerId, product.sellerName);
                }
              }}
              className="hover:underline hover:text-stone-700 truncate cursor-pointer font-medium"
            >
              by {product.sellerName}
            </span>
            <span className="truncate ml-1 font-mono">{product.city}</span>
          </div>

          {/* Title */}
          <h3 className="text-xs font-medium text-stone-900 line-clamp-2 leading-snug group-hover:text-[#F68B1E] transition-colors">
            {product.title}
          </h3>
        </div>

        <div>
          {/* Prices */}
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-extrabold text-stone-950 font-mono tabular-nums">
              {formattedPrice}
            </span>
            <span className="text-[10px] line-through text-stone-400 font-mono tabular-nums">
              {formattedOriginalPrice}
            </span>
          </div>

          {/* Ratings & Stock left */}
          <div className="flex items-center justify-between text-[10px] mt-1 text-stone-500">
            <div className="flex items-center gap-0.5 text-amber-600 font-semibold">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-stone-400">({product.reviewsCount})</span>
            </div>
            <span className="text-[9px] text-rose-700 font-semibold">
              {product.quantity <= 15 ? `${product.quantity} left` : 'In Stock'}
            </span>
          </div>

          {/* Quick Add Button */}
          <button
            type="button"
            onClick={handleAdd}
            className={`w-full mt-2 py-1.5 rounded text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
              justAdded
                ? 'bg-emerald-700 text-white'
                : 'bg-[#F68B1E] hover:bg-[#e07b16] text-white active:scale-98 shadow-xs'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{justAdded ? 'ADDED' : 'ADD TO CART'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
