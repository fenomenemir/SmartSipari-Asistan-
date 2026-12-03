import React, { useState } from 'react';
import { OrderProvider } from './context/OrderContext';
import { LandingPage } from './components/Landing/LandingPage';
import { ChatWidget } from './components/Chatbot/ChatWidget';
import { OrderReceiptModal } from './components/Receipt/OrderReceiptModal';
import { OrderTrackingModal } from './components/Tracking/OrderTrackingModal';
import { Order } from './types';

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatIntent, setChatIntent] = useState<string | undefined>(undefined);
  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [trackingInitialQuery, setTrackingInitialQuery] = useState<string>('');

  const handleStartChatWithIntent = (intent: string) => {
    setChatIntent(intent);
    setIsChatOpen(true);
  };

  const handleOpenReceipt = (order: Order) => {
    setReceiptOrder(order);
  };

  const handleOpenTracking = (trackingQuery: string = '') => {
    setTrackingInitialQuery(trackingQuery);
    setIsTrackingModalOpen(true);
  };

  return (
    <OrderProvider>
      <div className="min-h-screen bg-[#FAF8F5] text-stone-900 relative selection:bg-orange-200">
        {/* Single Unified Neighborhood Esnaf Page - No Admin Panel */}
        <LandingPage
          onStartChatWithIntent={handleStartChatWithIntent}
          onOpenTracking={handleOpenTracking}
          onOpenReceipt={handleOpenReceipt}
        />

        {/* Floating WhatsApp Smart Order Assistant */}
        <ChatWidget
          isOpen={isChatOpen}
          onToggle={() => setIsChatOpen(!isChatOpen)}
          onOpenReceipt={handleOpenReceipt}
          onOpenTracking={handleOpenTracking}
          initialIntent={chatIntent}
        />

        {/* Receipt Modal (Printable & WhatsApp/Telegram re-dispatch) */}
        <OrderReceiptModal
          order={receiptOrder}
          isOpen={!!receiptOrder}
          onClose={() => setReceiptOrder(null)}
        />

        {/* Order Tracking Modal */}
        <OrderTrackingModal
          isOpen={isTrackingModalOpen}
          onClose={() => setIsTrackingModalOpen(false)}
          onOpenReceipt={handleOpenReceipt}
          initialQuery={trackingInitialQuery}
        />
      </div>
    </OrderProvider>
  );
}
