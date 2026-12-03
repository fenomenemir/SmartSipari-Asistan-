import React from 'react';
import { CheckCheck } from 'lucide-react';
import { ChatMessage } from '../../types';

interface ChatMessageBubbleProps {
  message: ChatMessage;
}

export const ChatMessageBubble: React.FC<ChatMessageBubbleProps> = ({ message }) => {
  const isBot = message.sender === 'bot';

  return (
    <div className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'} mb-2.5 px-3`}>
      <div
        className={`relative max-w-[85%] sm:max-w-[80%] rounded-2xl px-3.5 py-2.5 shadow-sm text-sm break-words transition-all ${
          isBot
            ? 'bg-white text-slate-800 rounded-tl-sm border border-slate-100'
            : 'bg-[#DCF8C6] text-slate-900 rounded-tr-sm border border-emerald-200/50'
        }`}
      >
        {/* Sender indicator for bot if needed */}
        {isBot && (
          <div className="text-[11px] font-bold text-emerald-800 mb-1 flex items-center gap-1">
            <span>Cömertler Asistan</span>
          </div>
        )}

        {/* Message body */}
        <div className="whitespace-pre-line leading-relaxed text-[13.5px]">
          {message.text}
        </div>

        {/* Timestamp and ticks */}
        <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-slate-500 select-none">
          <span>{message.timestamp}</span>
          {!isBot && (
            <CheckCheck className="w-3.5 h-3.5 text-sky-500 inline stroke-[2.2]" />
          )}
        </div>
      </div>
    </div>
  );
};
