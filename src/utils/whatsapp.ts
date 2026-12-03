import { Order } from '../types';
import { COMPANY_INFO } from '../constants/initialData';

export function buildWhatsAppOrderMessage(order: Order): string {
  const parts: string[] = [];

  parts.push('🟠 CÖMERTLER YENİ SİPARİŞ TALEBİ');
  parts.push('');
  parts.push(`🔖 Takip No: ${order.trackingNumber}`);
  parts.push(`📅 Talep Tarihi: ${order.createdAt}`);
  parts.push('');
  parts.push(`👤 Müşteri: ${order.customer.fullName}`);
  parts.push(`📞 Telefon: ${order.customer.phone}`);
  if (order.customer.altPhone && order.customer.altPhone.trim().length > 0) {
    parts.push(`☎️ Alternatif Telefon: ${order.customer.altPhone}`);
  }
  parts.push('');
  parts.push(`🧼 Hizmet: ${order.services.join(', ')}`);

  // Products and specs
  if (order.carpetDetails) {
    parts.push(`📦 Ürünler: ${order.carpetDetails.count} adet halı`);
    if (order.carpetDetails.dimensions && order.carpetDetails.dimensions.length > 0) {
      parts.push(`📐 Ölçüler: ${order.carpetDetails.dimensions.join(', ')}`);
    }
    if (order.carpetDetails.type) {
      parts.push(`🧵 Ürün Türü: ${order.carpetDetails.type}`);
    }
    if (order.carpetDetails.stainNote) {
      parts.push(`📝 Not: ${order.carpetDetails.stainNote}`);
    }
  } else if (order.sofaDetails && order.sofaDetails.length > 0) {
    const sofa = order.sofaDetails[0];
    parts.push(`📦 Ürünler: ${sofa.type}`);
    parts.push(`🪑 Oturma Yeri: ${sofa.seatingCount} kişilik`);
    if (sofa.fabricType) {
      parts.push(`🧵 Kumaş Türü: ${sofa.fabricType}`);
    }
    if (sofa.stainNote) {
      parts.push(`📝 Not: ${sofa.stainNote}`);
    }
  } else if (order.curtainDetails) {
    parts.push(`📦 Ürünler: ${order.curtainDetails.count} adet stor perde`);
    if (order.curtainDetails.dimensions) {
      parts.push(`📐 Ölçüler: ${order.curtainDetails.dimensions}`);
    }
    parts.push(`🔧 Sökme/Takma: ${order.curtainDetails.demountInstallRequest ? 'İsteniyor' : 'İstenmiyor'}`);
  } else if (order.vehicleDetails) {
    parts.push(`🚗 Araç Türü: ${order.vehicleDetails.vehicleType} (${order.vehicleDetails.brandModel})`);
    parts.push(`🪑 Koltuk Sayısı: ${order.vehicleDetails.seatCount}`);
    parts.push(`🧽 Taban ve Bagaj: ${order.vehicleDetails.floorTrunkCleanRequest ? 'İsteniyor' : 'İstenmiyor'}`);
  }

  if (order.additionalNotes && !order.carpetDetails?.stainNote && !order.sofaDetails?.[0]?.stainNote) {
    parts.push(`📝 Not: ${order.additionalNotes}`);
  }

  parts.push('');
  parts.push(`🚚 Teslim Alma: ${order.delivery.type}`);
  if (order.delivery.address) {
    const addr = order.delivery.address;
    parts.push(`📍 İlçe: ${addr.district}`);
    parts.push(`🏘️ Mahalle: ${addr.neighborhood}`);
    parts.push(`🛣️ Açık Adres: ${addr.street} No: ${addr.buildingNo}, Daire: ${addr.apartmentNo}, Kat: ${addr.floor}`);
    if (addr.directions) {
      parts.push(`🧭 Tarif: ${addr.directions}`);
    }
    if (addr.locationUrl) {
      parts.push(`📌 Konum: ${addr.locationUrl}`);
    }
  }

  parts.push('');
  parts.push(`🗓️ İstenen Tarih: ${order.appointment.day}`);
  parts.push(`🕒 Saat Aralığı: ${order.appointment.timeSlot}`);
  parts.push(`💰 Tahmini Tutar: ${order.pricing.estimatedTotal > 0 ? `${order.pricing.estimatedTotal} TL` : 'Firma tarafından belirlenecek'}`);

  parts.push('');
  parts.push('Müşteri sipariş talebini web sitesi üzerinden oluşturdu. Kesin fiyat ve randevu firma onayından sonra bildirilecektir.');

  return parts.join('\n');
}

export function getWhatsAppUrl(order: Order): string {
  const message = buildWhatsAppOrderMessage(order);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCustomerStatusUpdateWhatsAppUrl(order: Order, customNote?: string): string {
  const cleanPhone = order.customer.phone.replace(/[^0-9]/g, '');
  const targetPhone = cleanPhone.startsWith('0') ? `90${cleanPhone.slice(1)}` : cleanPhone.startsWith('90') ? cleanPhone : `90${cleanPhone}`;

  let msg = `Merhaba Sn. *${order.customer.fullName}*,\n\n*${COMPANY_INFO.name}* üzerinden ilettiğiniz *${order.trackingNumber}* numaralı siparişinizin güncel durumu:\n\n📌 *${order.status}*`;

  if (order.finalPrice) {
    msg += `\n💰 Onaylanan Tutar: *${order.finalPrice} TL*`;
  } else if (order.pricing.estimatedTotal > 0) {
    msg += `\n💰 Tahmini Tutar: *${order.pricing.estimatedTotal} TL*`;
  }

  if (order.assignedStaff) {
    msg += `\n👷 Görevli Ekip: *${order.assignedStaff}*`;
  }

  if (customNote) {
    msg += `\n\n💬 Not: ${customNote}`;
  }

  msg += `\n\nSiparişinizi takip etmek veya bilgi almak için bu mesaja yanıt verebilirsiniz.\nTeşekkür eder, iyi günler dileriz.`;

  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(msg)}`;
}
