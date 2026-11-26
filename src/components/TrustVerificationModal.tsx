import React from 'react';
import { X, ShieldCheck, CheckCircle2, Building2, Eye, ShieldAlert, Award, ArrowRight } from 'lucide-react';
import { INSPECTION_HUBS } from '../data/mockMarketplaceData';

interface TrustVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreProducts?: () => void;
}

export const TrustVerificationModal: React.FC<TrustVerificationModalProps> = ({
  isOpen,
  onClose,
  onExploreProducts,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="trust-modal-title"
      >
        {/* Header Banner */}
        <div className="bg-[#06281E] text-white p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
          
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Diaspora Mall Trust & Verification Architecture</span>
          </div>

          <h2 id="trust-modal-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2 font-display">
            Trade with absolute confidence across borders.
          </h2>
          <p className="text-sm sm:text-base text-stone-300 max-w-2xl leading-relaxed">
            Unlike unmoderated classifieds or generic websites, Diaspora Mall is built on strict physical hub examination, remote verification, and seller accountability.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[75vh] overflow-y-auto">
          {/* Two Verification Methods */}
          <section>
            <h3 className="text-lg font-bold text-stone-900 mb-4 font-display">
              Two Rigorous Verification Methods
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Physical Hub Inspection */}
              <div className="p-5 rounded-xl border border-emerald-900/20 bg-emerald-50/50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-[#06281E] text-emerald-300">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 text-sm sm:text-base">1. Physical Hub Inspection</h4>
                    <span className="text-xs text-emerald-800 font-medium">On-site Staff Examination</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-3">
                  Eligible high-value items, textiles, and certified electronics are delivered to an authorized Diaspora Mall inspection hub. Staff inspect fabric density, authenticity stamps, functional condition, and seal items before dispatch.
                </p>
                <ul className="text-xs text-stone-700 space-y-1.5 border-t border-emerald-200/60 pt-3">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Physical touch, weight & weave density check</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Serial number / IMEI & authenticity guild seal registry</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Tamper-evident packaging with tracked hub handover</span>
                  </li>
                </ul>
              </div>

              {/* Remote Verification */}
              <div className="p-5 rounded-xl border border-stone-200 bg-stone-50/60">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-stone-800 text-stone-200">
                    <Eye className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 text-sm sm:text-base">2. Remote Verification</h4>
                    <span className="text-xs text-stone-600 font-medium">Document & High-Res Media Review</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-3">
                  For regional artisans and fast-turnaround lots, certified inspectors analyze multi-angle macro photographs, video recordings, provenance receipts, and batch production certificates before approval.
                </p>
                <ul className="text-xs text-stone-700 space-y-1.5 border-t border-stone-200 pt-3">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                    <span>Multi-angle high resolution photo & video audit</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                    <span>Clearly labeled as Remote Verification (never misstated)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                    <span>Seller accountability & strict dispute liability</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Verification Badges Explained */}
          <section className="bg-stone-50 rounded-xl p-5 border border-stone-200">
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wide mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D97706]" />
              <span>Distinct Badge Meanings (No Fake Labels)</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="bg-white p-3 rounded-lg border border-stone-200">
                <div className="font-semibold text-emerald-900 flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Product Inspected</span>
                </div>
                <p className="text-stone-500">
                  Item physically received and passed comprehensive checklist at an authorized hub.
                </p>
              </div>
              <div className="bg-white p-3 rounded-lg border border-stone-200">
                <div className="font-semibold text-stone-900 flex items-center gap-1.5 mb-1">
                  <Eye className="w-3.5 h-3.5 text-stone-600" />
                  <span>Remote Verified</span>
                </div>
                <p className="text-stone-500">
                  Photographic, documentary, and batch provenance verified by compliance staff.
                </p>
              </div>
              <div className="bg-white p-3 rounded-lg border border-stone-200">
                <div className="font-semibold text-stone-900 flex items-center gap-1.5 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                  <span>Seller Verified</span>
                </div>
                <p className="text-stone-500">
                  Merchant government business registration, physical address, and identity confirmed.
                </p>
              </div>
              <div className="bg-white p-3 rounded-lg border border-stone-200">
                <div className="font-semibold text-stone-900 flex items-center gap-1.5 mb-1">
                  <Award className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Order Cleared</span>
                </div>
                <p className="text-stone-500">
                  Specific transaction reached completion condition with confirmed buyer delivery.
                </p>
              </div>
            </div>
          </section>

          {/* Active Physical Hub Network */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-stone-900 font-display">
                Active Physical Hub Network
              </h3>
              <span className="text-xs text-stone-500">5 Operational International Locations</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {INSPECTION_HUBS.map((hub) => (
                <div key={hub.id} className="p-3.5 rounded-lg border border-stone-200 bg-white hover:border-emerald-700/40 transition-colors">
                  <div className="flex items-start justify-between mb-1.5">
                    <span className="font-semibold text-stone-900 text-xs sm:text-sm">{hub.name}</span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-800 font-medium px-1.5 py-0.5 rounded-sm">
                      {hub.status}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 mb-2">{hub.address}</p>
                  <div className="text-[11px] text-stone-600 flex items-center justify-between border-t border-stone-100 pt-2">
                    <span>{hub.operatingHours}</span>
                    <span className="font-medium text-stone-700">{hub.staffCount} Staff</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Anti-Fraud Warning */}
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900">
              <span className="font-semibold">Trade With Trust Policy: </span>
              Always transact through Diaspora Mall's protected payment orchestration. Never send money off-platform via direct bank transfer, WhatsApp, or cash before verification passes. Diaspora Mall buyer protection only applies to on-platform orders.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-stone-500 text-center sm:text-left">
            Have questions about an inspection case? Contact <span className="font-medium text-stone-800">trust@diasporamall.com</span>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2 text-xs font-semibold text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-100 transition-colors"
            >
              Close
            </button>
            {onExploreProducts && (
              <button
                onClick={() => {
                  onClose();
                  onExploreProducts();
                }}
                className="flex-1 sm:flex-none px-4 py-2 text-xs font-semibold text-white bg-[#06281E] hover:bg-[#0A4234] rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Browse Verified Goods</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
