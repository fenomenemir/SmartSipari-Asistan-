import { Order } from '../types';
import { COMPANY_INFO } from '../constants/initialData';

export function buildFormattedOrderText(order: Order, platform: 'whatsapp' | 'telegram'): string {
  const parts: string[] = [];

  const isTg = platform === 'telegram';
  const bold = (txt: string) => (isTg ? `*${txt}*` : `*${txt}*`);

  parts.push(`🟠 CÖMERTLER HALI & KOLTUK YIKAMA`);
  parts.push(`🏠 Mahallenizin Temizlik Ustası - Yeni Yıkama & Alım Talebi`);
  parts.push('');
  parts.push(`🔖 Talep Kodu: ${order.trackingNumber}`);
  parts.push(`📅 Kayıt Tarihi: ${order.createdAt}`);
  parts.push('');
  parts.push(`👤 Müşteri: ${order.customer.fullName}`);
  parts.push(`📞 Telefon: ${order.customer.phone}`);
  if (order.customer.altPhone && order.customer.altPhone.trim().length > 0) {
    parts.push(`☎️ İkinci Tel: ${order.customer.altPhone}`);
  }
  parts.push('');
  parts.push(`🧼 İstenen Hizmet: ${order.services.join(', ')}`);

  // Products and specs
  if (order.carpetDetails) {
    parts.push(`📦 Ürün: ${order.carpetDetails.count} adet halı`);
    if (order.carpetDetails.type) {
      parts.push(`🧵 Halı Türü: ${order.carpetDetails.type}`);
    }
    if (order.carpetDetails.dimensions && order.carpetDetails.dimensions.length > 0) {
      parts.push(`📐 Ölçü/m²: ${order.carpetDetails.dimensions.join(', ')}`);
    }
    if (order.carpetDetails.stainNote) {
      parts.push(`🔍 Leke / Usta Notu: ${order.carpetDetails.stainNote}`);
    }
  } else if (order.sofaDetails && order.sofaDetails.length > 0) {
    const sofa = order.sofaDetails[0];
    parts.push(`📦 Ürün: ${sofa.type} (${sofa.seatingCount} kişilik)`);
    if (sofa.fabricType) {
      parts.push(`🧵 Kumaş: ${sofa.fabricType}`);
    }
    if (sofa.stainNote) {
      parts.push(`🔍 Leke Notu: ${sofa.stainNote}`);
    }
  } else if (order.curtainDetails) {
    parts.push(`📦 Ürün: ${order.curtainDetails.count} adet Stor / Zebra`);
    if (order.curtainDetails.dimensions) {
      parts.push(`📐 Boyut: ${order.curtainDetails.dimensions}`);
    }
    parts.push(`🔧 Montaj/Sökme: ${order.curtainDetails.demountInstallRequest ? 'Talep Edildi' : 'Kendim Sökeceğim'}`);
  } else if (order.vehicleDetails) {
    parts.push(`🚗 Araç: ${order.vehicleDetails.vehicleType} (${order.vehicleDetails.brandModel})`);
    parts.push(`🪑 Koltuk: ${order.vehicleDetails.seatCount} kişilik`);
    parts.push(`🧽 Taban/Bagaj: ${order.vehicleDetails.floorTrunkCleanRequest ? 'İsteniyor' : 'Yalnız Koltuklar'}`);
  }

  if (order.additionalNotes && !order.carpetDetails?.stainNote && !order.sofaDetails?.[0]?.stainNote) {
    parts.push(`📝 Özel Not: ${order.additionalNotes}`);
  }

  parts.push('');
  parts.push(`🚚 Teslim Şekli: ${order.delivery.type}`);
  if (order.delivery.address) {
    const addr = order.delivery.address;
    parts.push(`📍 Bölge: ${addr.district} / ${addr.neighborhood}`);
    parts.push(`🛣️ Adres: ${addr.street} No: ${addr.buildingNo}, Kat: ${addr.floor}, Daire: ${addr.apartmentNo}`);
    if (addr.directions) {
      parts.push(`🧭 Tarif: ${addr.directions}`);
    }
    if (addr.locationUrl) {
      parts.push(`📌 Canlı Konum: ${addr.locationUrl}`);
    }
  }

  parts.push('');
  parts.push(`🗓️ Randevu Günü: ${order.appointment.day}`);
  parts.push(`🕒 Saat Aralığı: ${order.appointment.timeSlot}`);

  const est = order.pricing.estimatedTotal;
  parts.push(`💰 Tahmini Esnaf Tutarı: ${est > 0 ? `${est} TL` : 'Ürünler kontrol edilince bildirilecek'}`);
  parts.push(`🚛 Servis: Ücretsiz Kapıdan Alım`);
  parts.push('');
  parts.push(`🤝 "Cömertler Esnaf Güvencesi: Tertemiz yıkanır, mis gibi poşetlenip kapınıza teslim edilir."`);

  return parts.join('\n');
}

export function getWhatsAppUrl(order: Order): string {
  const message = buildFormattedOrderText(order, 'whatsapp');
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getTelegramShareUrl(order: Order): string {
  const message = buildFormattedOrderText(order, 'telegram');
  // If company has a telegram username, direct to telegram chat, or share url
  if (COMPANY_INFO.telegramUsername) {
    return `https://t.me/${COMPANY_INFO.telegramUsername}?text=${encodeURIComponent(message)}`;
  }
  return `https://t.me/share/url?url=${encodeURIComponent(COMPANY_INFO.website)}&text=${encodeURIComponent(message)}`;
}
