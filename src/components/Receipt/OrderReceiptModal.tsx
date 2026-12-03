import React from 'react';
import { Printer, X, Download, Phone, MapPin, Calendar, Clock, User, ShieldCheck, MessageSquare, Send } from 'lucide-react';
import { Order } from '../../types';
import { COMPANY_INFO } from '../../constants/initialData';
import { QRCodeSVG } from '../../utils/qrCode';
import { getWhatsAppUrl, getTelegramShareUrl } from '../../utils/messaging';
import { BrandLogo } from '../Common/BrandLogo';

interface OrderReceiptModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

export const OrderReceiptModal: React.FC<OrderReceiptModalProps> = ({ order, isOpen, onClose }) => {
  if (!isOpen || !order) return null;

  const handlePrint = () => {
    window.print();
  };

  const addr = order.delivery.address;
  const waUrl = getWhatsAppUrl(order);
  const tgUrl = getTelegramShareUrl(order);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 select-none animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border border-stone-200">
        {/* Top bar with actions (no-print) */}
        <div className="no-print bg-stone-900 text-white px-5 py-3.5 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
            <h3 className="font-bold text-sm">Kapıdan Alım & Yıkama Talep Fişi</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors shadow-sm"
              id="print-receipt-action-btn"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Yazdır / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-stone-400 hover:text-white"
              title="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messaging shortcut strip (no-print) */}
        <div className="no-print bg-stone-50 border-b border-stone-200 px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-stone-600 font-medium">
            Talep detayını mesaj olarak yeniden açın:
          </span>
          <div className="flex items-center gap-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-bold text-[11px] shadow-xs"
            >
              <MessageSquare className="w-3 h-3" />
              <span>WhatsApp</span>
            </a>
            <a
              href={tgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-800 hover:bg-stone-700 text-white rounded-lg font-bold text-[11px] shadow-xs"
            >
              <Send className="w-3 h-3 text-orange-400" />
              <span>Telegram</span>
            </a>
          </div>
        </div>

        {/* Scrollable Printable Document */}
        <div className="overflow-y-auto p-6 sm:p-8 bg-white text-stone-800" id="printable-receipt">
          {/* Company & Document Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start pb-6 border-b-2 border-stone-800 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <BrandLogo size="md" variant="iconOnly" />
                <div>
                  <h1 className="text-lg font-extrabold text-stone-900 tracking-tight leading-tight">
                    {COMPANY_INFO.name}
                  </h1>
                  <p className="text-xs font-semibold text-orange-700 tracking-wide">
                    {COMPANY_INFO.tagline}
                  </p>
                </div>
              </div>
              <div className="text-xs text-stone-600 space-y-0.5 pt-2">
                <p className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-stone-400" />
                  {COMPANY_INFO.address}
                </p>
                <p className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-stone-400" />
                  Tel: {COMPANY_INFO.phone} | Sabit: {COMPANY_INFO.landline}
                </p>
              </div>
            </div>

            {/* Tracking and QR code */}
            <div className="flex sm:flex-col items-center sm:items-end gap-3 self-stretch sm:self-auto bg-stone-50 sm:bg-transparent p-3 sm:p-0 rounded-2xl border sm:border-0 border-stone-200">
              <div className="text-left sm:text-right">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
                  Takip Kodu
                </span>
                <span className="font-mono text-base font-extrabold text-orange-700 tracking-wider">
                  {order.trackingNumber}
                </span>
                <p className="text-[11px] text-stone-500 mt-0.5">Tarih: {order.createdAt}</p>
                <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                  {order.status}
                </span>
              </div>
              <QRCodeSVG
                value={`https://comertlerhaliyikama.com/takip?no=${order.trackingNumber}`}
                size={84}
                className="border border-stone-200 rounded-lg shadow-xs"
              />
            </div>
          </div>

          {/* Customer & Delivery Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-b border-stone-200 text-xs">
            <div className="bg-stone-50 p-3.5 rounded-2xl border border-stone-200/80 space-y-1.5">
              <h4 className="font-bold text-stone-900 uppercase text-[11px] tracking-wider text-orange-800 flex items-center gap-1">
                <User className="w-3.5 h-3.5" /> Müşteri Bilgileri
              </h4>
              <p className="font-semibold text-stone-900 text-sm">{order.customer.fullName}</p>
              <p className="text-stone-600">İletişim: {order.customer.phone}</p>
              {order.customer.altPhone && (
                <p className="text-stone-500">Alternatif Tel: {order.customer.altPhone}</p>
              )}
            </div>

            <div className="bg-stone-50 p-3.5 rounded-2xl border border-stone-200/80 space-y-1.5">
              <h4 className="font-bold text-stone-900 uppercase text-[11px] tracking-wider text-orange-800 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Teslim Alma & Adres
              </h4>
              <p className="font-semibold text-stone-900">
                {addr?.district} / {addr?.neighborhood}
              </p>
              <p className="text-stone-600">
                {addr?.street} No: {addr?.buildingNo}, Daire: {addr?.apartmentNo}, Kat: {addr?.floor}
              </p>
              {addr?.directions && (
                <p className="text-stone-500 italic">Tarif: {addr.directions}</p>
              )}
            </div>
          </div>

          {/* Appointment & Services */}
          <div className="py-4 border-b border-stone-200 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 bg-orange-50/70 p-3 rounded-2xl border border-orange-100">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-orange-600" />
                <span className="font-bold text-stone-800">Randevu Tarihi:</span>
                <span className="font-medium text-stone-700">{order.appointment.day}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="font-bold text-stone-800">Saat Aralığı:</span>
                <span className="font-medium text-stone-700">{order.appointment.timeSlot}</span>
              </div>
            </div>

            {/* Products Table */}
            <div className="border border-stone-200 rounded-2xl overflow-hidden mt-3">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                  <tr>
                    <th className="p-2.5">Hizmet / Ürün</th>
                    <th className="p-2.5">Özellik / Cins</th>
                    <th className="p-2.5">Miktar</th>
                    <th className="p-2.5 text-right">Tahmini Tutar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {order.carpetDetails && (
                    <tr>
                      <td className="p-2.5 font-medium text-stone-900">Halı Yıkama</td>
                      <td className="p-2.5 text-stone-600">
                        {order.carpetDetails.type || 'Standart Makine'}
                        {order.carpetDetails.dimensions && ` (${order.carpetDetails.dimensions.join(', ')})`}
                        {order.carpetDetails.stainNote && ` - Not: ${order.carpetDetails.stainNote}`}
                      </td>
                      <td className="p-2.5 text-stone-600">{order.carpetDetails.count} adet</td>
                      <td className="p-2.5 text-right font-medium text-stone-800">
                        {order.pricing.estimatedServicePrice ? `${order.pricing.estimatedServicePrice} TL` : 'İnceleme Sonrası'}
                      </td>
                    </tr>
                  )}

                  {order.sofaDetails && order.sofaDetails.length > 0 && (
                    <tr>
                      <td className="p-2.5 font-medium text-stone-900">Yerinde Koltuk Yıkama</td>
                      <td className="p-2.5 text-stone-600">
                        {order.sofaDetails[0].type} ({order.sofaDetails[0].fabricType || 'Kumaş'})
                        {order.sofaDetails[0].stainNote && ` - Not: ${order.sofaDetails[0].stainNote}`}
                      </td>
                      <td className="p-2.5 text-stone-600">{order.sofaDetails[0].seatingCount} kişilik</td>
                      <td className="p-2.5 text-right font-medium text-stone-800">
                        {order.pricing.estimatedServicePrice ? `${order.pricing.estimatedServicePrice} TL` : 'İnceleme Sonrası'}
                      </td>
                    </tr>
                  )}

                  {order.curtainDetails && (
                    <tr>
                      <td className="p-2.5 font-medium text-stone-900">Stor / Zebra Perde</td>
                      <td className="p-2.5 text-stone-600">
                        {order.curtainDetails.demountInstallRequest ? 'Sökme & Takma Dahil' : 'Yalnızca Yıkama'}
                      </td>
                      <td className="p-2.5 text-stone-600">{order.curtainDetails.count} adet</td>
                      <td className="p-2.5 text-right font-medium text-stone-800">
                        {order.pricing.estimatedServicePrice ? `${order.pricing.estimatedServicePrice} TL` : 'İnceleme Sonrası'}
                      </td>
                    </tr>
                  )}

                  {order.vehicleDetails && (
                    <tr>
                      <td className="p-2.5 font-medium text-stone-900">Araç Koltuğu</td>
                      <td className="p-2.5 text-stone-600">
                        {order.vehicleDetails.vehicleType} ({order.vehicleDetails.brandModel})
                        {order.vehicleDetails.floorTrunkCleanRequest && ' + Taban/Bagaj'}
                      </td>
                      <td className="p-2.5 text-stone-600">{order.vehicleDetails.seatCount} koltuk</td>
                      <td className="p-2.5 text-right font-medium text-stone-800">
                        {order.pricing.estimatedServicePrice ? `${order.pricing.estimatedServicePrice} TL` : 'İnceleme Sonrası'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Total Block */}
            <div className="mt-4 flex flex-col items-end text-xs space-y-1 bg-stone-50 p-3.5 rounded-2xl border border-stone-200">
              <div className="w-48 flex justify-between text-stone-600">
                <span>Ara Toplam:</span>
                <span>{order.pricing.estimatedServicePrice || 0} TL</span>
              </div>
              <div className="w-48 flex justify-between text-stone-600">
                <span>Servis / Alım Ücreti:</span>
                <span className="text-orange-700 font-bold">
                  {order.pricing.pickupFee === 0 ? 'Ücretsiz' : `${order.pricing.pickupFee} TL`}
                </span>
              </div>
              <div className="w-48 flex justify-between font-bold text-sm text-stone-900 pt-1 border-t border-stone-200">
                <span>Tahmini Esnaf Tutarı:</span>
                <span className="text-orange-700 text-base">
                  {order.finalPrice ? `${order.finalPrice} TL` : order.pricing.estimatedTotal ? `${order.pricing.estimatedTotal} TL` : 'Onay Bekliyor'}
                </span>
              </div>
            </div>
          </div>

          {/* Esnaf Sincerity & Legal Notice */}
          <div className="my-5 p-3.5 rounded-2xl bg-orange-50/60 border border-orange-200/80 text-[11px] text-stone-800 leading-relaxed space-y-1">
            <p className="font-bold text-orange-950 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-orange-600 shrink-0" />
              <span>Cömertler Esnaf Teminatı & Bilgilendirme:</span>
            </p>
            <p className="text-stone-700">
              “Bu belge adresten teslim alma ve ön talep kaydıdır. Halılarınız kendi evimizin emaneti gibi özenle, bitkisel şampuanlarla yıkanır ve kapalı kurutma fırınlarımızda tozdan arındırılır. Memnun kalmazsanız ücret talep etmeyiz.”
            </p>
          </div>

          {/* Signatures Section */}
          <div className="pt-6 grid grid-cols-2 gap-8 text-xs border-t border-stone-200">
            <div className="text-center">
              <p className="font-bold text-stone-800">Cömertler Halı Yıkama Yetkilisi</p>
              <p className="text-[10px] text-stone-500 mt-0.5">İmza / Kaşe</p>
              <div className="h-16 border-b border-dashed border-stone-300 mt-2"></div>
            </div>

            <div className="text-center">
              <p className="font-bold text-stone-800">Müşteri Onayı</p>
              <p className="text-[10px] text-stone-500 mt-0.5">Ad Soyad / İmza</p>
              <div className="h-16 border-b border-dashed border-stone-300 mt-2"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
