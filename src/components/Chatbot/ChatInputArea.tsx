import React, { useRef, useState } from 'react';
import { Send, Paperclip, Image as ImageIcon, X, Mic } from 'lucide-react';

interface ChatInputAreaProps {
  onSendMessage: (text: string) => void;
  onUploadPhotos: (files: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const ChatInputArea: React.FC<ChatInputAreaProps> = ({
  onSendMessage,
  onUploadPhotos,
  placeholder = 'Mesajınızı yazın...',
  disabled = false,
}) => {
  const [inputText, setInputText] = useState('');
  const [tempPhotos, setTempPhotos] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (disabled) return;

    if (tempPhotos.length > 0) {
      onUploadPhotos(tempPhotos);
      setTempPhotos([]);
    }

    if (inputText.trim()) {
      onSendMessage(inputText.trim());
      setInputText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList) as File[];
    const newPhotos: string[] = [];
    files.forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          newPhotos.push(event.target.result as string);
          if (newPhotos.length === files.length) {
            setTempPhotos((prev) => [...prev, ...newPhotos]);
          }
        }
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setTempPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-[#f0f2f5] p-2 sm:p-2.5 border-t border-slate-200 select-none">
      {/* Photo previews if attached */}
      {tempPhotos.length > 0 && (
        <div className="flex items-center gap-2 mb-2 p-1.5 bg-white rounded-xl border border-emerald-200 overflow-x-auto">
          {tempPhotos.map((src, i) => (
            <div key={i} className="relative group shrink-0">
              <img
                src={src}
                alt={`Önizleme ${i + 1}`}
                className="w-14 h-14 object-cover rounded-lg border border-slate-200"
              />
              <button
                type="button"
                onClick={() => removePhoto(i)}
                className="absolute -top-1 -right-1 bg-rose-500 text-white rounded-full p-0.5 shadow hover:bg-rose-600"
                title="Kaldır"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          <span className="text-[11px] text-emerald-800 font-medium whitespace-nowrap pl-1">
            {tempPhotos.length} fotoğraf eklendi
          </span>
        </div>
      )}

      <div className="flex items-center gap-1.5">
        {/* Attachment button */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileChange}
          id="chat-file-upload-input"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled}
          className="p-2 text-slate-500 hover:text-emerald-700 hover:bg-slate-200/70 rounded-full transition-colors active:scale-95"
          title="Ürün Fotoğrafı Yükle"
          id="chat-attach-btn"
        >
          <Paperclip className="w-5 h-5 -rotate-45" />
        </button>

        {/* Text Input */}
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          className="flex-1 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 placeholder:text-slate-400"
          id="chat-text-input"
        />

        {/* Send / Mic button */}
        {inputText.trim() || tempPhotos.length > 0 ? (
          <button
            type="button"
            onClick={handleSend}
            disabled={disabled}
            className="w-9 h-9 bg-[#128C7E] hover:bg-[#075E54] active:scale-95 text-white rounded-full flex items-center justify-center shadow-md transition-all shrink-0"
            title="Gönder"
            id="chat-send-btn"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (fileInputRef.current) fileInputRef.current.click();
            }}
            className="w-9 h-9 bg-[#128C7E] hover:bg-[#075E54] active:scale-95 text-white rounded-full flex items-center justify-center shadow-md transition-all shrink-0"
            title="Fotoğraf Ekle"
          >
            <ImageIcon className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
