import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, ArrowUpRight } from 'lucide-react';
import { ChatHeader } from './ChatHeader';
import { ChatMessageBubble } from './ChatMessageBubble';
import { QuickActionButtons } from './QuickActionButtons';
import { OrderSummaryCard } from './OrderSummaryCard';
import { OrderSuccessCard } from './OrderSuccessCard';
import { ChatInputArea } from './ChatInputArea';
import { ChatMessage, ChatStep, Order, SofaDetail } from '../../types';
import { useOrder } from '../../context/OrderContext';
import { SERVICE_DISTRICTS, COMPANY_INFO } from '../../constants/initialData';
import { validateTurkishPhone } from '../../utils/phoneValidator';
import { generateTrackingNumber, formatDateTime } from '../../utils/orderNumber';

const DRAFT_STORAGE_KEY = 'comertler_chat_draft_v1';

interface ChatWidgetProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenReceipt: (order: Order) => void;
  onOpenTracking: (trackingNumber?: string) => void;
  initialIntent?: string;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({
  isOpen,
  onToggle,
  onOpenReceipt,
  onOpenTracking,
  initialIntent,
}) => {
  const { addOrder, calculateEstimatedPrice, closedDays } = useOrder();

  const [currentStep, setCurrentStep] = useState<ChatStep>('INITIAL');
  const [stepHistory, setStepHistory] = useState<ChatStep[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [orderDraft, setOrderDraft] = useState<Partial<Order>>({
    services: [],
    photos: [],
    delivery: { type: 'Evimden alınsın' },
    appointment: { day: 'Bugün', timeSlot: '12.00–15.00' },
  });
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [activeCreatedOrder, setActiveCreatedOrder] = useState<Order | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentStep]);

  // Load draft or initialize
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.messages && parsed.messages.length > 0 && !parsed.activeCreatedOrder) {
          setMessages(parsed.messages);
          setCurrentStep(parsed.currentStep || 'INITIAL');
          setStepHistory(parsed.stepHistory || []);
          setOrderDraft(parsed.orderDraft || {});
          setSelectedServices(parsed.selectedServices || []);
          return;
        }
      }
    } catch {
      // ignore
    }

    // Default initial greeting
    resetChat();
  }, []);

  // Sync draft to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      try {
        localStorage.setItem(
          DRAFT_STORAGE_KEY,
          JSON.stringify({
            messages,
            currentStep,
            stepHistory,
            orderDraft,
            selectedServices,
            activeCreatedOrder,
          })
        );
      } catch {
        // ignore
      }
    }
  }, [messages, currentStep, stepHistory, orderDraft, selectedServices, activeCreatedOrder]);

  // Handle external intent launch (e.g. from homepage CTA buttons)
  useEffect(() => {
    if (initialIntent && isOpen) {
      handleExternalIntent(initialIntent);
    }
  }, [initialIntent, isOpen]);

  const addBotMessage = (text: string, options?: string[], extra?: Partial<ChatMessage>) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random()}`,
      sender: 'bot',
      text,
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      options,
      ...extra,
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  const addUserMessage = (text: string) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  const goToStep = (nextStep: ChatStep, recordHistory = true) => {
    if (recordHistory) {
      setStepHistory((prev) => [...prev, currentStep]);
    }
    setCurrentStep(nextStep);
  };

  const goBack = () => {
    if (stepHistory.length === 0) {
      resetChat();
      return;
    }
    const previousStep = stepHistory[stepHistory.length - 1];
    setStepHistory((prev) => prev.slice(0, -1));
    setCurrentStep(previousStep);

    addBotMessage('Önceki adıma geri dönüldü. Bilginizi güncelleyebilirsiniz.');
    presentStep(previousStep, orderDraft);
  };

  const resetChat = () => {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    setCurrentStep('INITIAL');
    setStepHistory([]);
    setSelectedServices([]);
    setActiveCreatedOrder(null);
    setOrderDraft({
      services: [],
      photos: [],
      delivery: { type: 'Evimden alınsın' },
      appointment: { day: 'Bugün', timeSlot: '12.00–15.00' },
    });

    const welcomeMsg: ChatMessage = {
      id: `init-${Date.now()}`,
      sender: 'bot',
      text: 'Merhaba 👋 Cömertler Halı ve Koltuk Yıkama’ya hoş geldiniz. Size nasıl yardımcı olabilirim?',
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      options: [
        'Yeni sipariş vermek istiyorum',
        'Fiyat hesaplamak istiyorum',
        'Evimden ürün aldırmak istiyorum',
        'Koltuk yıkama randevusu istiyorum',
        'Siparişimi takip etmek istiyorum',
        'Hizmet bölgelerini öğrenmek istiyorum',
        'Müşteri temsilcisine ulaşmak istiyorum',
      ],
    };
    setMessages([welcomeMsg]);
  };

  const handleExternalIntent = (intent: string) => {
    switch (intent) {
      case 'new_order':
        handleInitialChoice('Yeni sipariş vermek istiyorum');
        break;
      case 'calc_price':
        handleInitialChoice('Fiyat hesaplamak istiyorum');
        break;
      case 'pickup_order':
        handleInitialChoice('Evimden ürün aldırmak istiyorum');
        break;
      case 'sofa_appointment':
        handleInitialChoice('Koltuk yıkama randevusu istiyorum');
        break;
      case 'tracking':
        handleInitialChoice('Siparişimi takip etmek istiyorum');
        break;
      case 'areas':
        handleInitialChoice('Hizmet bölgelerini öğrenmek istiyorum');
        break;
      case 'representative':
        handleInitialChoice('Müşteri temsilcisine ulaşmak istiyorum');
        break;
      default:
        break;
    }
  };

  const handleInitialChoice = (choice: string) => {
    addUserMessage(choice);

    if (choice === 'Yeni sipariş vermek istiyorum' || choice === 'Evimden ürün aldırmak istiyorum') {
      goToStep('SERVICE_SELECT');
      addBotMessage('Size hangi konuda yardımcı olalım?\n(Dilerseniz birden fazla hizmet seçebilirsiniz.)', [
        'Halı yıkama',
        'Koltuk yıkama',
        'Stor perde yıkama',
        'Yün veya şagi halı yıkama',
        'Çin veya Hint halısı yıkama',
        'Araç koltuğu yıkama',
      ]);
    } else if (choice === 'Fiyat hesaplamak istiyorum') {
      goToStep('SERVICE_SELECT');
      addBotMessage('Fiyat hesaplamak istediğiniz hizmet veya ürünleri seçiniz:', [
        'Halı yıkama',
        'Koltuk yıkama',
        'Stor perde yıkama',
        'Yün veya şagi halı yıkama',
        'Çin veya Hint halısı yıkama',
        'Araç koltuğu yıkama',
      ]);
    } else if (choice === 'Koltuk yıkama randevusu istiyorum') {
      setSelectedServices(['Koltuk yıkama']);
      setOrderDraft((prev) => ({
        ...prev,
        services: ['Koltuk yıkama'],
        delivery: { type: 'Yerinde temizlik istiyorum' },
      }));
      goToStep('SOFA_TYPE');
      addBotMessage('Koltuk yıkama randevusu için koltuk türünü seçiniz:', [
        'Koltuk takımı',
        'Köşe koltuk',
        'Çekyat',
        'Tekli koltuk',
        'Sandalye',
        'Yatak',
      ]);
    } else if (choice === 'Siparişimi takip etmek istiyorum') {
      goToStep('TRACKING_QUERY');
      addBotMessage(
        'Siparişinizi anında sorgulamak için lütfen COM ile başlayan Takip Numaranızı veya telefon numaranızı yazınız:\n(Örnek: COM-20260910-0042 veya 0535 392 48 10)'
      );
    } else if (choice === 'Hizmet bölgelerini öğrenmek istiyorum') {
      goToStep('SERVICE_AREAS');
      const districtsText = SERVICE_DISTRICTS.join(', ');
      addBotMessage(
        `📍 Cömertler Halı ve Koltuk Yıkama olarak İstanbul genelinde ücretsiz adresten alım ve adrese teslim hizmeti vermekteyiz.\n\nBaşlıca aktif bölgelerimiz:\n${districtsText} ve çevre mahalleler.\n\nSipariş vermek veya adresinizi kontrol etmek ister misiniz?`,
        ['Yeni sipariş vermek istiyorum', 'Ana Menüye Dön']
      );
    } else if (choice === 'Müşteri temsilcisine ulaşmak istiyorum') {
      goToStep('REPRESENTATIVE');
      addBotMessage(
        `👤 Müşteri Temsilcimize anında ulaşabilirsiniz:\n\n📞 Telefon: ${COMPANY_INFO.phone}\n☎️ Sabit Hat: ${COMPANY_INFO.landline}\n💬 WhatsApp Hattı: ${COMPANY_INFO.whatsappNumber}\n⏰ Çalışma Saatleri: ${COMPANY_INFO.workingHours}\n\nSize nasıl yardımcı olmamızı istersiniz?`,
        ['Hemen Telefonla Ara', 'WhatsApp’tan Yaz', 'Ana Menüye Dön']
      );
    }
  };

  const presentStep = (step: ChatStep, draft: Partial<Order>) => {
    switch (step) {
      case 'SERVICE_SELECT':
        addBotMessage('Size hangi konuda yardımcı olalım?', [
          'Halı yıkama',
          'Koltuk yıkama',
          'Stor perde yıkama',
          'Yün veya şagi halı yıkama',
          'Çin veya Hint halısı yıkama',
          'Araç koltuğu yıkama',
        ]);
        break;
      case 'CARPET_COUNT':
        addBotMessage('Kaç adet halınız var?', ['1 adet', '2 adet', '3 adet', '4 adet', '5+ adet']);
        break;
      case 'CARPET_DIMS':
        addBotMessage('Her halının yaklaşık eni ve boyu nedir?\n(Örn: 2x3 m, 1.5x2 m veya standart 6 m²)', [
          '2x3 m (6 m²)',
          '1.5x2 m (3 m²)',
          '1x3 m (3 m²)',
          'Standart salon halısı (6 m²)',
          'Ölçüleri bilmiyorum (Firma ölçsün)',
        ]);
        break;
      case 'CARPET_TYPE':
        addBotMessage('Halınızın türü nedir?', [
          'Makine halısı',
          'Yün halı',
          'Şagi (Shaggy) halı',
          'El dokuma',
          'Çin veya Hint halısı',
          'Bilemiyorum',
        ]);
        break;
      case 'CARPET_STAINS':
        addBotMessage('Halılarda özel bir leke veya işlem talebi var mı?', [
          'Belirgin leke yok (Genel yıkama)',
          'Çay / Kahve lekesi',
          'Yağ / Salça lekesi',
          'Evcil hayvan lekesi ve kokusu',
          'Özel leke var (yazarak belirtiniz)',
        ]);
        break;
      case 'SOFA_TYPE':
        addBotMessage('Koltuk türünü seçiniz:', [
          'Koltuk takımı',
          'Köşe koltuk',
          'Çekyat',
          'Tekli koltuk',
          'Sandalye',
          'Yatak',
        ]);
        break;
      case 'SOFA_SEATS':
        addBotMessage('Toplam kaç oturma yeri bulunuyor?', [
          '1 kişilik',
          '2 kişilik',
          '3 kişilik',
          '5 kişilik',
          '7 kişilik takım',
          'Diğer',
        ]);
        break;
      case 'SOFA_FABRIC':
        addBotMessage('Kumaş türünü biliyor musunuz?', [
          'Tay tüyü',
          'Nubuk',
          'Keten',
          'Kadife',
          'Deri',
          'Bilmiyorum (Firma incelesin)',
        ]);
        break;
      case 'SOFA_STAINS':
        addBotMessage('Belirgin bir leke veya özel durum var mı?', [
          'Normal kullanım kirliliği',
          'Çay / Kahve lekesi',
          'Su izi / Kusma izi',
          'Evcil hayvan / İdrar kokusu',
          'Özel leke var',
        ]);
        break;
      case 'CURTAIN_COUNT':
        addBotMessage('Kaç adet stor perde var?', ['1 adet', '2 adet', '3 adet', '4+ adet']);
        break;
      case 'CURTAIN_DIMS':
        addBotMessage('Yaklaşık ölçüleri nedir?', [
          'Standart pencere (yaklaşık 2-3 m²)',
          'Büyük cam / Fransız balkon (4-6 m²)',
          'Farklı ölçülerde',
        ]);
        break;
      case 'CURTAIN_DISMOUNT':
        addBotMessage('Yerinden sökme ve tekrar takma hizmeti istiyor musunuz?', [
          'Evet, söküp tekrar takın lütfen (+50 TL/adet)',
          'Hayır, ben söküp hazır edeceğim',
        ]);
        break;
      case 'VEHICLE_TYPE':
        addBotMessage('Araç türü nedir?', ['Binek Sedan', 'Hatchback', 'SUV / Crossover', 'Ticari / Minibüs']);
        break;
      case 'VEHICLE_BRAND':
        addBotMessage('Aracınızın marka ve modeli nedir? (Örn: Renault Megane, VW Golf)');
        break;
      case 'VEHICLE_SEATS':
        addBotMessage('Kaç koltuk temizlenecek?', ['Tüm koltuklar (5 kişilik)', 'Ön 2 koltuk', '7 kişilik koltuk']);
        break;
      case 'VEHICLE_TRUNK':
        addBotMessage('Taban ve bagaj temizliği de istiyor musunuz?', [
          'Evet (Taban ve bagaj dahil temizlik)',
          'Hayır (Yalnızca koltuk temizliği)',
        ]);
        break;
      case 'PHOTO_UPLOAD':
        addBotMessage(
          'Daha doğru fiyatlandırma için ürün fotoğrafı yüklemek ister misiniz?\n(Fotoğraf yüklemek zorunlu değildir fakat leke ve kumaş analizi için önerilir.)',
          ['Fotoğraf Olmadan Devam Et ➡️']
        );
        break;
      case 'DELIVERY_SELECT':
        addBotMessage('Ürünlerinizi nasıl teslim etmek istersiniz?', [
          'Evimden alınsın',
          'Kendim getireceğim',
          'Yerinde temizlik istiyorum',
        ]);
        break;
      case 'CUST_NAME':
        addBotMessage('Sıradaki adım: Müşteri bilgileri.\n\n1. Adınız ve soyadınız nedir?');
        break;
      case 'CUST_PHONE':
        addBotMessage('2. Size ulaşabileceğimiz telefon numarası nedir? (Örn: 0535 392 48 10)');
        break;
      case 'CUST_ALT_PHONE':
        addBotMessage('3. Alternatif telefon numaranız var mı? (Bu alan isteğe bağlıdır)', [
          'Alternatif numaram yok / Devam et',
        ]);
        break;
      case 'ADDR_DISTRICT':
        addBotMessage('4. İlçenizi seçiniz:', SERVICE_DISTRICTS);
        break;
      case 'ADDR_NEIGHBORHOOD':
        addBotMessage('5. Mahallenizi yazınız: (Örn: Yıldıztabya Mahallesi)');
        break;
      case 'ADDR_STREET':
        addBotMessage('6. Sokak veya cadde adını yazınız: (Örn: Beyza Sokak)');
        break;
      case 'ADDR_BUILDING':
        addBotMessage('7. Bina numarası nedir? (Örn: No: 18)');
        break;
      case 'ADDR_APT_FLOOR':
        addBotMessage('8. Daire numarası ve kat bilgisi nedir? (Örn: Kat: 2, Daire: 4)');
        break;
      case 'ADDR_DIRECTIONS':
        addBotMessage('9. Adres tarifi eklemek ister misiniz? (Örn: Yeşil caminin 50 metre yukarısı)', [
          'Adres tarifi yok / Devam et',
        ]);
        break;
      case 'ADDR_LOCATION_URL':
        addBotMessage(
          '10. WhatsApp üzerinden konum bağlantısı veya harita linki göndermek ister misiniz?',
          ['Konum eklemeyeceğim / Devam et']
        );
        break;
      case 'DATE_SELECT':
        addBotMessage('Müsait olduğunuz teslim alma veya hizmet tarihini seçiniz:', [
          'Bugün',
          'Yarın',
          '2 gün sonra',
          '3 gün sonra',
        ]);
        break;
      case 'TIME_SELECT':
        addBotMessage(
          'Uygun saat aralığını seçiniz:\n(Not: Kesin randevu verilmeden önce bunun bir sipariş talebi olduğu onayınızla teyit edilecektir.)',
          ['09.00–12.00', '12.00–15.00', '15.00–18.00', 'Firma beni arasın']
        );
        break;
      default:
        break;
    }
  };

  // Move forward through product details based on selected services
  const determineNextStepAfterProducts = (current: ChatStep): ChatStep => {
    const services = orderDraft.services || selectedServices;

    if (current === 'SERVICE_SELECT') {
      if (
        services.includes('Halı yıkama') ||
        services.includes('Yün veya şagi halı yıkama') ||
        services.includes('Çin veya Hint halısı yıkama')
      ) {
        return 'CARPET_COUNT';
      }
      if (services.includes('Koltuk yıkama')) return 'SOFA_TYPE';
      if (services.includes('Stor perde yıkama')) return 'CURTAIN_COUNT';
      if (services.includes('Araç koltuğu yıkama')) return 'VEHICLE_TYPE';
      return 'PHOTO_UPLOAD';
    }

    if (current === 'CARPET_STAINS') {
      if (services.includes('Koltuk yıkama')) return 'SOFA_TYPE';
      if (services.includes('Stor perde yıkama')) return 'CURTAIN_COUNT';
      if (services.includes('Araç koltuğu yıkama')) return 'VEHICLE_TYPE';
      return 'PHOTO_UPLOAD';
    }

    if (current === 'SOFA_STAINS') {
      if (services.includes('Stor perde yıkama')) return 'CURTAIN_COUNT';
      if (services.includes('Araç koltuğu yıkama')) return 'VEHICLE_TYPE';
      return 'PHOTO_UPLOAD';
    }

    if (current === 'CURTAIN_DISMOUNT') {
      if (services.includes('Araç koltuğu yıkama')) return 'VEHICLE_TYPE';
      return 'PHOTO_UPLOAD';
    }

    if (current === 'VEHICLE_TRUNK') {
      return 'PHOTO_UPLOAD';
    }

    return 'PHOTO_UPLOAD';
  };

  // Main interaction handler
  const handleUserInput = (text: string) => {
    addUserMessage(text);

    switch (currentStep) {
      case 'INITIAL':
        handleInitialChoice(text);
        break;

      case 'SERVICE_SELECT': {
        // Multi-select toggle or single select
        if (text === 'Birden fazla hizmet') {
          addBotMessage(
            'Lütfen listeden temizlenmesini istediğiniz tüm hizmetleri seçip "Seçimi Tamamla" butonuna basınız.',
            [
              'Halı yıkama',
              'Koltuk yıkama',
              'Stor perde yıkama',
              'Yün veya şagi halı yıkama',
              'Çin veya Hint halısı yıkama',
              'Araç koltuğu yıkama',
            ]
          );
          return;
        }

        const newSelected = selectedServices.includes(text)
          ? selectedServices.filter((s) => s !== text)
          : [...selectedServices, text];
        setSelectedServices(newSelected);
        setOrderDraft((prev) => ({ ...prev, services: newSelected }));

        // If clicked single choice directly:
        const next = determineNextStepAfterProducts('SERVICE_SELECT');
        goToStep(next);
        presentStep(next, { ...orderDraft, services: newSelected });
        break;
      }

      case 'CARPET_COUNT': {
        const count = parseInt(text.replace(/\D/g, ''), 10) || 1;
        setOrderDraft((prev) => ({
          ...prev,
          carpetDetails: {
            count,
            dimensions: prev.carpetDetails?.dimensions || [],
            type: prev.carpetDetails?.type || 'Makine halısı',
            calculatedM2: count * 4,
          },
        }));
        goToStep('CARPET_DIMS');
        presentStep('CARPET_DIMS', orderDraft);
        break;
      }

      case 'CARPET_DIMS': {
        const dims = [text];
        setOrderDraft((prev) => ({
          ...prev,
          carpetDetails: {
            ...(prev.carpetDetails || { count: 1, type: 'Makine halısı', calculatedM2: 4 }),
            dimensions: dims,
          },
        }));
        goToStep('CARPET_TYPE');
        presentStep('CARPET_TYPE', orderDraft);
        break;
      }

      case 'CARPET_TYPE': {
        setOrderDraft((prev) => ({
          ...prev,
          carpetDetails: {
            ...(prev.carpetDetails || { count: 1, dimensions: [], calculatedM2: 4 }),
            type: text,
          },
        }));
        goToStep('CARPET_STAINS');
        presentStep('CARPET_STAINS', orderDraft);
        break;
      }

      case 'CARPET_STAINS': {
        setOrderDraft((prev) => ({
          ...prev,
          carpetDetails: {
            ...(prev.carpetDetails || { count: 1, dimensions: [], type: 'Makine halısı', calculatedM2: 4 }),
            stainNote: text,
          },
        }));
        const next = determineNextStepAfterProducts('CARPET_STAINS');
        goToStep(next);
        presentStep(next, orderDraft);
        break;
      }

      case 'SOFA_TYPE': {
        const currentSofa: SofaDetail = {
          type: text,
          seatingCount: text.includes('takım') ? 7 : text.includes('köşe') ? 5 : 3,
        };
        setOrderDraft((prev) => ({
          ...prev,
          sofaDetails: [currentSofa],
        }));
        goToStep('SOFA_SEATS');
        presentStep('SOFA_SEATS', orderDraft);
        break;
      }

      case 'SOFA_SEATS': {
        const seats = parseInt(text.replace(/\D/g, ''), 10) || 3;
        setOrderDraft((prev) => {
          const sofas = [...(prev.sofaDetails || [])];
          if (sofas.length > 0) {
            sofas[0].seatingCount = seats;
          }
          return { ...prev, sofaDetails: sofas };
        });
        goToStep('SOFA_FABRIC');
        presentStep('SOFA_FABRIC', orderDraft);
        break;
      }

      case 'SOFA_FABRIC': {
        setOrderDraft((prev) => {
          const sofas = [...(prev.sofaDetails || [])];
          if (sofas.length > 0) {
            sofas[0].fabricType = text;
          }
          return { ...prev, sofaDetails: sofas };
        });
        goToStep('SOFA_STAINS');
        presentStep('SOFA_STAINS', orderDraft);
        break;
      }

      case 'SOFA_STAINS': {
        setOrderDraft((prev) => {
          const sofas = [...(prev.sofaDetails || [])];
          if (sofas.length > 0) {
            sofas[0].stainNote = text;
          }
          return { ...prev, sofaDetails: sofas };
        });
        const next = determineNextStepAfterProducts('SOFA_STAINS');
        goToStep(next);
        presentStep(next, orderDraft);
        break;
      }

      case 'CURTAIN_COUNT': {
        const count = parseInt(text.replace(/\D/g, ''), 10) || 1;
        setOrderDraft((prev) => ({
          ...prev,
          curtainDetails: {
            count,
            demountInstallRequest: false,
            calculatedM2: count * 3,
          },
        }));
        goToStep('CURTAIN_DIMS');
        presentStep('CURTAIN_DIMS', orderDraft);
        break;
      }

      case 'CURTAIN_DIMS': {
        setOrderDraft((prev) => ({
          ...prev,
          curtainDetails: {
            ...(prev.curtainDetails || { count: 1, demountInstallRequest: false, calculatedM2: 3 }),
            dimensions: text,
          },
        }));
        goToStep('CURTAIN_DISMOUNT');
        presentStep('CURTAIN_DISMOUNT', orderDraft);
        break;
      }

      case 'CURTAIN_DISMOUNT': {
        const demount = text.toLowerCase().includes('evet');
        setOrderDraft((prev) => ({
          ...prev,
          curtainDetails: {
            ...(prev.curtainDetails || { count: 1, calculatedM2: 3 }),
            demountInstallRequest: demount,
          },
        }));
        const next = determineNextStepAfterProducts('CURTAIN_DISMOUNT');
        goToStep(next);
        presentStep(next, orderDraft);
        break;
      }

      case 'VEHICLE_TYPE': {
        setOrderDraft((prev) => ({
          ...prev,
          vehicleDetails: {
            vehicleType: text,
            brandModel: '',
            seatCount: 5,
            floorTrunkCleanRequest: false,
          },
        }));
        goToStep('VEHICLE_BRAND');
        presentStep('VEHICLE_BRAND', orderDraft);
        break;
      }

      case 'VEHICLE_BRAND': {
        setOrderDraft((prev) => ({
          ...prev,
          vehicleDetails: {
            ...(prev.vehicleDetails || { vehicleType: 'Binek', seatCount: 5, floorTrunkCleanRequest: false }),
            brandModel: text,
          },
        }));
        goToStep('VEHICLE_SEATS');
        presentStep('VEHICLE_SEATS', orderDraft);
        break;
      }

      case 'VEHICLE_SEATS': {
        const seats = parseInt(text.replace(/\D/g, ''), 10) || 5;
        setOrderDraft((prev) => ({
          ...prev,
          vehicleDetails: {
            ...(prev.vehicleDetails || { vehicleType: 'Binek', brandModel: '', floorTrunkCleanRequest: false }),
            seatCount: seats,
          },
        }));
        goToStep('VEHICLE_TRUNK');
        presentStep('VEHICLE_TRUNK', orderDraft);
        break;
      }

      case 'VEHICLE_TRUNK': {
        const trunk = text.toLowerCase().includes('evet');
        setOrderDraft((prev) => ({
          ...prev,
          vehicleDetails: {
            ...(prev.vehicleDetails || { vehicleType: 'Binek', brandModel: '', seatCount: 5 }),
            floorTrunkCleanRequest: trunk,
          },
        }));
        const next = determineNextStepAfterProducts('VEHICLE_TRUNK');
        goToStep(next);
        presentStep(next, orderDraft);
        break;
      }

      case 'PHOTO_UPLOAD': {
        goToStep('DELIVERY_SELECT');
        presentStep('DELIVERY_SELECT', orderDraft);
        break;
      }

      case 'DELIVERY_SELECT': {
        const deliveryType = text as 'Evimden alınsın' | 'Kendim getireceğim' | 'Yerinde temizlik istiyorum';
        setOrderDraft((prev) => ({
          ...prev,
          delivery: { type: deliveryType },
        }));

        if (deliveryType === 'Kendim getireceğim') {
          addBotMessage(
            `🏢 Cömertler Halı ve Koltuk Yıkama Fabrika/Şube Bilgilerimiz:\n\n📍 Adres: ${COMPANY_INFO.address}\n⏰ Çalışma Saatleri: ${COMPANY_INFO.workingHours}\n📞 Telefon: ${COMPANY_INFO.phone}\n\nÜrünlerinizi mesai saatleri içerisinde dilediğiniz zaman getirebilirsiniz. Şimdi sipariş kaydınızı tamamlamak için iletişim bilgilerinizi alalım.`
          );
          goToStep('CUST_NAME');
          presentStep('CUST_NAME', orderDraft);
        } else {
          goToStep('CUST_NAME');
          presentStep('CUST_NAME', orderDraft);
        }
        break;
      }

      case 'CUST_NAME': {
        if (text.trim().length < 2) {
          addBotMessage('Lütfen geçerli bir ad ve soyad giriniz:');
          return;
        }
        setOrderDraft((prev) => ({
          ...prev,
          customer: {
            fullName: text.trim(),
            phone: prev.customer?.phone || '',
          },
        }));
        goToStep('CUST_PHONE');
        presentStep('CUST_PHONE', orderDraft);
        break;
      }

      case 'CUST_PHONE': {
        const validation = validateTurkishPhone(text);
        if (!validation.isValid) {
          addBotMessage(
            validation.errorMessage ||
              'Lütfen geçerli bir telefon numarası giriniz (Örnek: 0535 392 48 10 veya 535 392 48 10).'
          );
          return;
        }
        setOrderDraft((prev) => ({
          ...prev,
          customer: {
            fullName: prev.customer?.fullName || '',
            phone: validation.formatted,
          },
        }));
        goToStep('CUST_ALT_PHONE');
        presentStep('CUST_ALT_PHONE', orderDraft);
        break;
      }

      case 'CUST_ALT_PHONE': {
        let alt = text;
        if (text.toLowerCase().includes('yok') || text.toLowerCase().includes('devam')) {
          alt = '';
        } else {
          const validation = validateTurkishPhone(text, true);
          if (validation.isValid && validation.formatted) {
            alt = validation.formatted;
          }
        }
        setOrderDraft((prev) => ({
          ...prev,
          customer: {
            fullName: prev.customer?.fullName || '',
            phone: prev.customer?.phone || '',
            altPhone: alt,
          },
        }));

        if (orderDraft.delivery?.type === 'Kendim getireceğim') {
          goToStep('DATE_SELECT');
          presentStep('DATE_SELECT', orderDraft);
        } else {
          goToStep('ADDR_DISTRICT');
          presentStep('ADDR_DISTRICT', orderDraft);
        }
        break;
      }

      case 'ADDR_DISTRICT': {
        setOrderDraft((prev) => ({
          ...prev,
          delivery: {
            type: prev.delivery?.type || 'Evimden alınsın',
            address: {
              district: text,
              neighborhood: '',
              street: '',
              buildingNo: '',
              apartmentNo: '',
              floor: '',
            },
          },
        }));
        goToStep('ADDR_NEIGHBORHOOD');
        presentStep('ADDR_NEIGHBORHOOD', orderDraft);
        break;
      }

      case 'ADDR_NEIGHBORHOOD': {
        setOrderDraft((prev) => ({
          ...prev,
          delivery: {
            type: prev.delivery?.type || 'Evimden alınsın',
            address: {
              ...(prev.delivery?.address || { district: 'Gaziosmanpaşa', street: '', buildingNo: '', apartmentNo: '', floor: '' }),
              neighborhood: text,
            },
          },
        }));
        goToStep('ADDR_STREET');
        presentStep('ADDR_STREET', orderDraft);
        break;
      }

      case 'ADDR_STREET': {
        setOrderDraft((prev) => ({
          ...prev,
          delivery: {
            type: prev.delivery?.type || 'Evimden alınsın',
            address: {
              ...(prev.delivery?.address || { district: 'Gaziosmanpaşa', neighborhood: '', buildingNo: '', apartmentNo: '', floor: '' }),
              street: text,
            },
          },
        }));
        goToStep('ADDR_BUILDING');
        presentStep('ADDR_BUILDING', orderDraft);
        break;
      }

      case 'ADDR_BUILDING': {
        setOrderDraft((prev) => ({
          ...prev,
          delivery: {
            type: prev.delivery?.type || 'Evimden alınsın',
            address: {
              ...(prev.delivery?.address || { district: 'Gaziosmanpaşa', neighborhood: '', street: '', apartmentNo: '', floor: '' }),
              buildingNo: text,
            },
          },
        }));
        goToStep('ADDR_APT_FLOOR');
        presentStep('ADDR_APT_FLOOR', orderDraft);
        break;
      }

      case 'ADDR_APT_FLOOR': {
        setOrderDraft((prev) => ({
          ...prev,
          delivery: {
            type: prev.delivery?.type || 'Evimden alınsın',
            address: {
              ...(prev.delivery?.address || { district: 'Gaziosmanpaşa', neighborhood: '', street: '', buildingNo: '' }),
              apartmentNo: text,
              floor: text.includes('kat') ? text : `Kat: ${text}`,
            },
          },
        }));
        goToStep('ADDR_DIRECTIONS');
        presentStep('ADDR_DIRECTIONS', orderDraft);
        break;
      }

      case 'ADDR_DIRECTIONS': {
        const directions = text.toLowerCase().includes('yok') ? '' : text;
        setOrderDraft((prev) => ({
          ...prev,
          delivery: {
            type: prev.delivery?.type || 'Evimden alınsın',
            address: {
              ...(prev.delivery?.address || { district: '', neighborhood: '', street: '', buildingNo: '', apartmentNo: '', floor: '' }),
              directions,
            },
          },
        }));
        goToStep('ADDR_LOCATION_URL');
        presentStep('ADDR_LOCATION_URL', orderDraft);
        break;
      }

      case 'ADDR_LOCATION_URL': {
        const loc = text.toLowerCase().includes('eklemeyeceğim') ? '' : text;
        setOrderDraft((prev) => ({
          ...prev,
          delivery: {
            type: prev.delivery?.type || 'Evimden alınsın',
            address: {
              ...(prev.delivery?.address || { district: '', neighborhood: '', street: '', buildingNo: '', apartmentNo: '', floor: '' }),
              locationUrl: loc,
            },
          },
        }));
        goToStep('DATE_SELECT');
        presentStep('DATE_SELECT', orderDraft);
        break;
      }

      case 'DATE_SELECT': {
        setOrderDraft((prev) => ({
          ...prev,
          appointment: {
            day: text,
            timeSlot: prev.appointment?.timeSlot || '12.00–15.00',
          },
        }));
        goToStep('TIME_SELECT');
        presentStep('TIME_SELECT', orderDraft);
        break;
      }

      case 'TIME_SELECT': {
        const timeSlot = text as '09.00–12.00' | '12.00–15.00' | '15.00–18.00' | 'Firma beni arasın';
        const updatedDraft = {
          ...orderDraft,
          appointment: {
            day: orderDraft.appointment?.day || 'Bugün',
            timeSlot,
          },
        };

        // Calculate final estimated price
        const pricing = calculateEstimatedPrice(updatedDraft);
        updatedDraft.pricing = pricing;
        setOrderDraft(updatedDraft);

        goToStep('SUMMARY_CONFIRM');
        addBotMessage(
          'Tüm bilgiler toplandı. Sipariş özetiniz aşağıda hazırlanmıştır.\n\nLütfen bilgilerinizi kontrol edip "Siparişi Onayla" butonuna basınız.'
        );
        break;
      }

      case 'TRACKING_QUERY': {
        onOpenTracking(text);
        addBotMessage(
          `🔍 "${text}" sorgunuz için sipariş takip penceresi açıldı. Dilediğiniz zaman yeni sorgulama yapabilirsiniz.`,
          ['Yeni sipariş vermek istiyorum', 'Ana Menü']
        );
        break;
      }

      case 'REPRESENTATIVE': {
        if (text.includes('Telefonla')) {
          window.location.href = `tel:${COMPANY_INFO.phoneRaw}`;
        } else if (text.includes('WhatsApp')) {
          window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}`, '_blank');
        } else {
          resetChat();
        }
        break;
      }

      default:
        // Free text default fallback
        addBotMessage(
          `Mesajınız alındı: "${text}".\nSize en doğru şekilde yardımcı olmak için lütfen aşağıdaki seçenekleri kullanınız:`,
          ['Yeni sipariş vermek istiyorum', 'Fiyat hesaplamak istiyorum', 'Temsilciye Bağlan', 'Ana Menü']
        );
        break;
    }
  };

  const handlePhotoUpload = (photos: string[]) => {
    setOrderDraft((prev) => ({
      ...prev,
      photos: [...(prev.photos || []), ...photos],
    }));
    addBotMessage(
      `📸 ${photos.length} adet fotoğraf başarıyla eklendi. Ürün uzmanlarımız fotoğrafları inceleyerek kesin fiyatı onaylayacaktır.`
    );
    goToStep('DELIVERY_SELECT');
    presentStep('DELIVERY_SELECT', orderDraft);
  };

  const handleConfirmOrder = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const trackingNumber = generateTrackingNumber();
      const createdAt = formatDateTime();

      const finalOrder: Order = {
        id: `ord-${Date.now()}`,
        trackingNumber,
        createdAt,
        status: 'Yeni talep',
        customer: orderDraft.customer || { fullName: 'Müşteri', phone: '' },
        services: orderDraft.services || selectedServices,
        carpetDetails: orderDraft.carpetDetails,
        sofaDetails: orderDraft.sofaDetails,
        curtainDetails: orderDraft.curtainDetails,
        vehicleDetails: orderDraft.vehicleDetails,
        additionalNotes: orderDraft.additionalNotes,
        delivery: orderDraft.delivery || { type: 'Evimden alınsın' },
        appointment: orderDraft.appointment || { day: 'Bugün', timeSlot: '12.00–15.00' },
        pricing: orderDraft.pricing || calculateEstimatedPrice(orderDraft),
        photos: orderDraft.photos || [],
        consentReceived: true,
      };

      const success = addOrder(finalOrder);
      if (success) {
        setActiveCreatedOrder(finalOrder);
        goToStep('ORDER_COMPLETED');
        addBotMessage(
          `Sipariş talebiniz başarıyla oluşturuldu ✅\n\nTakip Numaranız: ${trackingNumber}\n\nTalebiniz Cömertler ekibine iletilmek üzere hazırlandı. Kesin randevu ve fiyat bilgisi için sizinle iletişime geçilecektir.`
        );
      } else {
        addBotMessage('⚠️ Bu sipariş daha önce sisteme kaydedilmiştir. Yeniden denemek için lütfen kontrol ediniz.');
      }
    } catch (e) {
      console.error(e);
      addBotMessage('⚠️ Sipariş kaydedilirken bir hata oluştu. Lütfen tekrar deneyiniz.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelOrder = () => {
    addBotMessage('Sipariş talebiniz iptal edildi. Yeni bir işlem yapmak isterseniz buradayım.');
    resetChat();
  };

  const handleEditInfo = () => {
    goToStep('CUST_NAME');
    presentStep('CUST_NAME', orderDraft);
  };

  const handleAddMoreProduct = () => {
    goToStep('SERVICE_SELECT');
    presentStep('SERVICE_SELECT', orderDraft);
  };

  const handleCallRequest = () => {
    addBotMessage(
      '📞 Arama talebiniz alındı! Müşteri temsilcimiz mesai saatleri içinde en kısa sürede sizi arayacaktır.'
    );
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-5 right-5 z-50">
        <button
          type="button"
          onClick={onToggle}
          className="group relative flex items-center gap-2.5 bg-orange-600 hover:bg-orange-700 text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-2xl shadow-orange-600/30 transition-all duration-300 hover:scale-105 active:scale-95"
          aria-label="WhatsApp Asistanı Aç"
          id="whatsapp-launcher-btn"
        >
          {/* Animated ripple badge */}
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>

          {/* WhatsApp Icon */}
          <div className="relative">
            <MessageSquare className="w-6 h-6 stroke-[2.2]" />
          </div>

          <div className="hidden sm:flex flex-col text-left">
            <span className="text-[11px] font-medium leading-none text-orange-100">WhatsApp Canlı Asistan</span>
            <span className="text-xs font-bold leading-tight mt-0.5">Sipariş Ver & Fiyat Al</span>
          </div>

          <div className="absolute -top-1.5 -right-1 bg-stone-900 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full border-2 border-white shadow">
            1
          </div>
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed bottom-2 right-2 sm:bottom-5 sm:right-5 z-50 w-[calc(100vw-16px)] sm:w-[410px] h-[calc(100vh-20px)] sm:h-[650px] max-h-[720px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200/80 animate-in fade-in slide-in-from-bottom-5 duration-300"
      id="whatsapp-chat-modal"
    >
      {/* WhatsApp authentic header */}
      <ChatHeader
        onClose={onToggle}
        onReset={resetChat}
      />

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-3 whatsapp-chat-bg chat-scrollbar flex flex-col">
        {/* Date badge */}
        <div className="flex justify-center my-2">
          <span className="bg-white/80 backdrop-blur-sm text-slate-600 text-[10px] font-medium px-2.5 py-0.5 rounded-full shadow-xs uppercase tracking-wider">
            Bugün
          </span>
        </div>

        {/* Encrypted notice like WhatsApp */}
        <div className="mx-auto max-w-xs text-center bg-[#ffeebd] text-amber-900 text-[10px] p-2 rounded-lg mb-3 shadow-xs border border-amber-200/60 leading-tight">
          🔒 Cömertler Halı ve Koltuk Yıkama Resmi Akıllı Sipariş Hattı. Tüm sipariş ve adres bilgileriniz güvenle korunmaktadır.
        </div>

        {/* Render chat bubbles */}
        {messages.map((msg) => (
          <ChatMessageBubble key={msg.id} message={msg} />
        ))}

        {/* Rich Order Summary Card when in confirm step */}
        {currentStep === 'SUMMARY_CONFIRM' && (
          <OrderSummaryCard
            orderDraft={orderDraft}
            onConfirm={handleConfirmOrder}
            onEdit={handleEditInfo}
            onAddMoreProduct={handleAddMoreProduct}
            onCancel={handleCancelOrder}
            isSubmitting={isSubmitting}
          />
        )}

        {/* Rich Success Card when order created */}
        {currentStep === 'ORDER_COMPLETED' && activeCreatedOrder && (
          <OrderSuccessCard
            order={activeCreatedOrder}
            onOpenReceipt={onOpenReceipt}
            onTrackOrder={onOpenTracking}
            onRequestCall={handleCallRequest}
          />
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Action Buttons if applicable */}
      {currentStep !== 'ORDER_COMPLETED' && currentStep !== 'SUMMARY_CONFIRM' && (
        <div className="bg-[#f0f2f5] pt-2">
          {messages.length > 0 && messages[messages.length - 1].options && (
            <QuickActionButtons
              options={messages[messages.length - 1].options || []}
              isMultiple={currentStep === 'SERVICE_SELECT'}
              selectedOptions={selectedServices}
              onSelectOption={handleUserInput}
              onSubmitMultiple={() => {
                if (selectedServices.length > 0) {
                  const next = determineNextStepAfterProducts('SERVICE_SELECT');
                  goToStep(next);
                  presentStep(next, { ...orderDraft, services: selectedServices });
                }
              }}
              showNavigationControls={currentStep !== 'INITIAL'}
              onGoBack={goBack}
              onGoHome={resetChat}
              onContactRep={() => handleInitialChoice('Müşteri temsilcisine ulaşmak istiyorum')}
            />
          )}
        </div>
      )}

      {/* Input area */}
      <ChatInputArea
        onSendMessage={handleUserInput}
        onUploadPhotos={handlePhotoUpload}
        placeholder={
          currentStep === 'CUST_PHONE'
            ? '05XX XXX XX XX...'
            : currentStep === 'CUST_NAME'
            ? 'Adınız ve Soyadınız...'
            : 'Mesajınızı yazın...'
        }
        disabled={currentStep === 'ORDER_COMPLETED'}
      />
    </div>
  );
};
