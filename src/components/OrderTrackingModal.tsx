import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Plane, 
  Truck, 
  CheckCircle2, 
  Package, 
  Building2, 
  Clock, 
  Copy, 
  Check, 
  ExternalLink, 
  ChevronRight, 
  MapPin, 
  Shield, 
  AlertCircle 
} from 'lucide-react';
import { OrderTrackingInfo, TrackingStep } from '../types/marketplace';
import { SAMPLE_TRACKING_ORDERS } from '../data/mockMarketplaceData';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeOrder?: OrderTrackingInfo | null;
  onOpenTrustModal?: () => void;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  onClose,
  activeOrder,
  onOpenTrustModal,
}) => {
  // Support switching between mock orders or custom order
  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    activeOrder?.orderId || SAMPLE_TRACKING_ORDERS[0].orderId
  );
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Determine which order info to show
  const currentOrder: OrderTrackingInfo =
    (activeOrder && activeOrder.orderId === selectedOrderId)
      ? activeOrder
      : (SAMPLE_TRACKING_ORDERS.find((o) => o.orderId === selectedOrderId) || SAMPLE_TRACKING_ORDERS[0]);

  const handleCopyTracking = () => {
    navigator.clipboard.writeText(currentOrder.trackingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStepIcon = (step: TrackingStep, status: 'completed' | 'current' | 'upcoming') => {
    switch (step) {
      case 'ORDER_PLACED':
        return <Package className="w-4 h-4" />;
      case 'HUB_INTAKE':
        return <Building2 className="w-4 h-4" />;
      case 'QUALITY_INSPECTED':
        return <ShieldCheck className="w-4 h-4" />;
      case 'IN_TRANSIT':
        return <Plane className="w-4 h-4" />;
      case 'OUT_FOR_DELIVERY':
        return <Truck className="w-4 h-4" />;
      case 'DELIVERED':
        return <CheckCircle2 className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusBadge = (status: TrackingStep) => {
    switch (status) {
      case 'IN_TRANSIT':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-200">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            In Transit (Air Corridor)
          </span>
        );
      case 'QUALITY_INSPECTED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-900 border border-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            Quality Inspected & Cleared
          </span>
        );
      case 'DELIVERED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
            Delivered & Completed
          </span>
        );
      case 'HUB_INTAKE':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200">
            <Building2 className="w-3.5 h-3.5 text-amber-700" />
            At Origin Inspection Hub
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-stone-100 text-stone-800 border border-stone-200">
            Order Processing
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-tracking-title"
      >
        {/* Header Strip */}
        <div className="bg-[#06281E] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close tracking modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3 pr-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Shipment Tracking</span>
              </div>
              <h2 id="order-tracking-title" className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
                Order #{currentOrder.orderId}
              </h2>
            </div>
            <div>{getStatusBadge(currentOrder.currentStatus)}</div>
          </div>

          {/* Quick Tracking Code Row */}
          <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-white/10 text-xs text-stone-300">
            <div className="flex items-center gap-2">
              <span className="text-stone-400">Tracking Code:</span>
              <span className="font-mono font-bold text-white bg-white/10 px-2 py-0.5 rounded">
                {currentOrder.trackingNumber}
              </span>
              <button
                type="button"
                onClick={handleCopyTracking}
                className="p-1 hover:text-white transition-colors"
                title="Copy tracking number"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <span aria-hidden="true" className="text-white/20">·</span>
            <div>
              <span className="text-stone-400">Carrier: </span>
              <span className="text-white font-medium">{currentOrder.courierName}</span>
            </div>
            <span aria-hidden="true" className="text-white/20">·</span>
            <div>
              <span className="text-stone-400">Est. Arrival: </span>
              <span className="text-emerald-300 font-semibold">{currentOrder.estimatedDeliveryDate}</span>
            </div>
          </div>
        </div>

        {/* Demo Order Scenario Switcher (allows user to see multiple simulated order states!) */}
        <div className="bg-stone-100 p-2.5 px-6 border-b border-stone-200 flex items-center justify-between gap-2 overflow-x-auto text-xs">
          <span className="text-stone-500 font-medium whitespace-nowrap">Simulate Shipment Stage:</span>
          <div className="flex items-center gap-1.5 shrink-0">
            {SAMPLE_TRACKING_ORDERS.map((ord) => (
              <button
                key={ord.orderId}
                type="button"
                onClick={() => setSelectedOrderId(ord.orderId)}
                className={`px-3 py-1 rounded-lg font-medium transition-all text-xs whitespace-nowrap ${
                  selectedOrderId === ord.orderId
                    ? 'bg-[#06281E] text-white shadow-xs'
                    : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
                }`}
              >
                {ord.orderId} · {ord.currentStatus === 'IN_TRANSIT' ? 'In Transit' : ord.currentStatus === 'QUALITY_INSPECTED' ? 'Quality Inspected' : 'Delivered'}
              </button>
            ))}
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[72vh] overflow-y-auto">
          {/* Order Details & Origin/Destination Summary */}
          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/70 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Product Snapshot */}
            <div className="flex items-center gap-3.5 w-full sm:w-auto">
              <div className="w-16 h-16 rounded-lg bg-white border border-stone-200 overflow-hidden shrink-0 flex items-center justify-center">
                <img
                  src={currentOrder.product.images[0]}
                  alt={currentOrder.product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-stone-900 text-xs sm:text-sm line-clamp-1">
                  {currentOrder.product.title}
                </h3>
                <div className="text-xs text-stone-500 mt-0.5">
                  Merchant: <strong className="text-stone-700">{currentOrder.product.sellerName}</strong>
                </div>
                <div className="text-xs font-mono font-bold text-stone-900 mt-1">
                  Qty: {currentOrder.quantity} · Total: ${currentOrder.totalPaid} {currentOrder.currency} (Escrow Secured)
                </div>
              </div>
            </div>

            {/* Route Vector */}
            <div className="w-full sm:w-auto border-t sm:border-t-0 sm:border-l border-stone-200 pt-3 sm:pt-0 sm:pl-6 text-xs space-y-1 shrink-0">
              <div className="flex items-center gap-1.5 text-stone-600">
                <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span className="font-medium text-stone-900">Origin Hub:</span> {currentOrder.originHub}
              </div>
              <div className="flex items-center gap-1.5 text-stone-600">
                <MapPin className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                <span className="font-medium text-stone-900">Destination:</span> {currentOrder.destinationCity}, {currentOrder.destinationCountry}
              </div>
            </div>
          </div>

          {/* Simulated Shipment Timeline Rail */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 font-display">
                Shipment & Inspection Timeline
              </h3>
              <span className="text-xs text-emerald-800 font-medium flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Chain of Custody Verified
              </span>
            </div>

            <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-stone-200">
              {currentOrder.events.map((event, idx) => {
                const isCompleted = event.status === 'completed';
                const isCurrent = event.status === 'current';
                const isUpcoming = event.status === 'upcoming';

                return (
                  <div key={idx} className="relative group">
                    {/* Step Icon Node */}
                    <div
                      className={`absolute -left-6 sm:-left-8 top-0.5 w-6 sm:w-7 h-6 sm:h-7 rounded-full flex items-center justify-center ring-4 ring-white transition-all ${
                        isCompleted
                          ? 'bg-[#06281E] text-emerald-400'
                          : isCurrent
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                          : 'bg-stone-200 text-stone-400'
                      }`}
                    >
                      {getStepIcon(event.step, event.status)}
                    </div>

                    {/* Step Content */}
                    <div className={`p-4 rounded-xl border transition-all ${
                      isCurrent
                        ? 'bg-blue-50/50 border-blue-200 shadow-xs'
                        : isCompleted
                        ? 'bg-white border-stone-200/90'
                        : 'bg-stone-50/40 border-stone-200/60 opacity-60'
                    }`}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                        <div className="flex items-center gap-2">
                          <h4 className={`text-sm font-bold ${
                            isCurrent ? 'text-blue-950 font-display' : isCompleted ? 'text-stone-900' : 'text-stone-600'
                          }`}>
                            {event.title}
                          </h4>
                          {isCurrent && (
                            <span className="text-[10px] bg-blue-600 text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                              Current Milestone
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-stone-500 font-mono">
                          {event.timestamp}
                        </span>
                      </div>

                      <div className="text-xs text-stone-500 flex items-center gap-1.5 mb-2">
                        <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                        <span>{event.location}</span>
                      </div>

                      <p className="text-xs text-stone-600 leading-relaxed">
                        {event.description}
                      </p>

                      {/* Special Quality Inspection Details Box if present */}
                      {event.inspectionDetails && (
                        <div className="mt-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200/80 text-xs space-y-1.5">
                          <div className="flex items-center justify-between text-emerald-950 font-semibold">
                            <span className="flex items-center gap-1.5">
                              <ShieldCheck className="w-4 h-4 text-emerald-700" />
                              <span>Physical Quality Inspection Certificate</span>
                            </span>
                            <span className="text-[10px] font-mono text-emerald-800">
                              {event.inspectionDetails.inspectorId}
                            </span>
                          </div>
                          <ul className="text-[11px] text-stone-700 space-y-1 pt-1 border-t border-emerald-200/60">
                            {event.inspectionDetails.checklistPassed.map((item, i) => (
                              <li key={i} className="flex items-center gap-1.5">
                                <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Trust Guarantees Explainer Strip */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong className="text-stone-900 block">Escrow Protected Funds</strong>
                <span className="text-stone-500 text-[11px]">
                  Merchant payment is released only after the item clears inspection and buyer delivery is confirmed.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Building2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong className="text-stone-900 block">Physical Hub Chain of Custody</strong>
                <span className="text-stone-500 text-[11px]">
                  All high-value goods and textiles are physically screened and sealed at accredited Diaspora Mall hubs.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="text-stone-500 text-center sm:text-left">
            Need urgent courier assistance? Contact <strong className="text-stone-800">logistics@diasporamall.com</strong>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {onOpenTrustModal && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenTrustModal();
                }}
                className="flex-1 sm:flex-none px-4 py-2 font-semibold text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-100 transition-colors"
              >
                Verification Standards
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2 font-semibold text-white bg-[#06281E] hover:bg-[#0A4234] rounded-lg transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
