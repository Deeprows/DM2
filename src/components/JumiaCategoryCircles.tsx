import React from 'react';
import { 
  Sparkles, 
  Apple, 
  Shirt, 
  Cpu, 
  Zap, 
  HeartHandshake, 
  Armchair, 
  Palette, 
  Gem, 
  ShieldCheck 
} from 'lucide-react';

interface JumiaCategoryCirclesProps {
  selectedCategory: string | null;
  onSelectCategory: (catId: string | null) => void;
  onSelectFlashSales?: () => void;
  onSelectVerifiedHubs?: () => void;
}

export const JumiaCategoryCircles: React.FC<JumiaCategoryCirclesProps> = ({
  selectedCategory,
  onSelectCategory,
  onSelectFlashSales,
  onSelectVerifiedHubs,
}) => {
  const items = [
    { id: 'official', name: 'Official Stores', icon: ShieldCheck, color: 'text-purple-600 bg-purple-100' },
    { id: 'groceries', name: 'Supermarket', icon: Apple, color: 'text-emerald-700 bg-emerald-100' },
    { id: 'fashion', name: 'Fashion & Wear', icon: Shirt, color: 'text-rose-600 bg-rose-100' },
    { id: 'electronics', name: 'Phones & Tech', icon: Cpu, color: 'text-blue-600 bg-blue-100' },
    { id: 'flash', name: 'Flash Deals', icon: Zap, color: 'text-amber-600 bg-amber-100', isFlash: true },
    { id: 'beauty', name: 'Beauty & Skincare', icon: HeartHandshake, color: 'text-pink-600 bg-pink-100' },
    { id: 'home', name: 'Home & Living', icon: Armchair, color: 'text-amber-800 bg-amber-100' },
    { id: 'crafts', name: 'Art & Artifacts', icon: Palette, color: 'text-indigo-600 bg-indigo-100' },
    { id: 'jewelry', name: 'Jewelry & Bags', icon: Gem, color: 'text-teal-600 bg-teal-100' },
  ];

  return (
    <div className="bg-white py-3 border-b border-stone-200">
      <div className="flex items-center gap-3 overflow-x-auto px-4 scrollbar-none">
        {/* All Products shortcut */}
        <button
          type="button"
          onClick={() => onSelectCategory(null)}
          className="flex flex-col items-center shrink-0 group cursor-pointer"
        >
          <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:scale-105 ${
            selectedCategory === null ? 'bg-[#06281E] text-white shadow-xs' : 'bg-stone-100 text-stone-700'
          }`}>
            <Sparkles className="w-5 h-5" />
          </div>
          <span className={`text-[10px] mt-1 font-medium whitespace-nowrap ${
            selectedCategory === null ? 'font-bold text-stone-900' : 'text-stone-600'
          }`}>
            All Items
          </span>
        </button>

        {items.map((item) => {
          const IconComponent = item.icon;
          const isSelected = selectedCategory === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.isFlash && onSelectFlashSales) {
                  onSelectFlashSales();
                } else if (item.id === 'official' && onSelectVerifiedHubs) {
                  onSelectVerifiedHubs();
                } else {
                  onSelectCategory(isSelected ? null : item.id);
                }
              }}
              className="flex flex-col items-center shrink-0 group cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:scale-105 ${item.color}`}>
                <IconComponent className="w-5 h-5" />
              </div>
              <span className={`text-[10px] mt-1 whitespace-nowrap ${
                isSelected ? 'font-bold text-[#F68B1E]' : 'font-medium text-stone-700'
              }`}>
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
