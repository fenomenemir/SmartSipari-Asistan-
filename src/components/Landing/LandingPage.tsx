import React, { useState } from 'react';
import {
  Phone,
  MessageSquare,
  Send,
  Truck,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  Search,
  Coffee,
  HeartHandshake,
  Star,
  ChevronRight,
  Info,
  CalendarCheck,
  PackageCheck,
  Droplets,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { COMPANY_INFO, SERVICE_DISTRICTS } from '../../constants/initialData';
import { FastOrderForm } from '../OrderForm/FastOrderForm';
import { BrandLogo } from '../Common/BrandLogo';
import { HygieneShowcase } from './HygieneShowcase';
import { Order } from '../../types';

interface LandingPageProps {
  onStartChatWithIntent: (intent: string) => void;
  onOpenTracking: (query?: string) => void;
  onOpenReceipt: (order: Order) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartChatWithIntent,
  onOpenTracking,
  onOpenReceipt,
}) => {
  const [trackingInput, setTrackingInput] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: 'Halılarım kaç iş günü içinde yıkanıp teslim edilir?',
      a: 'Emanet aldığımız halılar standart olarak 2 ila 3 iş günü içinde toz alma, 10 diskli fırçalı yıkama, kapalı fırın kurutma ve parfümlü ambalajlama aşamalarından geçerek kapınıza teslim edilir.',
    },
    {
      q: 'Adresten alma ve kapıya teslimat için servis ücreti ödüyor muyum?',
      a: 'Kesinlikle hayır. Hizmet bölgelerimizdeki tüm mahallelerden kapıdan alım ve kapıya teslimat servisimiz tamamen ücretsizdir. Kapıda sürpriz servis masrafı talep edilmez.',
    },
    {
      q: 'Koltuk yıkama yapıldıktan sonra koltuklar ne kadar sürede kurur?',
      a: 'Kullandığımız yüksek vakumlu endüstriyel ekstraksiyon makineleri sayesinde kumaşta su birikmez. Ortalama 4 ila 6 saat içinde koltuklarınız tamamen kurur ve aynı gün kullanıma hazır hale gelir.',
    },
    {
      q: 'Çay, kahve veya inatçı lekeler için ekstra ücret alıyor musunuz?',
      a: 'Hayır. Standart esnaf tarifemize bitkisel özel leke çıkarıcı uygulamalarımız dahildir. Ek leke çıkarma bedeli istenmez.',
    },
    {
      q: 'Yıkamadan memnun kalmazsam ne oluyor?',
      a: 'Esnaf sözümüz gereği memnuniyet garantisi sunuyoruz. Yıkamayı beğenmezseniz hiçbir ek ücret almadan eşyanızı baştan yıkar veya ödediğiniz ücreti iade ederiz.',
    },
  ];

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingInput.trim()) {
      onOpenTracking(trackingInput.trim());
    } else {
      onOpenTracking();
    }
  };

  const handleOrderCreated = (order: Order, platform: 'whatsapp' | 'telegram') => {
    // Show the receipt modal for customer's reference
    onOpenReceipt(order);
  };

  const scrollToForm = () => {
    const el = document.getElementById('siparis-ver');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col selection:bg-orange-200">
      {/* Top Neighborhood Greeting Ribbon */}
      <div className="bg-stone-900 text-stone-200 text-xs py-2.5 px-4 border-b border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0"></span>
            <span className="font-medium text-stone-300">
              Komşularımıza selamlar! 1998'den beri mahallenizin emanetine gözümüz gibi bakıyoruz.
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-stone-400">
            <span className="flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-orange-500" />
              Ücretsiz Kapıdan Alım & Teslimat
            </span>
            <span className="hidden md:inline text-stone-600">|</span>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="font-bold text-white hover:text-orange-400 transition-colors flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5 text-orange-500" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sincere Navigation */}
      <header className="bg-white/95 backdrop-blur-md border-b border-stone-200/90 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo & Slogan */}
          <a href="#" className="hover:opacity-95 transition-opacity">
            <BrandLogo size="md" variant="full" />
          </a>

          {/* Quick Nav Links & Direct Contact */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#fiyatlar"
              className="hidden lg:inline-block text-xs font-bold text-stone-700 hover:text-orange-700 px-3 py-2 rounded-xl hover:bg-stone-100 transition-colors"
            >
              Fiyat Tarifesi
            </a>
            <a
              href="#nasil-yikiyoruz"
              className="hidden lg:inline-block text-xs font-bold text-stone-700 hover:text-orange-700 px-3 py-2 rounded-xl hover:bg-stone-100 transition-colors"
            >
              Nasıl Yıkıyoruz?
            </a>
            <button
              type="button"
              onClick={() => onOpenTracking()}
              className="text-xs font-bold text-stone-700 hover:text-orange-700 px-3 py-2 rounded-xl hover:bg-stone-100 transition-colors flex items-center gap-1.5"
            >
              <Search className="w-3.5 h-3.5 text-orange-600" />
              <span className="hidden sm:inline">Talep & Halı Takibi</span>
            </button>

            <button
              type="button"
              onClick={scrollToForm}
              className="bg-orange-600 hover:bg-orange-700 active:scale-98 text-white font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-2xl shadow-md shadow-orange-600/20 transition-all flex items-center gap-1.5"
            >
              <span>Kapıdan Alım İste</span>
              <ChevronRight className="w-4 h-4 opacity-80" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section with Warm Neighborhood Vibe & Spotlight Fast Form */}
      <section className="relative overflow-hidden py-10 sm:py-16 border-b border-stone-200/80 bg-linear-to-b from-[#FFFDFB] to-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Authentic Tradesman Welcome & Neighborhood Value */}
            <div className="lg:col-span-5 space-y-6 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 text-orange-800 text-xs font-bold">
                <MapPin className="w-3.5 h-3.5 text-orange-600" />
                <span>Yıldıztabya Mah. Beyza Sokak • Mahallenizin Kendi Dükkanı</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-[1.2]">
                  Halılarınızı ve koltuklarınızı kendi evimizin eşyası gibi pırıl pırıl yapıyoruz.
                </h1>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  Biz fabrikasyon soğuk çağrı merkezi değiliz. 28 yıldır aynı sokakta dükkanı olan, komşusunun hatırını bilen Cömertler Halı Yıkama ailesiyiz. Kapınızdan güler yüzle alır, bitkisel şampuanlarla tertemiz yıkar, tozsuz kapalı fırınımızda kurutup mis gibi teslim ederiz.
                </p>
              </div>

              {/* 4 Esnaf Promises */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-white border border-stone-200/90 shadow-xs flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-stone-900">Ücretsiz Kapıdan Alım</h4>
                    <p className="text-[11px] text-stone-500 mt-0.5">Avrupa yakasında kapınızdan alıp kapınıza teslim ediyoruz.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-stone-200/90 shadow-xs flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-stone-900">Bitkisel Şampuanlar</h4>
                    <p className="text-[11px] text-stone-500 mt-0.5">Ağır kimyasal yok; bebekler ve evcil dostlar için güvenli.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-stone-200/90 shadow-xs flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-stone-900">Kapalı Kurutma Odası</h4>
                    <p className="text-[11px] text-stone-500 mt-0.5">Halılar sokakta toza maruz kalmaz, hijyenik fırında kurur.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-stone-200/90 shadow-xs flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-stone-900">Helal Kazanç & Esnaf Sözü</h4>
                    <p className="text-[11px] text-stone-500 mt-0.5">Beğenmezseniz ücret talep etmeyiz veya baştan yıkarız.</p>
                  </div>
                </div>
              </div>

              {/* Direct Phone & Chat Access */}
              <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-stone-900 block">Dilerseniz Telefonla da Arayabilirsiniz:</span>
                  <span className="text-stone-600">Ustamız telefonu bizzat kendisi açar.</span>
                </div>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm shrink-0"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Column: The Fast Order Form (WhatsApp & Telegram Enabled) */}
            <div className="lg:col-span-7">
              <FastOrderForm onOrderSuccess={handleOrderCreated} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: NASIL ÇALIŞIYORUZ? (HİJYEN GALERİSİ & 4 ADIMLI SÜREÇ) */}
      <section id="nasil-yikiyoruz" className="py-14 sm:py-20 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 1. Canlı Tesis Hijyen & Yıkama Görsel Showcase (Reel/Story Tarzı) */}
          <HygieneShowcase />

          {/* 2. Dört Adımda Esnaf Usulü Süreç (İkonlu) */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200/80">
                Şeffaf ve Titiz Hizmet
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                Kapınızdan Alıp Kapınıza Teslim Ediyoruz
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                Halı ve koltuklarınız her aşamada tecrübeli ustalarımızın gözetiminde işlem görür.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Adım 1: Talep & Randevu */}
              <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-stone-200/80 text-center space-y-3 relative group hover:border-orange-300 hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-600 border border-orange-500/25 flex items-center justify-center mx-auto shadow-xs group-hover:scale-105 group-hover:bg-orange-600 group-hover:text-white transition-all">
                  <CalendarCheck className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-700 bg-orange-100/70 px-2 py-0.5 rounded-full">
                    1. ADIM
                  </span>
                  <h3 className="font-bold text-stone-900 text-base pt-1">Alım Talebi & Randevu</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Formu doldurun veya WhatsApp'tan yazın; kapıdan alım talebiniz anında ustamıza düşer, size uygun randevu saati belirlenir.
                </p>
              </div>

              {/* Adım 2: Kapıdan Ücretsiz Alım */}
              <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-stone-200/80 text-center space-y-3 relative group hover:border-orange-300 hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-600 border border-orange-500/25 flex items-center justify-center mx-auto shadow-xs group-hover:scale-105 group-hover:bg-orange-600 group-hover:text-white transition-all">
                  <Truck className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-700 bg-orange-100/70 px-2 py-0.5 rounded-full">
                    2. ADIM
                  </span>
                  <h3 className="font-bold text-stone-900 text-base pt-1">Kapıdan Ücretsiz Alım</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Servis aracımız belirlenen saatte kapınıza gelir, halılarınızı emanet makbuzuyla teslim alır. Koltuk için evinize gelinir.
                </p>
              </div>

              {/* Adım 3: Bitkisel Yıkama & Fırın Odası */}
              <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-stone-200/80 text-center space-y-3 relative group hover:border-orange-300 hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-600 border border-orange-500/25 flex items-center justify-center mx-auto shadow-xs group-hover:scale-105 group-hover:bg-orange-600 group-hover:text-white transition-all">
                  <Droplets className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-700 bg-orange-100/70 px-2 py-0.5 rounded-full">
                    3. ADIM
                  </span>
                  <h3 className="font-bold text-stone-900 text-base pt-1">Bitkisel Yıkama & Fırın</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Toz alma sonrası çift yönlü fırçalanır, bol köpükle yıkanıp sokak tozu görmeyen kapalı fırın odalarında hijyenle kurutulur.
                </p>
              </div>

              {/* Adım 4: Mis Kokulu Parfümlü Teslimat */}
              <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-stone-200/80 text-center space-y-3 relative group hover:border-orange-300 hover:shadow-md transition-all">
                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-600 border border-orange-500/25 flex items-center justify-center mx-auto shadow-xs group-hover:scale-105 group-hover:bg-orange-600 group-hover:text-white transition-all">
                  <PackageCheck className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-700 bg-orange-100/70 px-2 py-0.5 rounded-full">
                    4. ADIM
                  </span>
                  <h3 className="font-bold text-stone-900 text-base pt-1">Mis Kokulu Teslimat</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Son kalite kontrolden geçip taranır, mis gibi parfümlenip özel ambalajla kapınıza getirilir. Kontrol edip ödersiniz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: ŞEFFAF ESNAF FİYAT TARİFESİ */}
      <section id="fiyatlar" className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700 bg-orange-100/70 px-3 py-1 rounded-full border border-orange-200">
              Sürpriz Yok, Ekstra Masraf Yok
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
              Şeffaf Esnaf Fiyat Tarifesi
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Tüm fiyatlarımız KDV dahil olup, adresten alım ve teslimat tamamen ücretsizdir.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Halı */}
            <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-2xl block mb-2">🧼</span>
                <h3 className="font-bold text-stone-900 text-base">Halı Yıkama</h3>
                <p className="text-xs text-stone-500 mt-1">Özel bitkisel leke çıkarıcı formül</p>
                <div className="my-4 pt-3 border-t border-stone-100 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-600">Standart Makine:</span>
                    <span className="font-bold text-stone-900">70 TL / m²</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Yün & Şagi Halı:</span>
                    <span className="font-bold text-stone-900">110 TL / m²</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">El Dokuma / Hint:</span>
                    <span className="font-bold text-stone-900">170 TL / m²</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={scrollToForm}
                className="w-full mt-2 py-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 font-bold text-xs transition-colors text-center"
              >
                Halı İçin Sipariş Ver
              </button>
            </div>

            {/* Koltuk */}
            <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-2xl block mb-2">🛋️</span>
                <h3 className="font-bold text-stone-900 text-base">Yerinde Koltuk Yıkama</h3>
                <p className="text-xs text-stone-500 mt-1">Sıcak sulu vakumlu derin temizlik</p>
                <div className="my-4 pt-3 border-t border-stone-100 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-600">Koltuk Takımı (3+2+1+1):</span>
                    <span className="font-bold text-stone-900">1.400 TL</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">L Tipi Köşe Koltuk:</span>
                    <span className="font-bold text-stone-900">1.200 TL</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Çekyat / Kanepe:</span>
                    <span className="font-bold text-stone-900">600 TL</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={scrollToForm}
                className="w-full mt-2 py-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 font-bold text-xs transition-colors text-center"
              >
                Koltuk Randevusu Al
              </button>
            </div>

            {/* Stor Perde */}
            <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-2xl block mb-2">🪟</span>
                <h3 className="font-bold text-stone-900 text-base">Stor & Zebra Perde</h3>
                <p className="text-xs text-stone-500 mt-1">Sökme & montaj dahil hizmet</p>
                <div className="my-4 pt-3 border-t border-stone-100 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-600">Stor Perde (m²):</span>
                    <span className="font-bold text-stone-900">65 TL / m²</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Zebra Perde (m²):</span>
                    <span className="font-bold text-stone-900">75 TL / m²</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Sökme / Montaj:</span>
                    <span className="font-bold text-orange-700">Ücretsiz</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={scrollToForm}
                className="w-full mt-2 py-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 font-bold text-xs transition-colors text-center"
              >
                Perde Yıkama İste
              </button>
            </div>

            {/* Araç Koltuğu */}
            <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-2xl block mb-2">🚗</span>
                <h3 className="font-bold text-stone-900 text-base">Araç Koltuk Temizliği</h3>
                <p className="text-xs text-stone-500 mt-1">Kumaş ve deri koltuk detaylı hijyen</p>
                <div className="my-4 pt-3 border-t border-stone-100 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-600">Binek Otomobil (5K):</span>
                    <span className="font-bold text-stone-900">1.100 TL</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">SUV / Crossover:</span>
                    <span className="font-bold text-stone-900">1.300 TL</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Taban + Bagaj Ekleme:</span>
                    <span className="font-bold text-stone-900">+500 TL</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={scrollToForm}
                className="w-full mt-2 py-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 font-bold text-xs transition-colors text-center"
              >
                Araç İçin Randevu Al
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: ON-PAGE TRACKING BOX */}
      <section className="py-12 bg-white border-b border-stone-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-3xl border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-700 block">
                Mevcut Siparişiniz Mi Var?
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-stone-900">
                Siparişinizi Canlı Olarak Takip Edin
              </h3>
              <p className="text-xs text-stone-600">
                Takip kodunuzu (Örn: COM-...) veya telefon numaranızı yazarak ürünlerinizin aşamasını anında öğrenin.
              </p>
            </div>

            <form onSubmit={handleTrackSubmit} className="flex gap-2 w-full sm:w-auto">
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Takip No veya 05XX..."
                className="bg-white border border-stone-300 rounded-xl px-4 py-2.5 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-orange-500 font-mono w-full sm:w-60"
              />
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-sm shrink-0 active:scale-95"
              >
                Sorgula
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* SECTION: MAHALLE ESNAFI USTA MEKTUBU & GARANTİSİ */}
      <section className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-stone-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-stone-200 shadow-sm relative overflow-hidden">
            <div className="space-y-4 relative z-10 max-w-3xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold text-xl">
                  🤝
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-stone-900">
                    Murat Usta'dan Mahallemize Söz
                  </h3>
                  <p className="text-xs text-stone-500">Cömertler Temizlik Kurucusu & Esnafı</p>
                </div>
              </div>

              <blockquote className="text-stone-700 text-sm sm:text-base leading-relaxed italic">
                “Biz bu mahallede bakkalın, komşunun, teyzenin yüzüne her sabah bakarız. Kapısını çaldığımız evin güveni bizim için her şeyden önce gelir. Yıkadığımız bir halı önce bizim kendi içimize sinmeli. Bir leke çıkmıyorsa bahane üretmez, açık yüreklilikle anlatırız. Eğer temizliğimizden en ufak bir şüpheniz veya memnuniyetsizliğiniz olursa, tek kuruş almayız veya halınızı baştan yıkarız. Dükkanımız Yıldıztabya'da yerli yerinde; çayımız her zaman demli, buyrun gelin tanışalım.”
              </blockquote>

              <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-stone-600">
                <span className="flex items-center gap-1.5 font-semibold text-stone-900">
                  <CheckCircle2 className="w-4 h-4 text-orange-600" />
                  Güler Yüzlü Hizmet
                </span>
                <span className="flex items-center gap-1.5 font-semibold text-stone-900">
                  <CheckCircle2 className="w-4 h-4 text-orange-600" />
                  %100 Memnuniyet Garantisi
                </span>
                <span className="flex items-center gap-1.5 font-semibold text-stone-900">
                  <CheckCircle2 className="w-4 h-4 text-orange-600" />
                  Zamanında Teslimat
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: KOMŞU YORUMLARI */}
      <section className="py-14 sm:py-20 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Gerçek Komşu Deneyimleri
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
              Mahallemiz Ne Diyor?
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Yıllardır aynı sokaklarda hizmet verdiğimiz komşularımızın samimi yorumları.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-stone-200 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-stone-700 leading-relaxed italic">
                  “15 yıldır Yıldıztabya'da oturuyorum, halılarımı da koltuklarımı da hep Cömertler'e veririm. Tertemiz ve mis gibi kokarak geliyor. Kapıya gelen gençler de son derece saygılı.”
                </p>
              </div>
              <div className="pt-3 border-t border-stone-200/80 text-xs">
                <p className="font-bold text-stone-900">Fatma Hanım</p>
                <p className="text-stone-500 text-[11px]">Gaziosmanpaşa / Yıldıztabya</p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-stone-200 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-stone-700 leading-relaxed italic">
                  “Çocuklar açık renkli kumaş koltuğa vişne suyu dökmüştü, çıkmaz diye düşünüyorduk. Murat Usta'nın ekibi geldi, yarım saatte ilk günkü gibi tertemiz yaptılar. Helal olsun.”
                </p>
              </div>
              <div className="pt-3 border-t border-stone-200/80 text-xs">
                <p className="font-bold text-stone-900">Ahmet Bey</p>
                <p className="text-stone-500 text-[11px]">Eyüpsultan / Rami</p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-stone-200 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-stone-700 leading-relaxed italic">
                  “Zebra perdeleri sökmeye gözüm korkuyordu, ustalar kendileri söktüler, pırıl pırıl yıkayıp yerine taktılar. Fiyatta da hiç sürpriz yapmadılar. Teşekkür ederiz.”
                </p>
              </div>
              <div className="pt-3 border-t border-stone-200/80 text-xs">
                <p className="font-bold text-stone-900">Merve Öğretmen</p>
                <p className="text-stone-500 text-[11px]">Bayrampaşa / Kartaltepe</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: SIKÇA SORULAN SORULAR (SSS) */}
      <section id="sss" className="py-14 sm:py-20 bg-white border-b border-stone-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200/80">
              Aklınıza Takılanlar
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
              Sıkça Sorulan Sorular
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Halı ve koltuk temizliğinde müşterilerimizin en çok merak ettiği konular.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-stone-200 bg-[#FAF8F5] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-stone-900 text-sm sm:text-base hover:text-orange-700 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-orange-600 shrink-0" />
                      <span>{faq.q}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-stone-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-stone-500 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-200/60 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Contact Prompt */}
          <div className="mt-8 p-5 rounded-2xl bg-orange-50/80 border border-orange-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <h4 className="font-extrabold text-stone-900 text-sm">
                Farklı bir sorunuz veya özel bir halınız mı var?
              </h4>
              <p className="text-xs text-stone-600 mt-0.5">
                Murat Usta'ya doğrudan WhatsApp'tan fotoğraf atıp bilgi alabilirsiniz.
              </p>
            </div>
            <a
              href="https://wa.me/905325552834?text=Merhaba%2C%20bir%20sorum%20olacakt%C4%B1"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors shrink-0 flex items-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp'tan Sor</span>
            </a>
          </div>
        </div>
      </section>

      {/* SINCERE FOOTER */}
      <footer className="bg-stone-900 text-stone-300 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-stone-800">
            {/* Brand */}
            <div className="space-y-3 md:col-span-2">
              <BrandLogo size="md" variant="full" theme="dark" />
              <p className="text-xs text-stone-400 leading-relaxed max-w-sm pt-1">
                1998'den bu yana Gaziosmanpaşa, Eyüpsultan, Bayrampaşa ve tüm çevre ilçelerde güvenle halı, koltuk, stor perde ve oto koltuğu yıkama hizmeti sunuyoruz.
              </p>
              <div className="flex items-center gap-2 pt-1 text-xs text-orange-400 font-semibold">
                <Coffee className="w-4 h-4 text-orange-500" />
                <span>Çayımız her zaman taze; dükkanımıza her zaman bekleriz.</span>
              </div>
            </div>

            {/* Address & Direct Phone */}
            <div className="space-y-2 text-xs">
              <h4 className="font-bold text-white text-sm">Dükkan & İletişim</h4>
              <p className="text-stone-400 flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </p>
              <p className="text-stone-400 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span>Cep/WhatsApp: {COMPANY_INFO.phone}</span>
              </p>
              <p className="text-stone-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span>{COMPANY_INFO.workingHours}</span>
              </p>
            </div>

            {/* Quick Order Actions */}
            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-white text-sm">Hızlı Sipariş Kanalları</h4>
              <p className="text-stone-400 text-[11px]">
                Formu doldurabilir ya da doğrudan WhatsApp / Telegram üzerinden yazabilirsiniz:
              </p>
              <div className="space-y-2">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent('Merhaba Cömertler Halı Yıkama, bilgi ve sipariş talebim var.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Hattımız</span>
                </a>

                <a
                  href={`https://t.me/${COMPANY_INFO.telegramUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-stone-800 hover:bg-stone-700 text-white font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-colors border border-stone-700"
                >
                  <Send className="w-3.5 h-3.5 text-orange-400" />
                  <span>Telegram Kanalımız</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-2">
            <p>© 1998 - 2026 {COMPANY_INFO.name}. Tüm hakları saklıdır.</p>
            <p className="flex items-center gap-1">
              <span>Mahallenizin güvenilir temizlik ustası</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
