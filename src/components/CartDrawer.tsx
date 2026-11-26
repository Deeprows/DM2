import React, { useState } from 'react';
import { X, Trash2, ShieldCheck, ArrowRight, ShoppingBag, CheckCircle2, MapPin, Truck, CreditCard } from 'lucide-react';
import { CartItem, CountryConfig } from '../types/marketplace';
import { PaymentGatewayModal } from './PaymentGatewayModal';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  userCountry: CountryConfig;
  userCity: string;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onOpenTrustModal: () => void;
  onTrackOrder?: (orderId: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  userCountry,
  userCity,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenTrustModal,
  onTrackOrder,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout-review' | 'confirmed'>('cart');
  const [orderRef, setOrderRef] = useState<string>('');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentMethodUsed, setPaymentMethodUsed] = useState<string>('Mobile Money (MTN)');

  if (!isOpen) return null;

  // Cost calculations
  const rawSubtotalUSD = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const subtotal = Math.round(rawSubtotalUSD * userCountry.exchangeRateToUSD);
  
  // Shipping: estimated based on country
  const shippingUSD = cartItems.length > 0 ? (rawSubtotalUSD > 150 ? 0 : 15) : 0;
  const shipping = Math.round(shippingUSD * userCountry.exchangeRateToUSD);
  
  // Verification fee: 0 for diaspora trust promotion
  const verificationFeeUSD = cartItems.length > 0 ? 0 : 0;
  const verificationFee = Math.round(verificationFeeUSD * userCountry.exchangeRateToUSD);

  // Marketplace service fee: 2%
  const serviceFeeUSD = cartItems.length > 0 ? Math.round(rawSubtotalUSD * 0.02) : 0;
  const serviceFee = Math.round(serviceFeeUSD * userCountry.exchangeRateToUSD);

  const total = subtotal + shipping + verificationFee + serviceFee;

  const handleCheckout = () => {
    setCheckoutStep('checkout-review');
  };

  const handleOpenGateway = () => {
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = (ref: string, method: string) => {
    setOrderRef(ref);
    setPaymentMethodUsed(method);
    setIsPaymentModalOpen(false);
    setCheckoutStep('confirmed');
  };

  const handleResetAndClose = () => {
    if (checkoutStep === 'confirmed') {
      onClearCart();
      setCheckoutStep('cart');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        onClick={handleResetAndClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-[#06281E] text-emerald-400 rounded-lg">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-stone-900 font-display">
                  {checkoutStep === 'confirmed' ? 'Order Confirmed' : checkoutStep === 'checkout-review' ? 'Checkout Review' : 'Shopping Cart'}
                </h2>
                <span className="text-xs text-stone-500">
                  {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} · Destination: {userCountry.name}
                </span>
              </div>
            </div>
            <button
              onClick={handleResetAndClose}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {checkoutStep === 'confirmed' ? (
              // Order Success State
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-[#06281E] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-emerald-700" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-stone-900 font-display">Payment Successful & Order Placed!</h3>
                  <div className="text-xs font-mono font-semibold text-emerald-800 mt-1">Reference: {orderRef}</div>
                  <div className="text-[11px] text-stone-500 mt-0.5">Paid via {paymentMethodUsed}</div>
                </div>
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-left text-xs space-y-2 text-stone-700">
                  <div className="font-semibold text-emerald-950 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>Inspection Case Created Automatically</span>
                  </div>
                  <p className="text-stone-600 leading-relaxed">
                    Your payment has been securely authorized and funds held in marketplace escrow. Items have been routed to the assigned physical hub for verification before dispatch to {userCity}, {userCountry.name}.
                  </p>
                </div>
                <div className="space-y-2 pt-2">
                  {onTrackOrder && (
                    <button
                      type="button"
                      onClick={() => {
                        const targetRef = orderRef || 'DM-942188';
                        handleResetAndClose();
                        onTrackOrder(targetRef);
                      }}
                      className="w-full py-2.5 px-4 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <Truck className="w-4 h-4" />
                      <span>Track Shipment & Inspection Timeline</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="w-full py-2.5 px-4 bg-[#06281E] text-white rounded-xl text-xs font-semibold hover:bg-[#0A4234] transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            ) : checkoutStep === 'checkout-review' ? (
              // Checkout Review Step
              <div className="space-y-4 text-xs">
                {/* Destination Confirmation */}
                <div className="p-3.5 rounded-xl border border-stone-200 bg-stone-50 space-y-1">
                  <span className="font-semibold text-stone-500 uppercase tracking-wider text-[10px]">1. Delivery Destination</span>
                  <div className="font-bold text-stone-900 flex items-center gap-1.5 text-sm">
                    <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{userCity}, {userCountry.name}</span>
                  </div>
                  <div className="text-stone-500 text-[11px]">Diaspora Air & Land Corridor · 3-5 business days</div>
                </div>

                {/* Verification Notice */}
                <div className="p-3.5 rounded-xl border border-emerald-900/20 bg-emerald-50/70 space-y-1.5">
                  <div className="font-semibold text-emerald-950 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>2. Physical Hub Quality Verification</span>
                  </div>
                  <p className="text-stone-600 text-[11px]">
                    Items pass authorized inspection hub before courier release. Payment is captured securely upon order placement.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenTrustModal}
                    className="text-emerald-800 underline font-semibold text-[11px]"
                  >
                    View inspection checklist
                  </button>
                </div>

                {/* Summary Table */}
                <div className="border border-stone-200 rounded-xl p-3.5 space-y-2">
                  <div className="font-semibold text-stone-900 text-xs">3. Cost Breakdown</div>
                  <div className="flex justify-between text-stone-600">
                    <span>Products Subtotal</span>
                    <span className="font-mono tabular-nums">{userCountry.currencySymbol}{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Express International Shipping</span>
                    <span className="font-mono tabular-nums">
                      {shipping === 0 ? <span className="text-emerald-700 font-semibold">FREE (Over $150)</span> : `${userCountry.currencySymbol}${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Physical Hub Inspection Fee</span>
                    <span className="text-emerald-700 font-semibold">Covered by Platform</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Marketplace Service & Protection</span>
                    <span className="font-mono tabular-nums">{userCountry.currencySymbol}{serviceFee}</span>
                  </div>
                  <div className="pt-2 border-t border-stone-200 flex justify-between font-bold text-stone-900 text-sm">
                    <span>Total Amount</span>
                    <span className="font-mono tabular-nums text-base text-[#06281E]">
                      {userCountry.currencySymbol}{total.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 transition-colors"
                  >
                    Back to Cart
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenGateway}
                    className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#06281E] hover:bg-[#0A4234] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Proceed to Secure Payment</span>
                  </button>
                </div>
              </div>
            ) : cartItems.length === 0 ? (
              // Empty State
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-stone-800 text-sm font-display">Your cart is empty</h3>
                  <p className="text-xs text-stone-500 mt-1 max-w-xs mx-auto">
                    Explore authentic African foods, fashion, crafts, and wellness with verified hub inspection.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#06281E] rounded-lg hover:bg-[#0A4234] transition-colors"
                >
                  Discover Marketplace
                </button>
              </div>
            ) : (
              // Cart Items List
              <div className="space-y-3">
                {cartItems.map((item) => {
                  const itemPrice = Math.round(item.product.price * userCountry.exchangeRateToUSD);
                  return (
                    <div
                      key={item.product.id}
                      className="flex gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200"
                    >
                      <div className="w-16 h-16 rounded-lg bg-stone-200 overflow-hidden shrink-0 flex items-center justify-center">
                        {item.product.images[0] ? (
                          <img
                            src={item.product.images[0]}
                            alt={item.product.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ShoppingBag className="w-6 h-6 text-stone-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-semibold text-stone-900 truncate">
                            {item.product.title}
                          </h4>
                          <div className="text-[11px] text-stone-500 truncate">
                            {item.product.brand} · {item.product.city}
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs font-bold text-stone-900 font-mono tabular-nums">
                            {userCountry.currencySymbol}{itemPrice.toLocaleString()}
                          </span>

                          <div className="flex items-center gap-2">
                            {/* Stepper */}
                            <div className="flex items-center border border-stone-300 rounded bg-white">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                                className="px-2 py-0.5 text-xs text-stone-600 hover:bg-stone-100"
                              >
                                -
                              </button>
                              <span className="px-2 text-xs font-mono font-semibold text-stone-800">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="px-2 py-0.5 text-xs text-stone-600 hover:bg-stone-100"
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.product.id)}
                              className="text-stone-400 hover:text-rose-600 transition-colors p-1"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Free Shipping Progress */}
                <div className="p-3 bg-emerald-50/70 border border-emerald-200/60 rounded-xl text-xs space-y-1">
                  <div className="flex items-center justify-between font-semibold text-emerald-950">
                    <span className="flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Free Hub & Express Delivery</span>
                    </span>
                    <span>{rawSubtotalUSD >= 150 ? 'Unlocked!' : `$${Math.max(0, 150 - rawSubtotalUSD)} to unlock`}</span>
                  </div>
                  <div className="w-full bg-emerald-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-700 h-full rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (rawSubtotalUSD / 150) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Checkout Strip */}
          {checkoutStep === 'cart' && cartItems.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-stone-200 bg-stone-50 space-y-3">
              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{userCountry.currencySymbol}{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Inspection & Authentication</span>
                  <span className="text-emerald-700 font-semibold">Included</span>
                </div>
                <div className="flex justify-between font-bold text-stone-900 text-sm pt-1 border-t border-stone-200">
                  <span>Estimated Total</span>
                  <span className="font-mono tabular-nums text-base text-[#06281E]">
                    {userCountry.currencySymbol}{total.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#06281E] hover:bg-[#0A4234] transition-all flex items-center justify-center gap-2 shadow-xs"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-center text-stone-400 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Buyer Protection with Hub Gatekeeping</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Payment Gateway Modal */}
      <PaymentGatewayModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        totalAmount={total}
        userCountry={userCountry}
        userCity={userCity}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};
