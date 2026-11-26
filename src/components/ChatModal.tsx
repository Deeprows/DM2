import React, { useState } from 'react';
import { X, Send, ShieldCheck, MessageCircle, CheckCheck, Paperclip, Sparkles } from 'lucide-react';
import { Product } from '../types/marketplace';

export interface ChatMessage {
  id: string;
  sender: 'buyer' | 'seller';
  text: string;
  timestamp: string;
  read: boolean;
}

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  sellerName: string;
  sellerCity: string;
  product?: Product | null;
}

export const ChatModal: React.FC<ChatModalProps> = ({
  isOpen,
  onClose,
  sellerName,
  sellerCity,
  product,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'seller',
      text: `Hello! Welcome to ${sellerName}'s storefront in ${sellerCity}. How can I help you with our verified authentic items today?`,
      timestamp: 'Just now',
      read: true,
    },
    ...(product ? [{
      id: 'm-product',
      sender: 'buyer' as const,
      text: `Hi, I'm inquiring about "${product.title}" (${product.price} USD). Is this currently in stock at the inspection hub?`,
      timestamp: 'Just now',
      read: true,
    }, {
      id: 'm-seller-reply',
      sender: 'seller' as const,
      text: `Yes! ${product.title} is fully in stock and verified ready for express hub dispatch.`,
      timestamp: 'Just now',
      read: true,
    }] : []),
  ]);

  const [inputText, setInputText] = useState('');

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'buyer',
      text: inputText.trim(),
      timestamp: 'Just now',
      read: true,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Simulated automated seller response
    setTimeout(() => {
      const sellerReply: ChatMessage = {
        id: `msg-reply-${Date.now()}`,
        sender: 'seller',
        text: `Thanks for your message! We've noted your request and our logistics team at the hub will ensure secure packaging.`,
        timestamp: 'Just now',
        read: true,
      };
      setMessages((prev) => [...prev, sellerReply]);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col h-[600px] max-h-[85vh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="chat-modal-title"
      >
        {/* Chat Header */}
        <div className="bg-[#06281E] text-white p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-white text-sm">
                {sellerName.slice(0, 2).toUpperCase()}
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#06281E]"></span>
            </div>
            <div>
              <h3 id="chat-modal-title" className="font-bold text-sm sm:text-base font-display flex items-center gap-1.5">
                <span>{sellerName}</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </h3>
              <p className="text-[11px] text-stone-300">
                Verified Seller · {sellerCity} · Response time &lt; 1 hour
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Safety Warning Banner */}
        <div className="bg-amber-50 px-4 py-2 border-b border-amber-200 text-[11px] text-amber-900 flex items-center gap-2 shrink-0">
          <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
          <span>Keep all payments on Diaspora Mall escrow for full buyer protection.</span>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-stone-50">
          {messages.map((msg) => {
            const isBuyer = msg.sender === 'buyer';
            return (
              <div
                key={msg.id}
                className={`flex ${isBuyer ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs space-y-1 shadow-xs ${
                  isBuyer 
                    ? 'bg-[#06281E] text-white rounded-br-xs' 
                    : 'bg-white text-stone-900 border border-stone-200 rounded-bl-xs'
                }`}>
                  <p className="leading-relaxed">{msg.text}</p>
                  <div className={`flex items-center justify-end gap-1 text-[10px] ${
                    isBuyer ? 'text-emerald-300' : 'text-stone-400'
                  }`}>
                    <span>{msg.timestamp}</span>
                    {isBuyer && <CheckCheck className="w-3 h-3" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Product Attachment Preview if product passed */}
        {product && (
          <div className="px-4 py-2 bg-white border-t border-stone-100 flex items-center gap-3 shrink-0 text-xs">
            <img src={product.images[0]} alt={product.title} className="w-9 h-9 rounded object-cover" />
            <div className="truncate flex-1">
              <span className="text-[10px] text-stone-400 font-semibold block uppercase">Inquiring about</span>
              <span className="font-semibold text-stone-900 truncate block">{product.title}</span>
            </div>
            <span className="font-mono font-bold text-[#06281E]">${product.price}</span>
          </div>
        )}

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-stone-200 flex items-center gap-2 shrink-0">
          <button
            type="button"
            className="p-2 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-100 transition-colors"
            title="Attach photo"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your message to the seller..."
            className="flex-1 px-3.5 py-2 text-xs bg-stone-100 border border-stone-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#06281E]"
          />

          <button
            type="submit"
            className="p-2.5 bg-[#06281E] hover:bg-[#0A4234] text-white rounded-xl transition-colors shadow-xs"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
