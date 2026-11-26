import React, { useState } from 'react';
import { X, Plus, Image as ImageIcon, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Product } from '../types/marketplace';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (newProduct: Product) => void;
  userName: string;
  userCity: string;
}

export const AddProductModal: React.FC<AddProductModalProps> = ({
  isOpen,
  onClose,
  onAddProduct,
  userName,
  userCity,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('fashion');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('10');
  const [condition, setCondition] = useState<'Brand New' | 'Like New' | 'Excellent Condition'>('Brand New');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const sampleImages: Record<string, string> = {
    fashion: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=800',
    groceries: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=800',
    traditional: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800',
    beauty: 'https://images.unsplash.com/photo-1608248597359-00f7498c4749?w=800',
    crafts: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800',
    electronics: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800',
    jewelry: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
    home: 'https://images.unsplash.com/photo-1549887552-cb1071d3e5ca?w=800',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price) return;

    const parsedPrice = parseFloat(price) || 25;
    const finalImage = imageUrl.trim() || sampleImages[category] || sampleImages.fashion;

    const newProd: Product = {
      id: `prod-user-${Date.now()}`,
      title: title.trim(),
      category: category,
      subcategory: 'User Listing',
      description: description.trim() || `Authentic ${title.trim()} listed directly by ${userName}.`,
      price: parsedPrice,
      currency: 'USD',
      condition: condition,
      quantity: parseInt(quantity) || 5,
      brand: userName,
      specifications: {
        'Listed By': userName,
        'Item Condition': condition,
        'Quality Standard': 'Hub Verification Guaranteed',
      },
      originCountry: 'Ghana / Nigeria',
      originCountryCode: 'GH',
      city: userCity || 'Accra',
      sellerId: 'user-kwame',
      sellerName: userName,
      sellerRating: 5.0,
      sellerVerified: true,
      inspectionMethod: 'PHYSICAL_HUB',
      verificationBadge: 'PRODUCT_INSPECTED',
      deliveryMethods: ['DOMESTIC_SHIPPING', 'DIASPORA_EXPRESS'],
      supportedDestinations: ['GH', 'NG', 'GB', 'US', 'CA', 'FR', 'KE', 'ZA'],
      images: [finalImage],
      rating: 5.0,
      reviewsCount: 1,
      isNew: true,
      returnEligibility: '14-Day Return',
    };

    onAddProduct(newProd);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-listing-title"
      >
        {/* Header */}
        <div className="bg-[#06281E] text-white p-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold uppercase tracking-wider mb-0.5">
              <Plus className="w-4 h-4" />
              <span>General Market Publisher</span>
            </div>
            <h2 id="add-listing-title" className="text-lg font-bold font-display">
              Post a New Product Listing
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-white/10"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block font-bold text-stone-800 mb-1">Product Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Handmade Ghana Kente Scarf or Cold-Pressed Moringa Oil"
              className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#F68B1E]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-stone-800 mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg bg-white"
              >
                <option value="fashion">Fashion & Clothing</option>
                <option value="traditional">Traditional & Cultural</option>
                <option value="groceries">Supermarket & Groceries</option>
                <option value="beauty">Beauty & Skincare</option>
                <option value="electronics">Phones & Electronics</option>
                <option value="home">Home & Living</option>
                <option value="crafts">Art & Artifacts</option>
                <option value="jewelry">Jewelry & Bags</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-stone-800 mb-1">Price (USD $) *</label>
              <input
                type="number"
                required
                min="1"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="45.00"
                className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-stone-800 mb-1">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as any)}
                className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg bg-white"
              >
                <option value="Brand New">Brand New</option>
                <option value="Like New">Like New</option>
                <option value="Excellent Condition">Excellent Condition</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-stone-800 mb-1">Stock Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-stone-800 mb-1">
              Image URL (Leave blank to use verified category image)
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block font-bold text-stone-800 mb-1">Short Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell buyers about materials, sizing, authenticity..."
              className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg"
            />
          </div>

          {/* Hub routing notice */}
          <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-stone-600 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              When sold, this item will be routed to your regional Diaspora Mall inspection hub for physical screening before cross-border release.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#F68B1E] hover:bg-[#e07b16] text-white font-bold rounded-lg shadow-xs"
            >
              Publish to Market
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
