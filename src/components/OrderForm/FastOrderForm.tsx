import React, { useState } from 'react';
import {
  Send,
  MessageSquare,
  Sparkles,
  MapPin,
  Calendar,
  Clock,
  User,
  Phone,
  CheckCircle2,
  AlertCircle,
  FileText,
  ShieldCheck,
  ChevronRight,
  Info,
  Truck,
} from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { Order, CarpetDetail, SofaDetail, CurtainDetail, VehicleSeatDetail } from '../../types';
import { COMPANY_INFO, SERVICE_DISTRICTS } from '../../constants/initialData';
import { getWhatsAppUrl, getTelegramShareUrl } from '../../utils/messaging';
import { BrandLogo } from '../Common/BrandLogo';

interface FastOrderFormProps {
  onOrderSuccess: (order: Order, platform: 'whatsapp' | 'telegram') => void;
}

export const FastOrderForm: React.FC<FastOrderFormProps> = ({ onOrderSuccess }) => {
  const { addOrder, pricing } = useOrder();

  // Selected Service
  const [selectedService, setSelectedService] = useState<'hali' | 'koltuk' | 'perde' | 'arac'>('hali');

  // Halı state
  const [carpetCount, setCarpetCount] = useState<number>(3);
  const [carpetType, setCarpetType] = useState<string>('Standart Makine Halısı');
  const [carpetM2, setCarpetM2] = useState<number>(12); // approx total m2
  const [carpetStainNote, setCarpetStainNote] = useState<string>('');

  // Koltuk state
  const [sofaType, setSofaType] = useState<string>('Koltuk Takımı (3+2+1+1)');
  const [sofaSeats, setSofaSeats] = useState<number>(7);
  const [sofaFabric, setSofaFabric] = useState<string>('Kumaş / Nubuk');
  const [sofaStainNote, setSofaStainNote] = useState<string>('');

  // Perde state
  const [curtainCount, setCurtainCount] = useState<number>(2);
  const [demountRequest, setDemountRequest] = useState<boolean>(true);

  // Araç state
  const [vehicleType, setVehicleType] = useState<string>('Binek Otomobil (5 Koltuk)');
  const [vehicleDetailFloor, setVehicleDetailFloor] = useState<boolean>(false);

  // Customer & Address
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [altPhone, setAltPhone] = useState('');
  const [district, setDistrict] = useState(SERVICE_DISTRICTS[0] || 'Gaziosmanpaşa');
  const [neighborhood, setNeighborhood] = useState('');
  const [street, setStreet] = useState('');
  const [buildingNo, setBuildingNo] = useState('');
  const [apartmentNo, setApartmentNo] = useState('');
  const [floor, setFloor] = useState('');
  const [directions, setDirections] = useState('');

  // Date & Time
  const today = new Date().toISOString().split('T')[0];
  const [appointmentDay, setAppointmentDay] = useState(today);
  const [timeSlot, setTimeSlot] = useState<'09.00–12.00' | '12.00–15.00' | '15.00–18.00' | 'Firma beni arasın'>('12.00–15.00');

  // General notes
  const [generalNote, setGeneralNote] = useState('');

  // Form errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  // Calculate estimated price
  const calculateEstimatedPrice = (): number => {
    let sum = 0;
    if (selectedService === 'hali') {
      const rate =
        carpetType.includes('Yün') || carpetType.includes('Şagi')
          ? pricing.yunShagiM2
          : carpetType.includes('El') || carpetType.includes('Hint')
          ? pricing.cinHintM2
          : pricing.haliM2;
      sum = (carpetM2 || carpetCount * 4) * rate;
    } else if (selectedService === 'koltuk') {
      if (sofaType.includes('Köşe')) sum = pricing.koseKoltuk;
      else if (sofaType.includes('Çekyat')) sum = pricing.cekyat;
      else sum = pricing.koltukTakimi;
    } else if (selectedService === 'perde') {
      sum = curtainCount * 3.5 * pricing.storPerdeM2;
    } else if (selectedService === 'arac') {
      sum = pricing.aracKoltuk + (vehicleDetailFloor ? pricing.aracTabanBagaj : 0);
    }
    return Math.round(sum);
  };

  const estimatedTotal = calculateEstimatedPrice();

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Lütfen adınızı ve soyadınızı giriniz.';
    const cleanPh = phone.replace(/\D/g, '');
    if (!cleanPh || cleanPh.length < 10) {
      newErrors.phone = 'Geçerli bir telefon numarası giriniz (örn: 0535 123 45 67).';
    }
    if (!neighborhood.trim()) newErrors.neighborhood = 'Lütfen mahallenizi belirtiniz.';
    if (!street.trim()) newErrors.street = 'Lütfen cadde veya sokak bilgisini giriniz.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendOrder = (platform: 'whatsapp' | 'telegram') => {
    if (!validateForm()) {
      const errEl = document.getElementById('order-form-error-anchor');
      if (errEl) errEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setSubmitting(true);

    // Build order object
    const serviceNameMap: Record<string, string> = {
      hali: 'Halı Yıkama',
      koltuk: 'Yerinde Koltuk Yıkama',
      perde: 'Stor & Zebra Perde',
      arac: 'Araç Koltuk Yıkama',
    };

    let carpetDetails: CarpetDetail | undefined;
    let sofaDetails: SofaDetail[] | undefined;
    let curtainDetails: CurtainDetail | undefined;
    let vehicleDetails: VehicleSeatDetail | undefined;

    if (selectedService === 'hali') {
      carpetDetails = {
        count: carpetCount,
        dimensions: [`~${carpetM2} m²`],
        type: carpetType,
        stainNote: carpetStainNote || undefined,
        calculatedM2: carpetM2,
      };
    } else if (selectedService === 'koltuk') {
      sofaDetails = [
        {
          type: sofaType,
          seatingCount: sofaSeats,
          fabricType: sofaFabric,
          stainNote: sofaStainNote || undefined,
        },
      ];
    } else if (selectedService === 'perde') {
      curtainDetails = {
        count: curtainCount,
        demountInstallRequest: demountRequest,
        calculatedM2: curtainCount * 3.5,
      };
    } else if (selectedService === 'arac') {
      vehicleDetails = {
        vehicleType,
        brandModel: 'Müşteri Aracı',
        seatCount: 5,
        floorTrunkCleanRequest: vehicleDetailFloor,
      };
    }

    const newOrderData: Omit<Order, 'id' | 'trackingNumber' | 'createdAt'> = {
      status: 'Yeni talep',
      customer: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        altPhone: altPhone.trim() || undefined,
      },
      services: [serviceNameMap[selectedService]],
      carpetDetails,
      sofaDetails,
      curtainDetails,
      vehicleDetails,
      delivery: {
        type: selectedService === 'koltuk' ? 'Yerinde temizlik istiyorum' : 'Evimden alınsın',
        address: {
          district,
          neighborhood: neighborhood.trim(),
          street: street.trim(),
          buildingNo: buildingNo.trim() || 'Belirtilmedi',
          apartmentNo: apartmentNo.trim() || '-',
          floor: floor.trim() || '-',
          directions: directions.trim() || undefined,
        },
      },
      appointment: {
        day: appointmentDay,
        timeSlot,
      },
      pricing: {
        selectedServices: [serviceNameMap[selectedService]],
        totalItemCount: carpetCount || 1,
        totalM2: carpetM2 || 0,
        unitPriceDesc: 'Standart Mahalle Esnaf Tarifesi',
        estimatedServicePrice: estimatedTotal,
        pickupFee: 0,
        estimatedTotal,
        isPriceFixed: false,
      },
      additionalNotes: generalNote.trim() || undefined,
      photos: [],
      consentReceived: true,
      history: [
        {
          timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
          status: 'Yeni talep',
          note: `Sipariş ${platform === 'whatsapp' ? 'WhatsApp' : 'Telegram'} üzerinden otomatik oluşturuldu.`,
        },
      ],
    };

    const createdOrder = addOrder(newOrderData);

    // Trigger URL
    const targetUrl = platform === 'whatsapp' ? getWhatsAppUrl(createdOrder) : getTelegramShareUrl(createdOrder);

    // Open target messaging app
    window.open(targetUrl, '_blank', 'noopener,noreferrer');

    // Notify parent to show receipt / success view
    onOrderSuccess(createdOrder, platform);
    setSubmitting(false);
  };

  return (
    <div id="siparis-ver" className="bg-white rounded-3xl shadow-xl shadow-stone-200/50 border border-stone-200/90 overflow-hidden">
      {/* Top Banner with Friendly Neighborhood Greeting */}
      <div className="bg-stone-900 text-white px-6 py-5 border-b border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BrandLogo size="md" variant="iconOnly" />
          <div>
            <h3 className="font-extrabold text-base sm:text-lg text-white tracking-tight flex items-center gap-2">
              <span>Kapıdan Alım & Yıkama Talep Formu</span>
              <span className="text-[11px] font-semibold bg-orange-600/20 text-orange-400 border border-orange-500/30 px-2 py-0.5 rounded-full">
                Doğrudan Ustaya Ulaşır
              </span>
            </h3>
            <p className="text-xs text-stone-300">
              Formu doldurun; yıkama talebiniz anında <strong>WhatsApp</strong> veya <strong>Telegram</strong> hattımıza düşsün.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-orange-400 font-semibold bg-stone-800/80 px-3 py-1.5 rounded-xl border border-stone-700">
          <Truck className="w-4 h-4 text-orange-500" />
          <span>Ücretsiz Kapıdan Alım Servisi</span>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-8" id="order-form-error-anchor">
        {/* Error message summary if any */}
        {Object.keys(errors).length > 0 && (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-xs text-rose-800 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Lütfen eksik alanları doldurunuz:</p>
              <ul className="list-disc list-inside mt-1 space-y-0.5 text-[11px]">
                {Object.values(errors).map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* STEP 1: SERVICE SELECTION */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-orange-600 text-white font-bold text-xs flex items-center justify-center">
              1
            </span>
            <h4 className="font-extrabold text-stone-900 text-sm sm:text-base">
              Hangi Eşyalarınızın Yıkanmasını İstersiniz?
            </h4>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => setSelectedService('hali')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                selectedService === 'hali'
                  ? 'border-orange-600 bg-orange-50/50 shadow-sm ring-2 ring-orange-500/20'
                  : 'border-stone-200 hover:border-stone-300 bg-stone-50/40 text-stone-700'
              }`}
            >
              <span className="text-2xl block mb-1.5">🧼</span>
              <span className="font-bold text-xs sm:text-sm text-stone-900 block">Halı Yıkama</span>
              <span className="text-[11px] text-stone-500 block mt-0.5">Makine, yün, el dokuma</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedService('koltuk')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                selectedService === 'koltuk'
                  ? 'border-orange-600 bg-orange-50/50 shadow-sm ring-2 ring-orange-500/20'
                  : 'border-stone-200 hover:border-stone-300 bg-stone-50/40 text-stone-700'
              }`}
            >
              <span className="text-2xl block mb-1.5">🛋️</span>
              <span className="font-bold text-xs sm:text-sm text-stone-900 block">Koltuk Yıkama</span>
              <span className="text-[11px] text-stone-500 block mt-0.5">Evinizde yerinde yıkama</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedService('perde')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                selectedService === 'perde'
                  ? 'border-orange-600 bg-orange-50/50 shadow-sm ring-2 ring-orange-500/20'
                  : 'border-stone-200 hover:border-stone-300 bg-stone-50/40 text-stone-700'
              }`}
            >
              <span className="text-2xl block mb-1.5">🪟</span>
              <span className="font-bold text-xs sm:text-sm text-stone-900 block">Stor & Zebra</span>
              <span className="text-[11px] text-stone-500 block mt-0.5">Sökme & takma hizmeti</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedService('arac')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                selectedService === 'arac'
                  ? 'border-orange-600 bg-orange-50/50 shadow-sm ring-2 ring-orange-500/20'
                  : 'border-stone-200 hover:border-stone-300 bg-stone-50/40 text-stone-700'
              }`}
            >
              <span className="text-2xl block mb-1.5">🚗</span>
              <span className="font-bold text-xs sm:text-sm text-stone-900 block">Araç Koltuğu</span>
              <span className="text-[11px] text-stone-500 block mt-0.5">Oto detay temizliği</span>
            </button>
          </div>

          {/* Conditional Product Questions */}
          <div className="mt-4 p-4 rounded-2xl bg-stone-50/70 border border-stone-200/80 space-y-4 text-xs">
            {selectedService === 'hali' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Halı Adedi</label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCarpetCount(Math.max(1, carpetCount - 1))}
                      className="w-9 h-9 rounded-xl bg-white border border-stone-300 font-bold text-base hover:bg-stone-100 flex items-center justify-center text-stone-800"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-bold text-stone-900 text-sm">
                      {carpetCount} Adet
                    </span>
                    <button
                      type="button"
                      onClick={() => setCarpetCount(carpetCount + 1)}
                      className="w-9 h-9 rounded-xl bg-white border border-stone-300 font-bold text-base hover:bg-stone-100 flex items-center justify-center text-stone-800"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Halı Cinsi</label>
                  <select
                    value={carpetType}
                    onChange={(e) => setCarpetType(e.target.value)}
                    className="w-full bg-white border border-stone-300 rounded-xl p-2.5 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="Standart Makine Halısı">Standart Makine Halısı (70 TL/m²)</option>
                    <option value="Yün veya Şagi Halı">Yün veya Şagi Halı (110 TL/m²)</option>
                    <option value="El Dokuma / Hint / Çin">El Dokuma / Hint / İpek (170 TL/m²)</option>
                    <option value="Karışık Türlerde">Karışık Türlerde (Ustamız baksın)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Tahmini Toplam m²</label>
                  <input
                    type="number"
                    min={2}
                    value={carpetM2}
                    onChange={(e) => setCarpetM2(Number(e.target.value))}
                    className="w-full bg-white border border-stone-300 rounded-xl p-2 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-orange-500 font-bold"
                  />
                  <span className="text-[10px] text-stone-500 mt-1 block">
                    (Örn: 6 m² salon halısı + 4 m² oda halısı = 10 m²)
                  </span>
                </div>
              </div>
            )}

            {selectedService === 'koltuk' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Koltuk Modeli</label>
                  <select
                    value={sofaType}
                    onChange={(e) => setSofaType(e.target.value)}
                    className="w-full bg-white border border-stone-300 rounded-xl p-2.5 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="Koltuk Takımı (3+2+1+1)">Koltuk Takımı (3+2+1+1) - 1.400 TL</option>
                    <option value="L Tipi Köşe Koltuk">L Tipi Köşe Koltuk - 1.200 TL</option>
                    <option value="Çekyat / Kanepe (Adet)">Çekyat / Kanepe - 600 TL</option>
                    <option value="Tekli Koltuk / Berjer">Tekli Koltuk / Berjer - 350 TL</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Kumaş Türü</label>
                  <input
                    type="text"
                    value={sofaFabric}
                    onChange={(e) => setSofaFabric(e.target.value)}
                    placeholder="Örn: Tay tüyü, kadife, nubuk"
                    className="w-full bg-white border border-stone-300 rounded-xl p-2 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Özel Leke Notu</label>
                  <input
                    type="text"
                    value={sofaStainNote}
                    onChange={(e) => setSofaStainNote(e.target.value)}
                    placeholder="Örn: Çay döküldü, mürekkep izi var"
                    className="w-full bg-white border border-stone-300 rounded-xl p-2 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
            )}

            {selectedService === 'perde' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Stor / Zebra Perde Adedi</label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCurtainCount(Math.max(1, curtainCount - 1))}
                      className="w-9 h-9 rounded-xl bg-white border border-stone-300 font-bold text-base hover:bg-stone-100 flex items-center justify-center text-stone-800"
                    >
                      -
                    </button>
                    <span className="w-16 text-center font-bold text-stone-900 text-sm">
                      {curtainCount} Adet
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurtainCount(curtainCount + 1)}
                      className="w-9 h-9 rounded-xl bg-white border border-stone-300 font-bold text-base hover:bg-stone-100 flex items-center justify-center text-stone-800"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={demountRequest}
                      onChange={(e) => setDemountRequest(e.target.checked)}
                      className="w-4 h-4 rounded text-orange-600 focus:ring-orange-500 border-stone-300"
                    />
                    <span className="font-semibold text-stone-800">
                      Evden sökme ve temizlik sonrası montaj ustamız tarafından yapılsın (+Ücretsiz)
                    </span>
                  </label>
                </div>
              </div>
            )}

            {selectedService === 'arac' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Araç Tipi</label>
                  <select
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value)}
                    className="w-full bg-white border border-stone-300 rounded-xl p-2.5 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="Binek Otomobil (5 Koltuk)">Binek Otomobil (Sedan/Hatchback) - 1.100 TL</option>
                    <option value="SUV / Crossover">SUV / Crossover (5-7 Koltuk) - 1.300 TL</option>
                    <option value="Ticari / Minibüs">Ticari / Minibüs - 1.600 TL</option>
                  </select>
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={vehicleDetailFloor}
                      onChange={(e) => setVehicleDetailFloor(e.target.checked)}
                      className="w-4 h-4 rounded text-orange-600 focus:ring-orange-500 border-stone-300"
                    />
                    <span className="font-semibold text-stone-800">
                      Taban halısı ve bagaj detaylı vakum temizliği eklensin (+500 TL)
                    </span>
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* STEP 2: CUSTOMER CONTACT & ADDRESS */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-orange-600 text-white font-bold text-xs flex items-center justify-center">
              2
            </span>
            <h4 className="font-extrabold text-stone-900 text-sm sm:text-base">
              İletişim ve Teslim Alma Adresiniz
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-stone-700 font-bold text-xs mb-1">
                Adınız ve Soyadınız <span className="text-orange-600">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                  }}
                  placeholder="Örn: Hasan Yılmaz"
                  className={`w-full bg-stone-50 border rounded-xl pl-9 pr-3 py-2.5 text-xs text-stone-800 focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.fullName ? 'border-rose-400 focus:ring-rose-400' : 'border-stone-300 focus:ring-orange-500'
                  }`}
                  id="order-fullname-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-stone-700 font-bold text-xs mb-1">
                Telefon Numaranız <span className="text-orange-600">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                  }}
                  placeholder="0535 000 00 00"
                  className={`w-full bg-stone-50 border rounded-xl pl-9 pr-3 py-2.5 text-xs text-stone-800 focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.phone ? 'border-rose-400 focus:ring-rose-400' : 'border-stone-300 focus:ring-orange-500'
                  }`}
                  id="order-phone-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-stone-700 font-bold text-xs mb-1">İlçe</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl pl-9 pr-3 py-2.5 text-xs text-stone-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
                  id="order-district-select"
                >
                  {SERVICE_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d} (Ücretsiz Servis)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-stone-700 font-bold text-xs mb-1">
                Mahalle <span className="text-orange-600">*</span>
              </label>
              <input
                type="text"
                value={neighborhood}
                onChange={(e) => {
                  setNeighborhood(e.target.value);
                  if (errors.neighborhood) setErrors((prev) => ({ ...prev, neighborhood: '' }));
                }}
                placeholder="Örn: Yıldıztabya Mah."
                className={`w-full bg-stone-50 border rounded-xl px-3 py-2.5 text-xs text-stone-800 focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.neighborhood ? 'border-rose-400 focus:ring-rose-400' : 'border-stone-300 focus:ring-orange-500'
                }`}
                id="order-neighborhood-input"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-stone-700 font-bold text-xs mb-1">
                Cadde / Sokak, Bina No, Kat ve Daire <span className="text-orange-600">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <input
                  type="text"
                  value={street}
                  onChange={(e) => {
                    setStreet(e.target.value);
                    if (errors.street) setErrors((prev) => ({ ...prev, street: '' }));
                  }}
                  placeholder="Sokak / Cadde adı"
                  className={`sm:col-span-2 bg-stone-50 border rounded-xl px-3 py-2 text-xs text-stone-800 focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.street ? 'border-rose-400 focus:ring-rose-400' : 'border-stone-300 focus:ring-orange-500'
                  }`}
                  id="order-street-input"
                />
                <input
                  type="text"
                  value={buildingNo}
                  onChange={(e) => setBuildingNo(e.target.value)}
                  placeholder="Bina No (Örn: 14/A)"
                  className="bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="text"
                  value={apartmentNo}
                  onChange={(e) => setApartmentNo(e.target.value)}
                  placeholder="Daire / Kat (Örn: D:3 K:2)"
                  className="bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-stone-700 font-bold text-xs mb-1">
                Adres Tarifi veya Özel Not (İsteğe Bağlı)
              </label>
              <input
                type="text"
                value={directions}
                onChange={(e) => setDirections(e.target.value)}
                placeholder="Örn: Eczanenin hemen yanındaki beyaz bina, zilde Yılmaz yazıyor."
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </div>

        {/* STEP 3: APPOINTMENT DATE & TIME */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-orange-600 text-white font-bold text-xs flex items-center justify-center">
              3
            </span>
            <h4 className="font-extrabold text-stone-900 text-sm sm:text-base">
              Teslim Alma Günü ve Saati
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-stone-700 font-bold text-xs mb-1">
                Tercih Ettiğiniz Tarih
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  min={today}
                  value={appointmentDay}
                  onChange={(e) => setAppointmentDay(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl pl-9 pr-3 py-2.5 text-xs text-stone-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-stone-700 font-bold text-xs mb-1">
                Uygun Olduğunuz Saat Aralığı
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['09.00–12.00', '12.00–15.00', '15.00–18.00', 'Firma beni arasın'] as const).map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all text-center ${
                      timeSlot === slot
                        ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* STEP 4: LIVE ESTIMATE & DUAL ACTION BUTTONS (WHATSAPP / TELEGRAM) */}
        <div className="pt-4 border-t border-stone-200/90">
          <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200/90 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                Şeffaf Esnaf Ön Hesabı
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black text-stone-900">
                  {estimatedTotal > 0 ? `${estimatedTotal} TL` : 'İnceleme Sonrası'}
                </span>
                <span className="text-xs text-stone-500">(Tahmini Toplam)</span>
              </div>
              <p className="text-[11px] text-stone-600 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
                <span>Adresten Alım & Teslimat Ücretsizdir. Kapıda sürpriz ücret çıkmaz.</span>
              </p>
            </div>

            <div className="text-xs text-stone-600 bg-white p-3 rounded-xl border border-stone-200/80 max-w-sm">
              <span className="font-bold text-stone-900 block mb-0.5">Esnaf Güvencesi:</span>
              “Kesin fiyat ve randevu teyidi ustalarımız tarafından ürünler incelendikten sonra verilir. Memnun kalmazsanız ücret talep etmeyiz.”
            </div>
          </div>

          {/* DUAL TRANSMISSION ACTIONS: WHATSAPP OR TELEGRAM */}
          <div className="space-y-3">
            <p className="text-xs font-bold text-stone-800 text-center sm:text-left">
              Yıkama & Alım Talebini Ustamıza İletin:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* WhatsApp Button */}
              <button
                type="button"
                onClick={() => handleSendOrder('whatsapp')}
                disabled={submitting}
                className="bg-orange-600 hover:bg-orange-700 active:scale-98 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2.5 transition-all text-sm group"
                id="submit-order-whatsapp-btn"
              >
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-4 h-4 text-white" />
                </div>
                <span>WhatsApp İle Alım Talebi Gönder</span>
                <ChevronRight className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Telegram Button */}
              <button
                type="button"
                onClick={() => handleSendOrder('telegram')}
                disabled={submitting}
                className="bg-stone-900 hover:bg-stone-800 active:scale-98 text-white font-bold py-3.5 px-6 rounded-2xl shadow-md flex items-center justify-center gap-2.5 transition-all text-sm group border border-stone-800"
                id="submit-order-telegram-btn"
              >
                <div className="w-6 h-6 rounded-full bg-orange-600/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Send className="w-3.5 h-3.5 text-orange-400" />
                </div>
                <span>Telegram İle Alım Talebi Gönder</span>
                <ChevronRight className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            <p className="text-[11px] text-center text-stone-400 pt-1">
              Butona bastığınızda kapıdan alım kaydınız açılır, takip kodunuz üretilir ve mesaj hazır şekilde otomatik açılır.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
