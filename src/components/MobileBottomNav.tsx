import React from 'react';
import { Home, Compass, Store, Package, User } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: 'home' | 'shop' | 'sell' | 'orders' | 'account';
  onTabChange: (tab: 'home' | 'shop' | 'sell' | 'orders' | 'account') => void;
  cartCount: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onTabChange,
  cartCount,
}) => {
  return (
    <nav 
      aria-label="Mobile Navigation Bar" 
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-2 py-1.5 flex items-center justify-around shadow-lg"
    >
      {/* 1. Home */}
      <button
        type="button"
        onClick={() => onTabChange('home')}
        className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] rounded-lg transition-colors ${
          activeTab === 'home' ? 'text-[#06281E] font-bold' : 'text-stone-500'
        }`}
      >
        <Home className={`w-5 h-5 ${activeTab === 'home' ? 'stroke-[2.5]' : ''}`} />
        <span className="text-[10px] mt-0.5">Home</span>
      </button>

      {/* 2. Shop */}
      <button
        type="button"
        onClick={() => onTabChange('shop')}
        className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] rounded-lg transition-colors ${
          activeTab === 'shop' ? 'text-[#06281E] font-bold' : 'text-stone-500'
        }`}
      >
        <Compass className={`w-5 h-5 ${activeTab === 'shop' ? 'stroke-[2.5]' : ''}`} />
        <span className="text-[10px] mt-0.5">Shop</span>
      </button>

      {/* 3. Sell */}
      <button
        type="button"
        onClick={() => onTabChange('sell')}
        className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] rounded-lg transition-colors ${
          activeTab === 'sell' ? 'text-[#06281E] font-bold' : 'text-stone-500'
        }`}
      >
        <Store className={`w-5 h-5 ${activeTab === 'sell' ? 'stroke-[2.5]' : ''}`} />
        <span className="text-[10px] mt-0.5">Sell</span>
      </button>

      {/* 4. Orders */}
      <button
        type="button"
        onClick={() => onTabChange('orders')}
        className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] rounded-lg transition-colors ${
          activeTab === 'orders' ? 'text-[#06281E] font-bold' : 'text-stone-500'
        }`}
      >
        <Package className={`w-5 h-5 ${activeTab === 'orders' ? 'stroke-[2.5]' : ''}`} />
        <span className="text-[10px] mt-0.5">Orders</span>
      </button>

      {/* 5. Account */}
      <button
        type="button"
        onClick={() => onTabChange('account')}
        className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] rounded-lg transition-colors ${
          activeTab === 'account' ? 'text-[#06281E] font-bold' : 'text-stone-500'
        }`}
      >
        <User className={`w-5 h-5 ${activeTab === 'account' ? 'stroke-[2.5]' : ''}`} />
        <span className="text-[10px] mt-0.5">Account</span>
      </button>
    </nav>
  );
};
