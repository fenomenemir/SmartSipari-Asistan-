import React from 'react';
import { Phone, RotateCcw, X, Minimize2, CheckCheck, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../../constants/initialData';

interface ChatHeaderProps {
  onClose: () => void;
  onReset: () => void;
  onMinimize?: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ onClose, onReset }) => {
  return (
    <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between shadow-md relative z-10 select-none">
      {/* Avatar & Info */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-emerald-400 flex items-center justify-center font-bold text-lg text-emerald-100 shadow-inner">
            C
          </div>
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#075E54] rounded-full"></span>
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="font-semibold text-sm leading-tight text-white flex items-center gap-1">
              {COMPANY_INFO.name}
            </h3>
            <span className="inline-flex items-center justify-center w-3.5 h-3.5 bg-emerald-400 text-[#075E54] rounded-full text-[9px] font-bold" title="Doğrulanmış İşletme">
              ✓
            </span>
          </div>
          <p className="text-xs text-emerald-200/90 flex items-center gap-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Canlı Sipariş Asistanı • Çevrimiçi
          </p>
        </div>
      </div>

      {/* Quick Action Icons */}
      <div className="flex items-center gap-1 text-emerald-100">
        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="p-2 hover:bg-white/10 rounded-full transition-colors title='Doğrudan Ara'"
          title="Firma Telefonu"
          id="chat-call-btn"
        >
          <Phone className="w-4 h-4" />
        </a>

        <button
          onClick={onReset}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
          title="Sohbeti Sıfırla"
          id="chat-reset-btn"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
          title="Kapat"
          id="chat-close-btn"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
