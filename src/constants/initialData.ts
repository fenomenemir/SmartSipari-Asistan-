import { Order, OrderStatus } from '../types';

export const COMPANY_INFO = {
  name: 'Cömertler Halı ve Koltuk Yıkama',
  tagline: '1998’den Beri Mahallenizin Güvenilir Temizlik Ustası',
  phone: '0535 392 48 10',
  phoneRaw: '05353924810',
  landline: '0212 555 24 81',
  whatsappNumber: '905353924810',
  telegramUsername: 'comertlerhaliyikama',
  address: 'Yıldıztabya Mah. Beyza Sok. No: 14/A Gaziosmanpaşa / İstanbul',
  email: 'iletisim@comertlertemizlik.com',
  workingHours: 'Pazartesi - Cumartesi: 08:30 - 19:30 | Pazar: 10:00 - 17:00',
  website: 'https://comertlerhaliyikama.com',
  esnafPromise: 'Güler yüz, helal kazanç, tertemiz teslimat. Memnun kalmazsanız ücret almayız.',
};

export const SERVICE_DISTRICTS = [
  'Gaziosmanpaşa',
  'Eyüpsultan',
  'Bayrampaşa',
  'Sultangazi',
  'Fatih',
  'Kağıthane',
  'Esenler',
  'Şişli',
  'Zeytinburnu',
  'Beyoğlu',
  'Küçükçekmece',
  'Bahçelievler',
];

export const DEFAULT_PRICING = {
  haliM2: 70, // TL/m2 standart makine
  yunShagiM2: 110, // TL/m2
  cinHintM2: 170, // TL/m2
  koltukTakimi: 1400, // 3+2+1+1
  koseKoltuk: 1200,
  cekyat: 600,
  tekliKoltuk: 350,
  sandalye: 110,
  yatakTek: 450,
  yatakCift: 700,
  storPerdeM2: 65,
  aracKoltuk: 1100,
  aracTabanBagaj: 500,
  pickupFee: 0, // Ücretsiz servis
};

export const ORDER_STATUSES: OrderStatus[] = [
  'Yeni talep',
  'Müşteri aranacak',
  'Fiyat bekliyor',
  'Sipariş onaylandı',
  'Teslim alma planlandı',
  'Ürün teslim alındı',
  'Yıkama işleminde',
  'Kurutma aşamasında',
  'Kalite kontrol',
  'Teslimata hazır',
  'Dağıtıma çıktı',
  'Teslim edildi',
  'İptal edildi',
];

export const STATUS_COLORS: Record<OrderStatus, { bg: string; text: string; border: string }> = {
  'Yeni talep': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  'Müşteri aranacak': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  'Fiyat bekliyor': { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' },
  'Sipariş onaylandı': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  'Teslim alma planlandı': { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
  'Ürün teslim alındı': { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  'Yıkama işleminde': { bg: 'bg-cyan-50', text: 'text-cyan-700', border: 'border-cyan-200' },
  'Kurutma aşamasında': { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' },
  'Kalite kontrol': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  'Teslimata hazır': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  'Dağıtıma çıktı': { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
  'Teslim edildi': { bg: 'bg-lime-50', text: 'text-lime-800', border: 'border-lime-300' },
  'İptal edildi': { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    trackingNumber: 'COM-20260910-0042',
    createdAt: '10.09.2026 15:42',
    status: 'Yeni talep',
    customer: {
      fullName: 'Ahmet Yılmaz',
      phone: '0532 456 78 90',
      altPhone: '0505 111 22 33',
    },
    services: ['Halı yıkama'],
    carpetDetails: {
      count: 3,
      dimensions: ['2x3 m', '1.5x2 m', '1x3 m'],
      type: 'Makine halısı',
      stainNote: 'Bir halıda çay lekesi bulunuyor.',
      calculatedM2: 12,
    },
    delivery: {
      type: 'Evimden alınsın',
      address: {
        district: 'Gaziosmanpaşa',
        neighborhood: 'Yıldıztabya Mahallesi',
        street: 'Beyza Sokak',
        buildingNo: '18',
        apartmentNo: '4',
        floor: '2',
        directions: 'Yeşil caminin 50m yukarısı',
        locationUrl: 'https://maps.google.com/?q=41.066,28.915',
      },
    },
    appointment: {
      day: '12.09.2026',
      timeSlot: '12.00–15.00',
    },
    pricing: {
      selectedServices: ['Halı yıkama'],
      totalItemCount: 3,
      totalM2: 12,
      unitPriceDesc: '70 TL / m²',
      estimatedServicePrice: 840,
      pickupFee: 0,
      estimatedTotal: 840,
      isPriceFixed: true,
      notes: 'Tahmini tutar ön fiyatlandırmadır.',
    },
    photos: [],
    assignedStaff: 'Mehmet Usta',
    assignedVehicle: '34 COM 1907 - Servis Aracı 1',
    consentReceived: true,
  },
  {
    id: 'ord-102',
    trackingNumber: 'COM-20260910-0038',
    createdAt: '10.09.2026 13:15',
    status: 'Yıkama işleminde',
    customer: {
      fullName: 'Fatma Demir',
      phone: '0544 987 65 43',
    },
    services: ['Koltuk yıkama'],
    sofaDetails: [
      {
        type: 'Koltuk takımı',
        seatingCount: 7,
        fabricType: 'Tay tüyü kumaş',
        stainNote: 'Kahve lekesi var.',
      },
    ],
    delivery: {
      type: 'Yerinde temizlik istiyorum',
      address: {
        district: 'Eyüpsultan',
        neighborhood: 'Alibeyköy Mah.',
        street: 'Vardar Cad.',
        buildingNo: '42',
        apartmentNo: '7',
        floor: '3',
        directions: 'Metro çıkışı arkası',
      },
    },
    appointment: {
      day: '11.09.2026',
      timeSlot: '09.00–12.00',
    },
    pricing: {
      selectedServices: ['Koltuk yıkama'],
      totalItemCount: 1,
      totalM2: 0,
      unitPriceDesc: 'Takım fiyatı',
      estimatedServicePrice: 1400,
      pickupFee: 0,
      estimatedTotal: 1400,
      isPriceFixed: true,
    },
    finalPrice: 1400,
    photos: [],
    assignedStaff: 'Ali Usta & Caner',
    assignedVehicle: '34 COM 2024 - Mobil Yıkama 2',
    consentReceived: true,
  },
];
