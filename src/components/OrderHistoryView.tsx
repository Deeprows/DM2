import React, { useState } from 'react';
import { Package, Truck, CheckCircle2, Clock, Calendar, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';
import { CountryConfig } from '../types/marketplace';

export interface PastOrder {
  id: string;
  orderRef: string;
  date: string;
  items: {
    title: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  totalAmount: number;
  currencySymbol: string;
  status: 'Delivered' | 'In Transit' | 'Hub Inspection Passed';
  destinationCity: string;
  destinationCountry: string;
}

interface OrderHistoryViewProps {
  userCountry: CountryConfig;
  userCity: string;
  onTrackOrder: (orderRef: string) => void;
}

const SAMPLE_PAST_ORDERS: PastOrder[] = [
  {
    id: 'ord-01',
    orderRef: 'DM-942188',
    date: 'Nov 22, 2026',
    items: [
      {
        title: 'Authentic Nigerian Honey Bean (Oloyin) - 5kg Premium Bag',
        price: 34,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
      },
    ],
    totalAmount: 68,
    currencySymbol: '$',
    status: 'Delivered',
    destinationCity: 'London',
    destinationCountry: 'United Kingdom',
  },
  {
    id: 'ord-02',
    orderRef: 'DM-882310',
    date: 'Nov 15, 2026',
    items: [
      {
        title: 'Hand-Woven Bolgatanga Elephant Grass Market Basket',
        price: 45,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=400',
      },
      {
        title: 'Raw Unrefined Organic Shea Butter from Tamale - 500g',
        price: 18,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1608248597359-f5383a54b383?auto=format&fit=crop&q=80&w=400',
      },
    ],
    totalAmount: 63,
    currencySymbol: '$',
    status: 'Delivered',
    destinationCity: 'London',
    destinationCountry: 'United Kingdom',
  },
];

export const OrderHistoryView: React.FC<OrderHistoryViewProps> = ({
  userCountry,
  userCity,
  onTrackOrder,
}) => {
  const [orders, setOrders] = useState<PastOrder[]>(SAMPLE_PAST_ORDERS);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-stone-900 font-display flex items-center gap-2">
          <Package className="w-5 h-5 text-emerald-700" />
          <span>My Completed & Active Orders ({orders.length})</span>
        </h2>
        <span className="text-xs text-stone-500">
          Hub Inspected & Escrow Protected
        </span>
      </div>

      <div className="space-y-3">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-xl border border-stone-200 p-4 shadow-xs space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-stone-100 text-xs">
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-[#06281E] bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  {order.orderRef}
                </span>
                <span className="text-stone-500 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-stone-400" />
                  <span>{order.date}</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{order.status}</span>
                </span>
              </div>
            </div>

            {/* Items inside order */}
            <div className="space-y-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-12 h-12 rounded-lg object-cover border border-stone-200 shrink-0"
                    />
                    <div>
                      <h4 className="font-semibold text-stone-900 line-clamp-1">{item.title}</h4>
                      <div className="text-[11px] text-stone-500">
                        Qty: {item.quantity} · Destination: {order.destinationCity}, {order.destinationCountry}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-stone-950 shrink-0">
                    {order.currencySymbol}{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
              <div className="text-stone-600 font-medium">
                Total Paid: <span className="font-mono font-bold text-stone-950">{order.currencySymbol}{order.totalAmount}</span>
              </div>
              <button
                type="button"
                onClick={() => onTrackOrder(order.orderRef)}
                className="px-3 py-1.5 bg-[#06281E] hover:bg-[#0A4234] text-white rounded-lg font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Truck className="w-3.5 h-3.5 text-amber-300" />
                <span>Track Hub Progress</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
