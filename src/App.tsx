import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  Clock, 
  ShoppingBag, 
  Globe2,
  Store,
  ChevronRight,
  Truck,
  Shuffle,
  Grid,
  Zap,
  Plus
} from 'lucide-react';

import { JumiaHeader } from './components/JumiaHeader';
import { JumiaCategoryCircles } from './components/JumiaCategoryCircles';
import { JumiaBannerCarousel } from './components/JumiaBannerCarousel';
import { JumiaFlashSales } from './components/JumiaFlashSales';
import { GeneralMarketplace } from './components/GeneralMarketplace';
import { UserProfileView } from './components/UserProfileView';
import { AddProductModal } from './components/AddProductModal';
import { JumiaBottomNav } from './components/JumiaBottomNav';

import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { CountryLocationModal } from './components/CountryLocationModal';
import { NotificationsPopover } from './components/NotificationsPopover';
import { TrustVerificationModal } from './components/TrustVerificationModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { ChatModal } from './components/ChatModal';

import { 
  CATEGORIES, 
  COUNTRIES, 
  PRODUCTS, 
  SELLER_STORES, 
  SAMPLE_NOTIFICATIONS 
} from './data/mockMarketplaceData';
import { CartItem, CountryConfig, NotificationItem, Product } from './types/marketplace';
import { Language, TRANSLATIONS } from './utils/translations';

export default function App() {
  // Navigation Screens: 'market' (Home) | 'categories' | 'profile'
  const [activeScreen, setActiveScreen] = useState<'market' | 'categories' | 'profile'>('market');
  const [activeProfileUserId, setActiveProfileUserId] = useState<string>('user-kwame');

  // Device Frame simulation (Native Android Phone Frame vs Full Web)
  const [isMobileDeviceFrame, setIsMobileDeviceFrame] = useState(false);

  // Language state ('en' | 'fr' | 'sw')
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  const handleLanguageChange = (lang: Language) => {
    setCurrentLanguage(lang);
    const msg = TRANSLATIONS[lang]?.languageSwitched || 'Language updated';
    showToast(`🌐 ${msg}`);
  };

  // User details
  const currentUserId = 'user-kwame';
  const currentUserName = 'Kwame Mensah';

  // State for all products (allows adding new listings dynamically)
  const [productsState, setProductsState] = useState<Product[]>(PRODUCTS);

  // Preference filter
  const [selectedPreference, setSelectedPreference] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Country & Location
  const [selectedCountry, setSelectedCountry] = useState<CountryConfig>(COUNTRIES[0]);
  const [selectedCity, setSelectedCity] = useState<string>('London');

  // Search
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart & Wishlist
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 },
  ]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod-02', 'prod-04']);

  // Modals
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isTrustModalOpen, setIsTrustModalOpen] = useState(false);
  const [isAddListingOpen, setIsAddListingOpen] = useState(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [chatState, setChatState] = useState<{
    isOpen: boolean;
    sellerName: string;
    sellerCity: string;
    product?: Product | null;
  }>({
    isOpen: false,
    sellerName: '',
    sellerCity: '',
    product: null,
  });

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>(SAMPLE_NOTIFICATIONS);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Cart Operations
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added to Cart: ${product.title.slice(0, 24)}...`);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from cart');
  };

  const handleClearCart = () => setCartItems([]);

  // Wishlist
  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from saved items');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to wishlist');
        return [...prev, productId];
      }
    });
  };

  // Add new listing to General Market and User Profile
  const handleAddProduct = (newProduct: Product) => {
    setProductsState((prev) => [newProduct, ...prev]);
    showToast(`Published "${newProduct.title}" to General Market!`);
  };

  // Delete listing
  const handleDeleteListing = (productId: string) => {
    setProductsState((prev) => prev.filter((p) => p.id !== productId));
    showToast('Listing removed from marketplace');
  };

  // Shuffle / Randomize listings
  const handleShuffleProducts = () => {
    setProductsState((prev) => [...prev].sort(() => Math.random() - 0.5));
    showToast('🔀 General Market randomized! Discovering new community listings.');
  };

  // View seller profile
  const handleViewSellerProfile = (sellerId: string) => {
    setActiveProfileUserId(sellerId);
    setActiveScreen('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filtered Products for General Market
  const filteredProducts = useMemo(() => {
    return productsState.filter((p) => {
      // Category from circle bar
      if (selectedCategory && p.category !== selectedCategory) {
        return false;
      }
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.sellerName.toLowerCase().includes(q);
        if (!matches) return false;
      }
      // User preference
      if (selectedPreference === 'under50' && p.price > 50) return false;
      if (selectedPreference === 'verified' && p.inspectionMethod !== 'PHYSICAL_HUB') return false;
      if (
        ['groceries', 'traditional', 'fashion', 'electronics', 'beauty'].includes(selectedPreference) &&
        p.category !== selectedPreference
      ) {
        return false;
      }
      return true;
    });
  }, [productsState, selectedCategory, searchQuery, selectedPreference]);

  const cartTotalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const unreadNotificationCount = notifications.filter((n) => !n.read).length;

  // Inner Content
  const appContent = (
    <div className="min-h-screen bg-[#F1F1F2] text-[#1A1A1A] flex flex-col font-sans pb-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 right-4 z-50 bg-[#06281E] text-white px-4 py-2.5 rounded-xl shadow-2xl border border-amber-500/40 text-xs font-semibold flex items-center gap-2 animate-in slide-in-from-bottom-2 duration-150">
          <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Jumia App Header */}
      <JumiaHeader
        userCountry={selectedCountry}
        userCity={selectedCity}
        cartCount={cartTotalCount}
        unreadCount={unreadNotificationCount}
        onOpenLocationModal={() => setIsLocationModalOpen(true)}
        onOpenCartDrawer={() => setIsCartDrawerOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(!isNotificationsOpen)}
        onOpenProfile={() => {
          setActiveProfileUserId(currentUserId);
          setActiveScreen('profile');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAddListing={() => setIsAddListingOpen(true)}
        onOpenTracking={() => setIsTrackingModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (activeScreen !== 'market') setActiveScreen('market');
        }}
        allProducts={productsState}
        onSelectProduct={(p) => setQuickViewProduct(p)}
        isMobileDeviceFrame={isMobileDeviceFrame}
        onToggleDeviceFrame={() => setIsMobileDeviceFrame(!isMobileDeviceFrame)}
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
      />

      {/* Notifications Dropdown */}
      {isNotificationsOpen && (
        <div className="max-w-xl mx-auto px-4 relative">
          <NotificationsPopover
            isOpen={isNotificationsOpen}
            onClose={() => setIsNotificationsOpen(false)}
            notifications={notifications}
            onMarkAllRead={() => {
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
              showToast('All notifications marked as read');
            }}
            onOpenTracking={() => {
              setIsNotificationsOpen(false);
              setIsTrackingModalOpen(true);
            }}
          />
        </div>
      )}

      {/* SCREEN 1: GENERAL MARKET (HOME) */}
      {activeScreen === 'market' && (
        <main className="flex-1 max-w-5xl w-full mx-auto p-3 sm:p-4 space-y-4">
          {/* Circular Category Strip like Jumia */}
          <JumiaCategoryCircles
            selectedCategory={selectedCategory}
            onSelectCategory={(catId) => setSelectedCategory(catId)}
            onSelectFlashSales={() => setSelectedPreference('all')}
            onSelectVerifiedHubs={() => setSelectedPreference('verified')}
          />

          {/* Jumia Promotional Banner Carousel */}
          <JumiaBannerCarousel
            onShopCategory={(cat) => setSelectedCategory(cat)}
            onOpenFlashDeals={() => setSelectedPreference('all')}
          />

          {/* Flash Sales with Live Ticking Timer */}
          <JumiaFlashSales
            products={productsState}
            userCountry={selectedCountry}
            onQuickView={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
          />

          {/* Quick Hub Assurance Banner */}
          <div 
            onClick={() => setIsTrackingModalOpen(true)}
            className="bg-emerald-950 text-white rounded-xl p-3 px-4 flex items-center justify-between cursor-pointer hover:bg-emerald-900 transition-colors shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-[#F68B1E] rounded-md text-white">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold block text-white">Track Active Shipments & Inspection</span>
                <span className="text-[10px] text-emerald-300">Origin Hub → Quality Certified → Air Corridor</span>
              </div>
            </div>
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1">
              TRACK <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* GENERAL MARKET: ALL USER LISTINGS WITH RANDOMIZE & PREFERENCES */}
          <GeneralMarketplace
            products={filteredProducts}
            userCountry={selectedCountry}
            onQuickView={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onViewSellerProfile={handleViewSellerProfile}
            onShuffleProducts={handleShuffleProducts}
            selectedPreference={selectedPreference}
            onSelectPreference={(pref) => setSelectedPreference(pref)}
          />
        </main>
      )}

      {/* SCREEN 2: ALL CATEGORIES */}
      {activeScreen === 'categories' && (
        <main className="flex-1 max-w-5xl w-full mx-auto p-4 space-y-4">
          <div className="bg-white rounded-xl p-4 border border-stone-200">
            <h2 className="text-base font-bold font-display text-stone-900 mb-3">All Marketplace Categories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setActiveScreen('market');
                  }}
                  className="p-3.5 rounded-lg border border-stone-200 hover:border-amber-500 hover:bg-stone-50 cursor-pointer flex items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900">{cat.name}</h4>
                      <p className="text-[11px] text-stone-500">{cat.itemCount} items</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      {/* SCREEN 3: USER PROFILE & USER LISTINGS */}
      {activeScreen === 'profile' && (
        <main className="flex-1 max-w-5xl w-full mx-auto p-4">
          <UserProfileView
            currentUserId={currentUserId}
            currentUserName={currentUserName}
            userCountry={selectedCountry}
            userCity={selectedCity}
            allProducts={productsState}
            onOpenAddListing={() => setIsAddListingOpen(true)}
            onBackToMarket={() => setActiveScreen('market')}
            onQuickView={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
            onDeleteListing={handleDeleteListing}
            sellerStores={SELLER_STORES}
            activeProfileUserId={activeProfileUserId}
            onSelectProfileUser={(uid) => setActiveProfileUserId(uid)}
            onTrackOrder={(ref) => setIsTrackingModalOpen(true)}
          />
        </main>
      )}

      {/* Sticky Bottom Navigation (Jumia Style) */}
      <JumiaBottomNav
        activeScreen={activeScreen}
        onNavigate={(screen) => {
          setActiveScreen(screen);
          if (screen === 'profile') setActiveProfileUserId(currentUserId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAddListing={() => setIsAddListingOpen(true)}
        onOpenCart={() => setIsCartDrawerOpen(true)}
        cartCount={cartTotalCount}
      />

      {/* Modals & Drawers */}
      <ProductQuickViewModal
        product={quickViewProduct}
        userCountry={selectedCountry}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenTrustModal={() => {
          setQuickViewProduct(null);
          setIsTrustModalOpen(true);
        }}
      />

      <CartDrawer
        isOpen={isCartDrawerOpen}
        onClose={() => setIsCartDrawerOpen(false)}
        cartItems={cartItems}
        userCountry={selectedCountry}
        userCity={selectedCity}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onOpenTrustModal={() => {
          setIsCartDrawerOpen(false);
          setIsTrustModalOpen(true);
        }}
        onTrackOrder={() => {
          setIsCartDrawerOpen(false);
          setIsTrackingModalOpen(true);
        }}
      />

      <CountryLocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        selectedCountry={selectedCountry}
        selectedCity={selectedCity}
        onSelectCountry={(country, city) => {
          setSelectedCountry(country);
          setSelectedCity(city);
          showToast(`Destination: ${city}, ${country.name}`);
        }}
      />

      <AddProductModal
        isOpen={isAddListingOpen}
        onClose={() => setIsAddListingOpen(false)}
        onAddProduct={handleAddProduct}
        userName={currentUserName}
        userCity={selectedCity}
      />

      <OrderTrackingModal
        isOpen={isTrackingModalOpen}
        onClose={() => setIsTrackingModalOpen(false)}
        onOpenTrustModal={() => {
          setIsTrackingModalOpen(false);
          setIsTrustModalOpen(true);
        }}
      />

      <TrustVerificationModal
        isOpen={isTrustModalOpen}
        onClose={() => setIsTrustModalOpen(false)}
      />
    </div>
  );

  // If Mobile Frame simulation is active, render inside a high-fidelity Android device shell
  if (isMobileDeviceFrame) {
    return (
      <div className="min-h-screen bg-stone-900 py-6 px-2 flex flex-col items-center justify-center">
        {/* Device Switcher Header */}
        <div className="mb-3 flex items-center justify-between w-full max-w-[420px] px-2 text-xs text-stone-300">
          <span className="flex items-center gap-1.5 font-bold text-amber-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Android Mobile App Simulation
          </span>
          <button
            type="button"
            onClick={() => setIsMobileDeviceFrame(false)}
            className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-[11px] font-semibold transition-colors"
          >
            Switch to Full Width
          </button>
        </div>

        {/* Android Frame Mockup */}
        <div className="w-full max-w-[420px] h-[860px] bg-black rounded-[40px] p-3 shadow-2xl border-4 border-stone-700 relative overflow-hidden flex flex-col">
          {/* Android Status Bar */}
          <div className="h-6 bg-[#06281E] text-white text-[10px] px-6 flex items-center justify-between shrink-0 select-none">
            <span className="font-bold">12:45</span>
            {/* Punch-hole camera */}
            <div className="w-3.5 h-3.5 bg-black rounded-full border border-stone-800"></div>
            <div className="flex items-center gap-1">
              <span>5G</span>
              <span>100%</span>
            </div>
          </div>

          {/* App Viewport Container */}
          <div className="flex-1 overflow-y-auto scrollbar-none rounded-b-[28px] bg-[#F1F1F2]">
            {appContent}
          </div>

          {/* Android Home Navigation Gesture Bar */}
          <div className="h-4 bg-black flex items-center justify-center shrink-0">
            <div className="w-32 h-1 bg-white/40 rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  // Full Screen Viewport
  return appContent;
}
