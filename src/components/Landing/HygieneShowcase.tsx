import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Play,
  Pause,
  Droplets,
  Layers,
  Wind,
  CheckCircle2,
  ChevronRight,
  Maximize2,
} from 'lucide-react';

// Images generated for the hygiene process
const CARPET_WASH_IMG = '/src/assets/images/carpet_washing_clean_1789121123692.jpg';
const SOFA_CLEAN_IMG = '/src/assets/images/sofa_cleaning_detail_1789121140095.jpg';
const PACKAGING_IMG = '/src/assets/images/carpet_drying_packaging_1789121178372.jpg';

interface Stage {
  id: string;
  title: string;
  shortLabel: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
  duration: number; // in seconds for auto-progression
  icon: React.ComponentType<{ className?: string }>;
}

const HYGIENE_STAGES: Stage[] = [
  {
    id: 'hali-yikama',
    title: 'Otomatik Fırçalı & Çift Yönlü Halı Yıkama',
    shortLabel: '1. Fırçalı Yıkama',
    tagline: 'Bitkisel köpükle dipten uca derinlemesine arınma',
    description:
      'Halılarınız önce toz çırpma makinesinden geçer. Ardından endüstriyel 10 diskli fırça sisteminde, dokusuna zarar vermeyen bitkisel şampuanla çift yönlü yıkanır ve bol tatlı suyla durulanır.',
    image: CARPET_WASH_IMG,
    features: ['10 Diskli Döner Fırça', 'Doğal Bitkisel Şampuan', 'Sıfır Kimyasal Kalıntı'],
    duration: 6,
    icon: Droplets,
  },
  {
    id: 'koltuk-yikama',
    title: 'Yerinde Sıcak Sulu Koltuk & Yatak Ekstraksiyonu',
    shortLabel: '2. Buharlı Koltuk',
    tagline: 'Kumaş liflerindeki mayt, akar ve inatçı lekeleri söker',
    description:
      'Evinizde yerinde uygulanan koltuk temizliğinde, yüksek vakumlu profesyonel ekstraksiyon makineleri kullanılır. Kumaş ıslanıp çürümez; özel leke çıkarıcı formülümüzle kumaş ilk günkü canlılığına kavuşur.',
    image: SOFA_CLEAN_IMG,
    features: ['Yüksek Emiş Gücü', 'Mite & Alerjen Temizliği', '4 Saatte Tam Kuruma'],
    duration: 6,
    icon: Layers,
  },
  {
    id: 'firin-kurutma',
    title: 'Kapalı Fırın Kurutma & Hijyenik Ambalajlama',
    shortLabel: '3. Fırın & Teslimat',
    tagline: 'Dış ortamın egzoz ve sokak tozuna maruz kalmadan kurur',
    description:
      'Yıkanan halılar sokakta veya balkonda kurutulmaz! Sıcak hava sirkülasyonlu, nem alma cihazlı kapalı fırın odalarında 12 saatte kurutulur, taranır, mis kokulu parfümle hava alabilir rulo poşete sarılır.',
    image: PACKAGING_IMG,
    features: ['Kapalı Hijyen Odası', 'Nem Alma Teknolojisi', 'Özel Parfümlü Ambalaj'],
    duration: 6,
    icon: Wind,
  },
];

export const HygieneShowcase: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const currentStage = HYGIENE_STAGES[activeStageIndex];

  // Auto-play progress bar like short video / story reel
  useEffect(() => {
    if (!isPlaying) return;

    const interval = 50; // ms
    const step = (interval / (currentStage.duration * 1000)) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveStageIndex((prevIndex) => (prevIndex + 1) % HYGIENE_STAGES.length);
          return 0;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isPlaying, currentStage, activeStageIndex]);

  const handleSelectStage = (index: number) => {
    setActiveStageIndex(index);
    setProgress(0);
  };

  return (
    <div className="bg-white rounded-3xl border border-stone-200 shadow-xl shadow-stone-200/40 overflow-hidden">
      {/* Top Header Bar */}
      <div className="p-5 sm:p-7 border-b border-stone-200/80 bg-[#FAF8F5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-800 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border border-orange-200">
              <span className="w-2 h-2 rounded-full bg-orange-600 animate-ping" />
              Tesisimizden Canlı Temizlik Aşamaları
            </span>
            <span className="text-xs text-stone-500 hidden sm:inline">• 100% Şeffaf Yıkama</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
            Eşyalarınız Nasıl Yıkanıyor? Hijyen Standardımız
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Sokak tozu değmeden, otomatik fırçalar ve kapalı fırın odalarında pırıl pırıl temizlik.
          </p>
        </div>

        {/* Play/Pause Story Reel Toggle */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-stone-300 text-stone-700 text-xs font-bold hover:bg-stone-50 transition-colors shadow-2xs"
            aria-label={isPlaying ? 'Durdur' : 'Oynat'}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-orange-600 fill-orange-600" />
                <span>Durdur</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-orange-600 fill-orange-600" />
                <span>Oynat</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Story / Video Progress Tabs on Top of Media */}
      <div className="grid grid-cols-3 bg-stone-100 p-1.5 gap-1.5 border-b border-stone-200">
        {HYGIENE_STAGES.map((stage, idx) => {
          const isActive = idx === activeStageIndex;
          const StageIcon = stage.icon;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => handleSelectStage(idx)}
              className={`relative text-left p-2.5 sm:p-3 rounded-2xl transition-all flex flex-col justify-between overflow-hidden ${
                isActive
                  ? 'bg-white shadow-sm text-stone-900'
                  : 'hover:bg-white/60 text-stone-600'
              }`}
            >
              {/* Progress fill bar */}
              {isActive && (
                <div
                  className="absolute left-0 bottom-0 top-0 bg-orange-500/10 transition-all pointer-events-none"
                  style={{ width: `${progress}%` }}
                />
              )}
              {/* Top line indicator */}
              <div className="w-full bg-stone-200 h-1 rounded-full overflow-hidden mb-2">
                <div
                  className={`h-full transition-all duration-75 ${
                    isActive
                      ? 'bg-orange-600'
                      : idx < activeStageIndex
                      ? 'bg-orange-300'
                      : 'bg-transparent'
                  }`}
                  style={{ width: isActive ? `${progress}%` : idx < activeStageIndex ? '100%' : '0%' }}
                />
              </div>

              <div className="flex items-center gap-1.5 relative z-10">
                <StageIcon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-orange-600' : 'text-stone-400'}`} />
                <span className="font-bold text-xs sm:text-sm line-clamp-1">{stage.shortLabel}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage Display (Video / High-Res Photo Canvas) */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Photo Frame with Overlay Badges */}
        <div className="lg:col-span-7 relative bg-stone-900 overflow-hidden min-h-[260px] sm:min-h-[380px] flex items-center justify-center group">
          <img
            key={currentStage.image}
            src={currentStage.image}
            alt={currentStage.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover max-h-[440px] transition-transform duration-700 group-hover:scale-105 animate-in fade-in zoom-in-95 duration-500"
          />

          {/* Vignette Gradients */}
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

          {/* Top Live Badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="bg-black/60 backdrop-blur-md text-white border border-white/20 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              CANLI TESİS GÖRÜNTÜSÜ
            </span>
            <span className="bg-orange-600/90 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full hidden sm:inline-block">
              {activeStageIndex + 1} / {HYGIENE_STAGES.length}
            </span>
          </div>

          {/* Bottom Title on Image (Mobile) */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <p className="text-xs text-orange-300 font-semibold mb-0.5">
              {currentStage.tagline}
            </p>
            <h4 className="text-base sm:text-xl font-extrabold drop-shadow-md">
              {currentStage.title}
            </h4>
          </div>
        </div>

        {/* Right Side: Detailed Narrative & Proof Points */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>Garantili Hijyen Standardı</span>
            </div>

            <h4 className="text-lg sm:text-xl font-extrabold text-stone-900 leading-snug">
              {currentStage.title}
            </h4>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {currentStage.description}
            </p>

            {/* Feature Pills */}
            <div className="space-y-2 pt-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
                Öne Çıkan Özellikler:
              </span>
              <div className="flex flex-wrap gap-2">
                {currentStage.features.map((feat, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold bg-stone-50 border border-stone-200 text-stone-800 px-3 py-1.5 rounded-xl"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    <span>{feat}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Trust Guarantee Box */}
          <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/80 text-xs text-stone-700 space-y-1">
            <div className="flex items-center gap-2 font-bold text-stone-900">
              <ShieldCheck className="w-4 h-4 text-orange-600 shrink-0" />
              <span>Murat Usta Güvencesi:</span>
            </div>
            <p className="text-[11px] text-stone-600 leading-relaxed">
              “Eşyalarınız fabrikamıza girdiği andan itibaren sigortalıdır. Yıkama veya kurutmada en ufak yıpranma, çekme veya renk solması yaşanmaz.”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
