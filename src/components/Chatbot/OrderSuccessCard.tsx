import React, { useState } from 'react';
import {
  CheckCircle2,
  Share2,
  FileDown,
  Search,
  PhoneCall,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import { Order } from '../../types';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { COMPANY_INFO } from '../../constants/initialData';

interface OrderSuccessCardProps {
  order: Order;
  onOpenReceipt: (order: Order) => void;
  onTrackOrder: (trackingNumber: string) => void;
  onRequestCall: () => void;
}

export const OrderSuccessCard: React.FC<OrderSuccessCardProps> = ({
  order,
  onOpenReceipt,
  onTrackOrder,
  onRequestCall,
}) => {
  const [copied, setCopied] = useState(false);
  const [callRequested, setCallRequested] = useState(false);

  const whatsappUrl = getWhatsAppUrl(order);

  const copyTrackingNumber = () => {
    navigator.clipboard.writeText(order.trackingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCallRequest = () => {
    setCallRequested(true);
    onRequestCall();
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-emerald-200 shadow-lg text-slate-800 my-2 mx-2 animate-in fade-in zoom-in-95 duration-200">
      {/* Top Banner */}
      <div className="text-center pb-3 border-b border-slate-100">
        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner">
          <CheckCircle2 className="w-7 h-7 stroke-[2.5]" />
        </div>
        <h4 className="font-bold text-base text-slate-900 leading-tight">
          Sipariş talebiniz başarıyla oluşturuldu ✅
        </h4>
        <p className="text-xs text-slate-500 mt-1">
          Talebiniz Cömertler ekibine iletilmek üzere hazırlandı.
        </p>
      </div>

      {/* Tracking Number Highlight */}
      <div className="my-3 bg-emerald-50/80 p-3 rounded-xl border border-emerald-200/80 flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-800 block">
            Takip Numaranız
          </span>
          <span className="text-base font-extrabold text-emerald-950 font-mono tracking-wide">
            {order.trackingNumber}
          </span>
        </div>
        <button
          type="button"
          onClick={copyTrackingNumber}
          className="p-2 hover:bg-emerald-100 text-emerald-800 rounded-lg transition-colors flex items-center gap-1 text-xs font-medium"
          title="Kopyala"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Kopyalandı' : 'Kopyala'}</span>
        </button>
      </div>

      <p className="text-[11px] text-slate-600 mb-4 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
        📌 Kesin randevu ve fiyat bilgisi için sizinle iletişime geçilecektir. Siparişiniz sistemimize güvenle kaydedilmiştir.
      </p>

      {/* 4 Required Action Buttons */}
      <div className="space-y-2 select-none">
        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
          id="send-whatsapp-btn"
        >
          <Share2 className="w-4 h-4 stroke-[2.5]" />
          <span>WhatsApp’tan Siparişi Gönder</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </a>

        {/* Receipt Button */}
        <button
          type="button"
          onClick={() => onOpenReceipt(order)}
          className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium text-xs sm:text-sm py-2.5 px-4 rounded-xl shadow transition-all flex items-center justify-center gap-2 active:scale-98"
          id="view-receipt-btn"
        >
          <FileDown className="w-4 h-4" />
          <span>Sipariş Makbuzunu İndir / Yazdır</span>
        </button>

        {/* Track Order Button */}
        <button
          type="button"
          onClick={() => onTrackOrder(order.trackingNumber)}
          className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-medium text-xs sm:text-sm py-2.5 px-4 rounded-xl border border-emerald-200 transition-all flex items-center justify-center gap-2"
          id="track-order-btn"
        >
          <Search className="w-4 h-4 text-emerald-700" />
          <span>Siparişimi Takip Et</span>
        </button>

        {/* Request Call Button */}
        <button
          type="button"
          onClick={handleCallRequest}
          disabled={callRequested}
          className={`w-full font-medium text-xs sm:text-sm py-2.5 px-4 rounded-xl border transition-all flex items-center justify-center gap-2 ${
            callRequested
              ? 'bg-amber-50 text-amber-800 border-amber-200 cursor-default'
              : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
          }`}
          id="request-call-btn"
        >
          <PhoneCall className="w-4 h-4 text-amber-600" />
          <span>{callRequested ? 'Arama Talebiniz Alındı ✓' : 'Firma Beni Arasın'}</span>
        </button>
      </div>

      <div className="mt-3 text-center">
        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="text-[11px] text-slate-500 hover:text-emerald-700 transition-colors"
        >
          Acil Durumlar İçin: <strong className="font-semibold">{COMPANY_INFO.phone}</strong>
        </a>
      </div>
    </div>
  );
};
