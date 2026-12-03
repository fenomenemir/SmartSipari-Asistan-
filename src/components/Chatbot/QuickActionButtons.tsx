import React from 'react';
import { ArrowLeft, Home, Headphones, Check } from 'lucide-react';

interface QuickActionButtonsProps {
  options: string[];
  isMultiple?: boolean;
  selectedOptions?: string[];
  onSelectOption: (option: string) => void;
  onSubmitMultiple?: () => void;
  showNavigationControls?: boolean;
  onGoBack?: () => void;
  onGoHome?: () => void;
  onContactRep?: () => void;
  disabled?: boolean;
}

export const QuickActionButtons: React.FC<QuickActionButtonsProps> = ({
  options,
  isMultiple = false,
  selectedOptions = [],
  onSelectOption,
  onSubmitMultiple,
  showNavigationControls = true,
  onGoBack,
  onGoHome,
  onContactRep,
  disabled = false,
}) => {
  return (
    <div className="px-3 pb-3 flex flex-col gap-2 select-none">
      {/* Options list */}
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt, idx) => {
          const isSelected = selectedOptions.includes(opt);
          return (
            <button
              key={`${opt}-${idx}`}
              type="button"
              disabled={disabled}
              onClick={() => onSelectOption(opt)}
              className={`text-xs sm:text-sm font-medium px-3 py-2 rounded-xl transition-all duration-150 flex items-center gap-1.5 active:scale-95 shadow-sm ${
                isSelected
                  ? 'bg-[#128C7E] text-white border border-[#075E54] shadow-emerald-700/20'
                  : 'bg-white hover:bg-emerald-50 text-slate-700 border border-slate-200 hover:border-emerald-300'
              }`}
            >
              {isMultiple && (
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center text-[10px] border transition-colors ${
                    isSelected
                      ? 'bg-white text-[#128C7E] border-white font-bold'
                      : 'border-slate-300 bg-slate-50'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
              )}
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {/* If multi-select, show confirm button */}
      {isMultiple && onSubmitMultiple && (
        <div className="pt-1">
          <button
            type="button"
            onClick={onSubmitMultiple}
            disabled={selectedOptions.length === 0 || disabled}
            className="w-full bg-[#128C7E] hover:bg-[#075E54] disabled:bg-slate-300 text-white font-semibold text-xs sm:text-sm py-2 px-4 rounded-xl shadow transition-all flex items-center justify-center gap-1.5 active:scale-98"
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
            <span>Seçimi Tamamla ({selectedOptions.length} Seçildi)</span>
          </button>
        </div>
      )}

      {/* Global Navigation Controls */}
      {showNavigationControls && (
        <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-slate-200/70 text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            {onGoBack && (
              <button
                type="button"
                onClick={onGoBack}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                title="Önceki Soruya Dön"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Geri</span>
              </button>
            )}

            {onGoHome && (
              <button
                type="button"
                onClick={onGoHome}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                title="Ana Menüye Dön"
              >
                <Home className="w-3 h-3" />
                <span>Ana Menü</span>
              </button>
            )}
          </div>

          {onContactRep && (
            <button
              type="button"
              onClick={onContactRep}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition-colors font-medium ml-auto"
              title="Canlı Temsilci"
            >
              <Headphones className="w-3 h-3 text-emerald-600" />
              <span>Temsilciye Bağlan</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
