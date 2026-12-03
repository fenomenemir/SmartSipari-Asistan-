import React, { useState, useEffect } from 'react';
import { Search, X, CheckCircle2, Clock, Truck, ShieldAlert, Phone, FileText, ArrowRight } from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { Order, OrderStatus } from '../../types';
import { ORDER_STATUSES, STATUS_COLORS, COMPANY_INFO } from '../../constants/initialData';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReceipt: (order: Order) => void;
  initialQuery?: string;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  onClose,
  onOpenReceipt,
  initialQuery = '',
}) => {
  const { getOrder, orders } = useOrder();
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (initialQuery) {
      setSearchQuery(initialQuery);
      const res = getOrder(initialQuery);
      setFoundOrder(res || null);
      setSearched(true);
    } else if (orders.length > 0 && !foundOrder) {
      // Default to latest order for preview ease
      setFoundOrder(orders[0]);
      setSearchQuery(orders[0].trackingNumber);
      setSearched(true);
    }
  }, [initialQuery, orders]);

  if (!isOpen) return null;

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;
    const res = getOrder(searchQuery.trim());
    setFoundOrder(res || null);
    setSearched(true);
  };

  const getStatusIndex = (status: OrderStatus) => {
    return ORDER_STATUSES.indexOf(status);
  };

  const currentIdx = foundOrder ? getStatusIndex(foundOrder.status) : 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200 select-none">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-stone-200">
        {/* Header */}
        <div className="bg-stone-900 text-white px-5 py-4 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-600 flex items-center justify-center">
              <Search className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight">Canlı Talep & Halı Takip Sistemi</h3>
              <p className="text-xs text-orange-400">Cömertler Halı ve Koltuk Yıkama</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-stone-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Box */}
        <div className="p-4 bg-stone-50 border-b border-stone-200">
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Takip Kodu (COM-...) veya Telefon Numarası"
              className="flex-1 bg-white border border-stone-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-orange-500 font-mono placeholder:font-sans"
              id="tracking-search-input"
            />
            <button
              type="submit"
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors shadow-sm flex items-center gap-1.5 active:scale-95"
              id="tracking-search-btn"
            >
              <Search className="w-4 h-4" />
              <span>Sorgula</span>
            </button>
          </form>
        </div>

        {/* Result Container */}
        <div className="overflow-y-auto p-5 space-y-5">
          {foundOrder ? (
            <div className="space-y-5">
              {/* Order Meta Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                    Takip Kodu
                  </span>
                  <span className="text-lg font-extrabold text-orange-700 font-mono">
                    {foundOrder.trackingNumber}
                  </span>
                  <p className="text-xs text-stone-500">Müşteri: {foundOrder.customer.fullName}</p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                    {foundOrder.status}
                  </span>
                  <p className="text-[11px] text-stone-400 mt-1">Sipariş: {foundOrder.createdAt}</p>
                </div>
              </div>

              {/* Progress Milestones (Simplified 5-Step Visualizer) */}
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200/80">
                <span className="text-xs font-bold text-stone-800 mb-3 block">
                  İşlem Aşamaları
                </span>
                <div className="relative flex items-center justify-between">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-stone-200 w-full z-0"></div>
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-orange-600 z-0 transition-all duration-500"
                    style={{
                      width: `${Math.min(100, Math.max(10, (currentIdx / (ORDER_STATUSES.length - 1)) * 100))}%`,
                    }}
                  ></div>

                  {[
                    { label: 'Talep Alındı', idx: 0 },
                    { label: 'Adresten Alım', idx: 4 },
                    { label: 'Yıkama & Bakım', idx: 6 },
                    { label: 'Kurutma & Kontrol', idx: 8 },
                    { label: 'Teslimat', idx: 11 },
                  ].map((step, i) => {
                    const isPassed = currentIdx >= step.idx;
                    const isCurrent = currentIdx === step.idx;
                    return (
                      <div key={i} className="flex flex-col items-center relative z-10">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                            isPassed
                              ? 'bg-orange-600 text-white ring-4 ring-white'
                              : 'bg-white border-2 border-stone-300 text-stone-400'
                          }`}
                        >
                          {isPassed ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                        </div>
                        <span
                          className={`text-[10px] mt-1.5 font-semibold text-center max-w-[65px] ${
                            isCurrent ? 'text-orange-700 font-extrabold' : 'text-stone-500'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Details card */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-stone-50 p-3 rounded-2xl border border-stone-200/80 space-y-1">
                  <span className="font-bold text-stone-500 text-[10px] uppercase">Hizmetler</span>
                  <p className="font-bold text-stone-800">{foundOrder.services.join(', ')}</p>
                  {foundOrder.carpetDetails && (
                    <p className="text-stone-600">
                      {foundOrder.carpetDetails.count} Adet ({foundOrder.carpetDetails.type || 'Halı'})
                    </p>
                  )}
                  {foundOrder.sofaDetails && (
                    <p className="text-stone-600">
                      {foundOrder.sofaDetails[0]?.type}
                    </p>
                  )}
                </div>

                <div className="bg-stone-50 p-3 rounded-2xl border border-stone-200/80 space-y-1">
                  <span className="font-bold text-stone-500 text-[10px] uppercase">Randevu & Ücret</span>
                  <p className="text-stone-700">
                    <span className="font-semibold">Tarih:</span> {foundOrder.appointment.day} ({foundOrder.appointment.timeSlot})
                  </p>
                  <p className="text-stone-700">
                    <span className="font-semibold">Tahmini Tutar:</span>{' '}
                    <span className="text-orange-700 font-bold">
                      {foundOrder.finalPrice || foundOrder.pricing.estimatedTotal || 0} TL
                    </span>
                  </p>
                </div>
              </div>

              {/* Status Update History */}
              <div>
                <span className="text-xs font-bold text-stone-800 mb-2 block">
                  İşlem Geçmişi & Usta Notları
                </span>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {foundOrder.history && foundOrder.history.length > 0 ? (
                    foundOrder.history.map((hist, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-2.5 text-xs p-2.5 rounded-xl bg-stone-50 border border-stone-100"
                      >
                        <Clock className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <div className="flex justify-between items-baseline">
                            <span className="font-bold text-stone-900">{hist.status}</span>
                            <span className="text-[10px] text-stone-400">{hist.timestamp}</span>
                          </div>
                          {hist.note && <p className="text-stone-600 text-[11px] mt-0.5">{hist.note}</p>}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-stone-400 italic">Henüz geçmiş kaydı bulunmuyor.</p>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center justify-between gap-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenReceipt(foundOrder);
                  }}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Sipariş Makbuzunu Görüntüle</span>
                </button>

                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Ustayı Ara</span>
                </a>
              </div>
            </div>
          ) : searched ? (
            <div className="text-center py-10 space-y-2">
              <ShieldAlert className="w-10 h-10 text-stone-400 mx-auto" />
              <h4 className="font-bold text-sm text-stone-800">Sipariş Bulunamadı</h4>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Girdiğiniz takip koduna veya telefon numarasına ait aktif bir kayıt bulunamadı. Lütfen numarayı kontrol ediniz.
              </p>
            </div>
          ) : (
            <div className="text-center py-8 text-xs text-stone-500">
              Lütfen sipariş takibi yapmak için yukarıdaki kutuya Takip Kodu veya Telefon Numaranızı giriniz.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
