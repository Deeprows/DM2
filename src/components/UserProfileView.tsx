import React, { useState } from 'react';
import { 
  User, 
  Store, 
  Plus, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Star, 
  Trash2, 
  Edit3, 
  ArrowLeft, 
  Package, 
  Eye, 
  ShoppingBag,
  Clock,
  MessageCircle,
  Truck
} from 'lucide-react';
import { CountryConfig, Product, SellerStore } from '../types/marketplace';
import { JumiaProductCard } from './JumiaProductCard';
import { SellerRatingSection } from './SellerRatingSection';
import { OrderHistoryView } from './OrderHistoryView';

interface UserProfileViewProps {
  currentUserId: string;
  currentUserName: string;
  userCountry: CountryConfig;
  userCity: string;
  allProducts: Product[];
  onOpenAddListing: () => void;
  onBackToMarket: () => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onDeleteListing?: (productId: string) => void;
  sellerStores: SellerStore[];
  activeProfileUserId?: string;
  onSelectProfileUser?: (userId: string) => void;
  onOpenChat?: (sellerName: string, sellerCity: string) => void;
  onTrackOrder: (orderRef: string) => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  currentUserId,
  currentUserName,
  userCountry,
  userCity,
  allProducts,
  onOpenAddListing,
  onBackToMarket,
  onQuickView,
  onAddToCart,
  onDeleteListing,
  sellerStores,
  activeProfileUserId,
  onSelectProfileUser,
  onOpenChat,
  onTrackOrder,
}) => {
  const [activeTab, setActiveTab] = useState<'listings' | 'orders' | 'reviews' | 'reputation'>('listings');

  // Identify who is currently being viewed
  const viewUserId = activeProfileUserId || currentUserId;
  const isSelf = viewUserId === currentUserId;

  // Find seller info if viewing someone else
  const otherSeller = sellerStores.find((s) => s.id === viewUserId);
  const displayName = isSelf ? currentUserName : (otherSeller?.storeName || 'Artisan Seller');
  const displayCity = isSelf ? userCity : (otherSeller?.city || 'Accra');
  const displayCountry = isSelf ? userCountry.name : (otherSeller?.country || 'Ghana');
  const displayRating = isSelf ? 4.95 : (otherSeller?.rating || 4.9);

  // Filter listings belonging to this specific user profile
  const userListings = allProducts.filter((p) => {
    if (isSelf) {
      return p.sellerId === currentUserId || p.sellerName === currentUserName || p.sellerName.includes('Kwame');
    }
    return p.sellerId === viewUserId || p.sellerName === displayName;
  });

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-150">
      {/* Top Breadcrumb Bar */}
      <div className="flex items-center justify-between bg-white p-3 px-4 rounded-xl border border-stone-200 shadow-xs">
        <button
          type="button"
          onClick={onBackToMarket}
          className="flex items-center gap-1.5 text-xs font-bold text-[#06281E] hover:text-[#F68B1E] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to General Market</span>
        </button>

        <div className="flex items-center gap-2">
          {/* User Profile Selector Pill */}
          <span className="text-xs text-stone-500 hidden sm:inline">Viewing Storefront:</span>
          <select
            value={viewUserId}
            onChange={(e) => {
              if (onSelectProfileUser) onSelectProfileUser(e.target.value);
            }}
            className="text-xs bg-stone-100 border border-stone-300 rounded px-2 py-1 font-semibold text-stone-800"
          >
            <option value={currentUserId}>My Profile ({currentUserName})</option>
            {sellerStores.map((s) => (
              <option key={s.id} value={s.id}>
                {s.storeName} ({s.city})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Profile Header Banner */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="bg-linear-to-r from-[#06281E] to-[#0E382C] h-24 sm:h-28 relative">
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/40 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-400/30">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Verified Identity & Hub Access</span>
          </div>
        </div>

        <div className="px-6 pb-6 pt-0 relative flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12">
          <div className="flex items-end gap-4">
            <div className="w-20 h-20 rounded-2xl bg-stone-900 border-4 border-white shadow-md flex items-center justify-center text-white text-2xl font-extrabold font-display shrink-0">
              {displayName.slice(0, 2).toUpperCase()}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-stone-900 font-display">
                  {displayName}
                </h1>
                <CheckCircle2 className="w-4 h-4 text-[#059669]" />
              </div>
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-stone-400" />
                  <span>{displayCity}, {displayCountry}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1 text-amber-600 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{displayRating}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>Member since Oct 2024</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 pt-2 sm:pt-0">
            {isSelf ? (
              <button
                type="button"
                onClick={onOpenAddListing}
                className="px-4 py-2 bg-[#F68B1E] hover:bg-[#e07b16] text-white text-xs font-bold rounded-lg shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Post New Listing</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenChat) onOpenChat(displayName, displayCity);
                  }}
                  className="px-4 py-2 bg-[#06281E] hover:bg-[#0A4234] text-white text-xs font-bold rounded-lg shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Message Seller</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Quick Metric Bar */}
        <div className="grid grid-cols-3 border-t border-stone-100 bg-stone-50 text-center py-3 text-xs">
          <div>
            <span className="block text-stone-400 text-[10px] uppercase font-bold">Listings</span>
            <span className="text-base font-extrabold text-stone-900 font-mono">{userListings.length}</span>
          </div>
          <div className="border-x border-stone-200">
            <span className="block text-stone-400 text-[10px] uppercase font-bold">Rating</span>
            <span className="text-base font-extrabold text-stone-900 font-mono">{displayRating} ★</span>
          </div>
          <div>
            <span className="block text-stone-400 text-[10px] uppercase font-bold">Hub Verified</span>
            <span className="text-base font-extrabold text-emerald-700 font-mono">100%</span>
          </div>
        </div>
      </div>

      {/* Profile Content Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 bg-white p-2 px-4 rounded-xl overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('listings')}
          className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'listings'
              ? 'bg-[#06281E] text-white'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          All Listings ({userListings.length})
        </button>
        {isSelf && (
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#06281E] text-white'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Order History & Deliveries</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => setActiveTab('reputation')}
          className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'reputation'
              ? 'bg-[#06281E] text-white'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Store Reputation
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('reviews')}
          className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'reviews'
              ? 'bg-[#06281E] text-white'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Ratings & Reviews
        </button>
      </div>

      {/* User Listings Grid */}
      {activeTab === 'listings' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-stone-900 font-display">
              Active Marketplace Listings ({userListings.length})
            </h2>
            {isSelf && (
              <span className="text-xs text-stone-500">
                These listings are live in the General Market and discoverable by all shoppers.
              </span>
            )}
          </div>

          {userListings.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {userListings.map((product) => (
                <div key={product.id} className="relative group">
                  <JumiaProductCard
                    product={product}
                    userCountry={userCountry}
                    onQuickView={onQuickView}
                    onAddToCart={onAddToCart}
                  />

                  {/* Seller Delete/Manage Action for own products */}
                  {isSelf && onDeleteListing && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteListing(product.id);
                      }}
                      className="absolute top-2 right-10 p-1.5 bg-white/90 hover:bg-rose-50 text-stone-500 hover:text-rose-600 rounded-full shadow-xs transition-colors z-20 cursor-pointer"
                      title="Delete listing"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-stone-200 p-12 text-center space-y-3">
              <Package className="w-10 h-10 text-stone-300 mx-auto" />
              <h3 className="text-sm font-bold text-stone-800">No active listings yet</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Start selling authentic items on Diaspora Mall. Your products will be randomized in the general market.
              </p>
              {isSelf && (
                <button
                  type="button"
                  onClick={onOpenAddListing}
                  className="px-4 py-2 bg-[#F68B1E] text-white text-xs font-bold rounded-lg hover:bg-[#e07b16]"
                >
                  Create Your First Listing
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Order History Tab */}
      {activeTab === 'orders' && isSelf && (
        <OrderHistoryView
          userCountry={userCountry}
          userCity={userCity}
          onTrackOrder={onTrackOrder}
        />
      )}

      {/* Store Reputation & Badges Tab */}
      {activeTab === 'reputation' && (
        <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-4 text-xs">
          <h3 className="font-bold text-sm text-stone-900 font-display">Merchant Compliance & Hub Pass Rate</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
              <div className="font-bold text-emerald-950 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Physical Inspection Pass Rate: 99.4%</span>
              </div>
              <p className="text-stone-600 text-[11px]">
                Items dispatched by this seller consistently clear fabric density, phytosanitary, and authenticity tests at origin hubs.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <div className="font-bold text-stone-900 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-stone-700" />
                <span>Average Dispatch Time: 24 Hours</span>
              </div>
              <p className="text-stone-600 text-[11px]">
                Orders dropped off at accredited hubs within 1 business day of buyer checkout.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Ratings & Reviews Tab */}
      {activeTab === 'reviews' && (
        <SellerRatingSection sellerId={viewUserId} sellerName={displayName} />
      )}
    </div>
  );
};
