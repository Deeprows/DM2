import React from 'react';
import { Home, Grid, PlusCircle, ShoppingBag, User } from 'lucide-react';

interface JumiaBottomNavProps {
  activeScreen: 'market' | 'categories' | 'profile';
  onNavigate: (screen: 'market' | 'categories' | 'profile') => void;
  onOpenAddListing: () => void;
  onOpenCart: () => void;
  cartCount: number;
}

export const JumiaBottomNav: React.FC<JumiaBottomNavProps> = ({
  activeScreen,
  onNavigate,
  onOpenAddListing,
  onOpenCart,
  cartCount,
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-stone-200 px-3 py-1.5 flex items-center justify-around shadow-xl">
      {/* 1. Home / General Market */}
      <button
        type="button"
        onClick={() => onNavigate('market')}
        className={`flex flex-col items-center justify-center min-w-[50px] transition-colors ${
          activeScreen === 'market' ? 'text-[#F68B1E] font-bold' : 'text-stone-500'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] mt-0.5">Home</span>
      </button>

      {/* 2. Categories */}
      <button
        type="button"
        onClick={() => onNavigate('categories')}
        className={`flex flex-col items-center justify-center min-w-[50px] transition-colors ${
          activeScreen === 'categories' ? 'text-[#F68B1E] font-bold' : 'text-stone-500'
        }`}
      >
        <Grid className="w-5 h-5" />
        <span className="text-[10px] mt-0.5">Categories</span>
      </button>

      {/* 3. Sell / Post */}
      <button
        type="button"
        onClick={onOpenAddListing}
        className="flex flex-col items-center justify-center min-w-[50px] text-[#F68B1E] font-bold"
      >
        <div className="w-9 h-9 rounded-full bg-[#F68B1E] text-white flex items-center justify-center shadow-sm -mt-3 border-2 border-white">
          <PlusCircle className="w-5 h-5" />
        </div>
        <span className="text-[10px] mt-0.5">Sell</span>
      </button>

      {/* 4. Cart */}
      <button
        type="button"
        onClick={onOpenCart}
        className="flex flex-col items-center justify-center min-w-[50px] text-stone-500 relative"
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-[#F68B1E] text-white rounded-full text-[9px] font-bold w-4 h-4 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[10px] mt-0.5">Cart</span>
      </button>

      {/* 5. Profile */}
      <button
        type="button"
        onClick={() => onNavigate('profile')}
        className={`flex flex-col items-center justify-center min-w-[50px] transition-colors ${
          activeScreen === 'profile' ? 'text-[#F68B1E] font-bold' : 'text-stone-500'
        }`}
      >
        <User className="w-5 h-5" />
        <span className="text-[10px] mt-0.5">Profile</span>
      </button>
    </nav>
  );
};
