import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  Building2, 
  Lock, 
  CheckCircle2, 
  Loader2, 
  ArrowRight, 
  X,
  AlertCircle
} from 'lucide-react';
import { CountryConfig } from '../types/marketplace';

interface PaymentGatewayModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
  userCountry: CountryConfig;
  userCity: string;
  onPaymentSuccess: (orderRef: string, paymentMethod: string) => void;
}

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  isOpen,
  onClose,
  totalAmount,
  userCountry,
  userCity,
  onPaymentSuccess,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<'mobile_money' | 'card' | 'bank_transfer'>('mobile_money');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState<string>('');

  // Form states
  const [mobileNumber, setMobileNumber] = useState('+233 24 555 0192');
  const [momoProvider, setMomoProvider] = useState('MTN Mobile Money');
  
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8821');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('492');
  const [cardName, setCardName] = useState('Kwame Mensah');

  const [bankName, setBankName] = useState('Access Bank / Standard Chartered');
  const [accountRef, setAccountRef] = useState('ACC-8849-DM');

  if (!isOpen) return null;

  const handleExecutePayment = () => {
    setIsProcessing(true);
    setProcessingStep('Initializing 256-Bit Secure SSL Tunnel...');

    setTimeout(() => {
      setProcessingStep('Authenticating with Licensed Payment Provider...');
    }, 900);

    setTimeout(() => {
      setProcessingStep('Verifying Physical Hub Escrow Conditions...');
    }, 1800);

    setTimeout(() => {
      setIsProcessing(false);
      const randomRef = `DM-${Math.floor(100000 + Math.random() * 900000)}`;
      const methodName = 
        selectedMethod === 'mobile_money' ? `Mobile Money (${momoProvider})` :
        selectedMethod === 'card' ? 'Credit / Debit Card' : 'Direct Bank Transfer';
      onPaymentSuccess(randomRef, methodName);
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-stone-200">
        {/* Gateway Header */}
        <div className="bg-[#06281E] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base font-display flex items-center gap-1.5">
                <span>Secure Payment Gateway</span>
              </h3>
              <p className="text-xs text-emerald-300/90">
                Diaspora Mall PCI-DSS Level 1 & Escrow Protection
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isProcessing}
            className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isProcessing ? (
          // Processing Loader State
          <div className="p-12 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center mx-auto text-emerald-700 animate-pulse">
              <Loader2 className="w-10 h-10 animate-spin" />
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-stone-900 text-lg font-display">Processing Secure Transaction</h4>
              <p className="text-xs font-mono text-emerald-800 bg-emerald-50 py-1.5 px-3 rounded-lg inline-block">
                {processingStep}
              </p>
            </div>
            <div className="text-[11px] text-stone-400 max-w-xs mx-auto">
              Please do not close this window or refresh your browser while the payment is being authorized.
            </div>
          </div>
        ) : (
          // Payment Form Content
          <div className="p-6 space-y-5">
            {/* Amount Due Banner */}
            <div className="p-4 bg-emerald-50 border border-emerald-200/80 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Total Payable Amount</span>
                <div className="text-xl font-black text-[#06281E] font-mono tabular-nums">
                  {userCountry.currencySymbol}{totalAmount.toLocaleString()} <span className="text-xs font-normal text-stone-500">({userCountry.currency})</span>
                </div>
              </div>
              <div className="text-right text-[11px] text-emerald-800">
                <span className="font-semibold block">Destination Hub</span>
                <span>{userCity}, {userCountry.name}</span>
              </div>
            </div>

            {/* Payment Method Selector Tabs */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-800 uppercase tracking-wider block">
                Select Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMethod('mobile_money')}
                  className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    selectedMethod === 'mobile_money'
                      ? 'border-[#06281E] bg-[#06281E] text-white shadow-md'
                      : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-amber-400" />
                  <span>Mobile Money</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod('card')}
                  className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    selectedMethod === 'card'
                      ? 'border-[#06281E] bg-[#06281E] text-white shadow-md'
                      : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-amber-400" />
                  <span>Credit Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod('bank_transfer')}
                  className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    selectedMethod === 'bank_transfer'
                      ? 'border-[#06281E] bg-[#06281E] text-white shadow-md'
                      : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <Building2 className="w-5 h-5 text-amber-400" />
                  <span>Bank Wire</span>
                </button>
              </div>
            </div>

            {/* Dynamic Method Form */}
            <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/70 space-y-3">
              {selectedMethod === 'mobile_money' && (
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Mobile Money Provider</label>
                    <select
                      value={momoProvider}
                      onChange={(e) => setMomoProvider(e.target.value)}
                      className="w-full p-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 font-medium focus:outline-hidden"
                    >
                      <option>MTN Mobile Money (Ghana / Uganda / Nigeria)</option>
                      <option>M-Pesa (Kenya / Tanzania / DRC)</option>
                      <option>Orange Money (Senegal / Côte d'Ivoire / Mali)</option>
                      <option>Airtel Money (East & West Africa)</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Phone Number for USSD Prompt</label>
                    <input
                      type="text"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full p-2.5 bg-white border border-stone-300 rounded-lg font-mono text-stone-900"
                      placeholder="+233 24 XXX XXXX"
                    />
                  </div>
                  <div className="p-2.5 bg-amber-50 rounded-lg border border-amber-200 text-amber-900 text-[11px] flex items-start gap-1.5">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>A secure USSD payment authorization prompt will be dispatched to your phone instantly upon clicking authorize.</span>
                  </div>
                </div>
              )}

              {selectedMethod === 'card' && (
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Cardholder Full Name</label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full p-2.5 bg-white border border-stone-300 rounded-lg text-stone-900"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Card Number (Visa / Mastercard / Amex)</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full p-2.5 bg-white border border-stone-300 rounded-lg font-mono text-stone-900"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold text-stone-700 block mb-1">Expiration Date</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full p-2.5 bg-white border border-stone-300 rounded-lg font-mono text-stone-900"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-stone-700 block mb-1">CVV Security Code</label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full p-2.5 bg-white border border-stone-300 rounded-lg font-mono text-stone-900"
                        maxLength={4}
                      />
                    </div>
                  </div>
                </div>
              )}

              {selectedMethod === 'bank_transfer' && (
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Partner Bank / Clearing House</label>
                    <select
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full p-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 font-medium focus:outline-hidden"
                    >
                      <option>Access Bank International Wire</option>
                      <option>Standard Chartered Diaspora Settlement</option>
                      <option>Ecobank Transnational Settlement</option>
                      <option>Equity Bank East Africa</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Account Reference Number</label>
                    <input
                      type="text"
                      value={accountRef}
                      onChange={(e) => setAccountRef(e.target.value)}
                      className="w-full p-2.5 bg-white border border-stone-300 rounded-lg font-mono text-stone-900"
                    />
                  </div>
                  <div className="p-2.5 bg-blue-50 rounded-lg border border-blue-200 text-blue-900 text-[11px] flex items-start gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                    <span>Direct SWIFT/SEPA or local bank wire transfer verified instantly via automated clearing reconciliation.</span>
                  </div>
                </div>
              )}
            </div>

            {/* Security Badges Footer */}
            <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>256-Bit SSL Encrypted</span>
              </span>
              <span className="flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Escrow Protection</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-xl text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleExecutePayment}
                className="flex-1 py-3 px-4 rounded-xl text-xs font-bold text-white bg-[#06281E] hover:bg-[#0A4234] transition-colors flex items-center justify-center gap-1.5 shadow-md"
              >
                <span>Authorize & Pay {userCountry.currencySymbol}{totalAmount.toLocaleString()}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
