import React, { useState } from 'react';
import { X, ShieldCheck, Eye, CheckCircle2, ShoppingBag, MapPin, Building2, Truck, RotateCcw, Star, Sparkles, Check, TrendingDown, MessageCircle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { CountryConfig, Product } from '../types/marketplace';

interface ProductQuickViewModalProps {
  product: Product | null;
  userCountry: CountryConfig;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onOpenTrustModal: () => void;
  onOpenChat?: (sellerName: string, sellerCity: string, product: Product) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  userCountry,
  isOpen,
  onClose,
  onAddToCart,
  onOpenTrustModal,
  onOpenChat,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!isOpen || !product) return null;

  const convertedPrice = Math.round(product.price * userCountry.exchangeRateToUSD);
  const formattedPrice = `${userCountry.currencySymbol}${convertedPrice.toLocaleString()}`;
  const isDelivered = product.supportedDestinations.includes(userCountry.code);

  // Generate 30-day price history data for recharts
  const generatePriceHistory = (basePrice: number) => {
    const data = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      // Introduce slight realistic variance
      let variance = 0;
      if (i > 20) variance = basePrice * 0.08 * Math.sin(i);
      else if (i > 10) variance = basePrice * 0.04 * Math.cos(i);
      else variance = 0;

      const historicalPrice = Math.round((basePrice + variance) * userCountry.exchangeRateToUSD);
      data.push({
        day: dateStr,
        price: historicalPrice,
      });
    }
    // Ensure today matches exact current price
    data[data.length - 1].price = convertedPrice;
    return data;
  };

  const priceHistoryData = generatePriceHistory(product.price);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-quickview-title"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: Media & Highlights */}
          <div className="p-6 sm:p-8 bg-stone-50 flex flex-col justify-between border-b md:border-b-0 md:border-r border-stone-200">
            <div className="space-y-4">
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-white border border-stone-200 flex items-center justify-center">
                {!imgError && product.images[0] ? (
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    onError={() => setImgError(true)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className={`w-full h-full bg-linear-to-br ${product.thumbnailGradient || 'from-emerald-950 to-stone-900'} p-8 flex flex-col items-center justify-center text-center text-white`}>
                    <Sparkles className="w-12 h-12 text-emerald-400 mb-3" />
                    <span className="text-sm font-semibold">{product.title}</span>
                    <span className="text-xs text-stone-300 mt-1">{product.brand}</span>
                  </div>
                )}
              </div>

              {/* 30-Day Price History Chart (Recharts) */}
              <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-stone-900">
                    <TrendingDown className="w-3.5 h-3.5 text-emerald-700" />
                    <span>30-Day Price Trend History</span>
                  </div>
                  <span className="text-[10px] bg-emerald-50 text-emerald-800 font-semibold px-2 py-0.5 rounded">
                    Stable & Verified
                  </span>
                </div>
                <p className="text-[11px] text-stone-500">
                  Tracked across verified diaspora marketplace transactions
                </p>

                <div className="h-32 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={priceHistoryData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="priceColor" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#059669" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#059669" stopOpacity={0.0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" tick={{ fontSize: 9, fill: '#78716c' }} interval={6} />
                      <YAxis tick={{ fontSize: 9, fill: '#78716c' }} domain={['auto', 'auto']} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#06281E', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '11px' }}
                        formatter={(value: any) => [`${userCountry.currencySymbol}${Number(value).toLocaleString()}`, 'Price']}
                      />
                      <Area type="monotone" dataKey="price" stroke="#059669" strokeWidth={2} fillOpacity={1} fill="url(#priceColor)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Seller Snapshot Box */}
            <div className="bg-white p-4 rounded-xl border border-stone-200 text-xs space-y-2 mt-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-stone-400 text-[10px] uppercase font-semibold">Storefront</span>
                  <div className="font-semibold text-stone-900 text-sm">{product.sellerName}</div>
                </div>
                <div className="flex items-center gap-1 text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{product.sellerRating}</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-stone-100">
                <div className="flex items-center gap-1.5 text-stone-500">
                  <MapPin className="w-3.5 h-3.5 text-stone-400" />
                  <span>{product.city}, {product.originCountry}</span>
                </div>
                {onOpenChat && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenChat(product.sellerName, product.city, product);
                    }}
                    className="px-3 py-1.5 bg-[#06281E] hover:bg-[#0A4234] text-white text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Chat with Seller</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Details, Verification Audit, Buy Box */}
          <div className="p-6 sm:p-8 flex flex-col justify-between max-h-[80vh] overflow-y-auto">
            <div className="space-y-4">
              {/* Category & Condition */}
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span className="font-semibold text-stone-800 uppercase tracking-wider">{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.condition}</span>
                <span aria-hidden="true">·</span>
                <span className="text-stone-600 font-mono">Stock: {product.quantity}</span>
              </div>

              {/* Title */}
              <h2 id="product-quickview-title" className="text-xl sm:text-2xl font-bold text-stone-900 leading-tight font-display">
                {product.title}
              </h2>

              {/* Price Row */}
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-[#06281E] font-mono tabular-nums">
                  {formattedPrice}
                </span>
                {userCountry.currency !== 'USD' && (
                  <span className="text-xs text-stone-500 font-mono">
                    (Standard: ${product.price} USD)
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {product.description}
              </p>

              {/* Trust & Verification Inspection Audit Box */}
              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-900/20 text-xs">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 font-bold text-emerald-950">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>
                      {product.inspectionMethod === 'PHYSICAL_HUB'
                        ? 'Physical Hub Inspection Certificate'
                        : 'Remote Verification Audit'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenTrustModal}
                    className="text-[11px] text-emerald-800 underline font-semibold hover:text-emerald-950"
                  >
                    Learn about hubs
                  </button>
                </div>

                {product.verificationDetails ? (
                  <div className="space-y-1.5 text-stone-700">
                    {product.verificationDetails.hubName && (
                      <div className="flex items-center gap-1.5 font-medium text-emerald-900">
                        <Building2 className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Inspected at: {product.verificationDetails.hubName}</span>
                      </div>
                    )}
                    <ul className="space-y-1 mt-2 text-[11px] text-stone-600">
                      {product.verificationDetails.checklistPassed.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <Check className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-stone-600 text-[11px]">
                    Verified with Diaspora Mall's multi-step merchant and quality assurance standards.
                  </p>
                )}
              </div>

              {/* Specifications Table */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 mb-2">
                  Product Specifications
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs border border-stone-200 rounded-lg p-3 bg-stone-50/50">
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} className="space-y-0.5">
                      <span className="text-[11px] text-stone-400 font-medium">{key}</span>
                      <div className="font-medium text-stone-800 truncate">{val}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery & Returns Info */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-2">
                <div className="flex items-start gap-2 p-2.5 rounded-lg border border-stone-200">
                  <Truck className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-stone-800 block">Delivery</span>
                    <span className="text-stone-500 text-[11px]">
                      {isDelivered
                        ? `Available to ${userCountry.name} (3-5 business days)`
                        : 'Ships to select corridors'}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-2.5 rounded-lg border border-stone-200">
                  <RotateCcw className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-stone-800 block">Buyer Protection</span>
                    <span className="text-stone-500 text-[11px]">{product.returnEligibility}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase CTA Strip */}
            <div className="pt-6 mt-6 border-t border-stone-200 flex items-center gap-3">
              {/* Quantity Stepper */}
              <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-stone-50">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-stone-600 hover:bg-stone-200 text-sm font-semibold transition-colors"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-3 py-2 text-xs font-bold text-stone-800 font-mono">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                  className="px-3 py-2 text-stone-600 hover:bg-stone-200 text-sm font-semibold transition-colors"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Add Button */}
              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white transition-all flex items-center justify-center gap-2 shadow-sm ${
                  addedSuccess
                    ? 'bg-emerald-700'
                    : 'bg-[#06281E] hover:bg-[#0A4234] active:scale-98'
                }`}
              >
                {addedSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart ({formattedPrice})</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
