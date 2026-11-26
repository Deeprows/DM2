import React from 'react';
import { X, Check, ShieldCheck, Package, Store, BellRing, Sparkles } from 'lucide-react';
import { NotificationItem } from '../types/marketplace';

interface NotificationsPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onOpenTracking?: (orderId: string) => void;
}

export const NotificationsPopover: React.FC<NotificationsPopoverProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
  onOpenTracking,
}) => {
  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-12 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
      {/* Header */}
      <div className="p-3.5 bg-stone-50 border-b border-stone-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BellRing className="w-4 h-4 text-emerald-800" />
          <span className="text-xs font-bold text-stone-900 font-display">Notifications & Verification Alerts</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onMarkAllRead}
            className="text-[11px] font-semibold text-emerald-800 hover:text-emerald-950 px-2 py-0.5 rounded hover:bg-emerald-50 transition-colors"
          >
            Mark all read
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="max-h-80 overflow-y-auto divide-y divide-stone-100">
        {notifications.length === 0 ? (
          <div className="py-8 text-center text-xs text-stone-400">
            No notifications at this time
          </div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                if ((n.type === 'verification' || n.type === 'order') && onOpenTracking) {
                  onClose();
                  onOpenTracking('DM-942188');
                }
              }}
              className={`p-3.5 hover:bg-stone-50 transition-colors flex gap-3 text-xs ${
                (n.type === 'verification' || n.type === 'order') && onOpenTracking ? 'cursor-pointer' : ''
              } ${
                !n.read ? 'bg-emerald-50/40' : ''
              }`}
            >
              <div className="p-2 rounded-lg bg-stone-100 shrink-0 h-fit text-[#06281E]">
                {n.type === 'verification' ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                ) : n.type === 'order' ? (
                  <Package className="w-4 h-4 text-stone-700" />
                ) : n.type === 'seller' ? (
                  <Store className="w-4 h-4 text-[#D97706]" />
                ) : (
                  <Sparkles className="w-4 h-4 text-emerald-800" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-1 mb-0.5">
                  <h4 className="font-semibold text-stone-900 leading-snug">{n.title}</h4>
                  <span className="text-[10px] text-stone-400 shrink-0">{n.timestamp}</span>
                </div>
                <p className="text-stone-600 leading-relaxed text-[11px] line-clamp-2">{n.message}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-2.5 bg-stone-50 border-t border-stone-100 text-center text-[11px] text-stone-500 font-medium">
        Diaspora Mall Real-Time Inspection & Dispatch Feed
      </div>
    </div>
  );
};
