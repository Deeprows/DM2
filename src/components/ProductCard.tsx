import React, { useState } from 'react';
import { ShieldCheck, Eye, CheckCircle2, Heart, ShoppingBag, MapPin, Sparkles } from 'lucide-react';
import { CountryConfig, Product } from '../types/marketplace';

interface ProductCardProps {
  product: Product;
  userCountry: CountryConfig;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  userCountry,
  onQuickView,
  onAddToCart,
  isWishlisted = false,
  onToggleWishlist,
}) => {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Currency calculation
  const convertedPrice = Math.round(product.price * userCountry.exchangeRateToUSD);
  const formattedPrice = `${userCountry.currencySymbol}${convertedPrice.toLocaleString()}`;

  const isDeliveredToUser = product.supportedDestinations.includes(userCountry.code);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleWishlist) {
      onToggleWishlist(product.id);
    }
  };

  return (
    <div
      onClick={() => onQuickView(product)}
      className="group relative flex flex-col bg-white rounded-xl border border-stone-200/80 hover:border-emerald-800/40 hover:shadow-lg transition-all duration-200 cursor-pointer overflow-hidden"
    >
      {/* Product Image Slot */}
      <div className="relative aspect-4/3 w-full bg-stone-100 overflow-hidden flex items-center justify-center">
        {!imgError && product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.title}
            onError={() => setImgError(true)}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
          />
        ) : (
          // Bespoke Resilient Styled Fallback Container
          <div className={`w-full h-full bg-linear-to-br ${product.thumbnailGradient || 'from-emerald-950 to-stone-900'} p-6 flex flex-col items-center justify-center text-center text-white relative`}>
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-2 text-emerald-300">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold tracking-wide text-stone-200">{product.brand}</span>
            <span className="text-[11px] text-stone-400 mt-1">{product.category}</span>
          </div>
        )}

        {/* Verification Status Overlay (Single subtle trust tag, zero-pill discipline) */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md shadow-xs text-[11px] font-medium">
          {product.inspectionMethod === 'PHYSICAL_HUB' ? (
            <span className="text-[#06281E] flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Hub Inspected</span>
            </span>
          ) : product.inspectionMethod === 'REMOTE_INSPECTION' ? (
            <span className="text-stone-700 flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-stone-500 shrink-0" />
              <span>Remote Verified</span>
            </span>
          ) : (
            <span className="text-stone-600 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />
              <span>Seller Verified</span>
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-xs transition-colors ${
            isWishlisted
              ? 'bg-rose-50 text-rose-600'
              : 'bg-white/80 text-stone-600 hover:bg-white hover:text-stone-900'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600' : ''}`} />
        </button>
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Brand & Origin unboxed metadata with bullet separator */}
        <div className="flex items-center gap-2 text-xs text-stone-500 mb-1.5">
          <span className="font-semibold text-stone-700 truncate max-w-[130px]">{product.brand}</span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span className="flex items-center gap-1 text-[11px] truncate">
            <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
            <span className="truncate">{product.city}, {product.originCountryCode}</span>
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-stone-900 line-clamp-2 leading-snug mb-2 group-hover:text-emerald-900 transition-colors">
          {product.title}
        </h3>

        {/* Delivery Corridor Status */}
        <div className="text-[11px] text-stone-500 mb-3 flex items-center gap-1.5">
          {isDeliveredToUser ? (
            <span className="text-emerald-800 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
              Ships to {userCountry.name}
            </span>
          ) : (
            <span className="text-stone-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-stone-300"></span>
              Ships to select corridors
            </span>
          )}
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span className="text-stone-500">{product.condition}</span>
        </div>

        {/* Price & Action Row */}
        <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-base font-bold text-stone-900 font-mono tabular-nums">
              {formattedPrice}
            </div>
            {userCountry.currency !== 'USD' && (
              <div className="text-[10px] text-stone-400 font-mono">
                ≈ ${product.price} USD
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 shrink-0 ${
              justAdded
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-[#06281E] text-white hover:bg-[#0A4234] active:scale-95'
            }`}
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{justAdded ? 'Added' : 'Add'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
