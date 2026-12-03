import React, { useState } from 'react';
import {
  Check,
  Edit2,
  PlusCircle,
  XCircle,
  MapPin,
  Calendar,
  Clock,
  User,
  Phone,
  Tag,
  AlertCircle,
  FileText,
  Image as ImageIcon,
} from 'lucide-react';
import { Order } from '../../types';

interface OrderSummaryCardProps {
  orderDraft: Partial<Order>;
  onConfirm: () => void;
  onEdit: () => void;
  onAddMoreProduct: () => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export const OrderSummaryCard: React.FC<OrderSummaryCardProps> = ({
  orderDraft,
  onConfirm,
  onEdit,
  onAddMoreProduct,
  onCancel,
  isSubmitting = false,
}) => {
  const [consent1, setConsent1] = useState(true);
  const [consent2, setConsent2] = useState(true);

  const canConfirm = consent1 && consent2 && !isSubmitting;

  const addr = orderDraft.delivery?.address;
  const pricing = orderDraft.pricing;

  return (
    <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-md text-slate-800 my-2 mx-2">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-900">Sipariş Talebi Özeti</h4>
            <p className="text-[11px] text-slate-500">Lütfen bilgilerinizi kontrol edip onaylayınız</p>
          </div>
        </div>
        <span className="text-[10px] font-semibold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
          Ön Onay Bekliyor
        </span>
      </div>

      {/* Customer Info */}
      <div className="py-3 border-b border-slate-100 text-xs space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-slate-500 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-slate-400" /> Müşteri:
          </span>
          <span className="font-semibold text-slate-800">{orderDraft.customer?.fullName || 'Belirtilmedi'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-slate-400" /> Telefon:
          </span>
          <span className="font-semibold text-slate-800">{orderDraft.customer?.phone || 'Belirtilmedi'}</span>
        </div>
        {orderDraft.customer?.altPhone && (
          <div className="flex items-center justify-between">
            <span className="text-slate-500 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-slate-400" /> Alternatif Tel:
            </span>
            <span className="text-slate-700">{orderDraft.customer.altPhone}</span>
          </div>
        )}
      </div>

      {/* Service & Product Details */}
      <div className="py-3 border-b border-slate-100 text-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-slate-500 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-slate-400" /> Seçilen Hizmet:
          </span>
          <span className="font-semibold text-emerald-700">{orderDraft.services?.join(', ') || 'Belirtilmedi'}</span>
        </div>

        {/* Carpet details */}
        {orderDraft.carpetDetails && (
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1">
            <div className="flex justify-between font-medium text-slate-700">
              <span>Halı Adedi:</span>
              <span>{orderDraft.carpetDetails.count} adet</span>
            </div>
            {orderDraft.carpetDetails.dimensions && orderDraft.carpetDetails.dimensions.length > 0 && (
              <div className="flex justify-between text-slate-600 text-[11px]">
                <span>Ölçüler:</span>
                <span>{orderDraft.carpetDetails.dimensions.join(', ')}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600 text-[11px]">
              <span>Halı Türü:</span>
              <span>{orderDraft.carpetDetails.type}</span>
            </div>
            {orderDraft.carpetDetails.stainNote && (
              <div className="text-[11px] text-amber-700 bg-amber-50 p-1 rounded">
                Leke/Talep: {orderDraft.carpetDetails.stainNote}
              </div>
            )}
          </div>
        )}

        {/* Sofa details */}
        {orderDraft.sofaDetails && orderDraft.sofaDetails.length > 0 && (
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1">
            {orderDraft.sofaDetails.map((sofa, idx) => (
              <div key={idx} className="space-y-0.5">
                <div className="flex justify-between font-medium text-slate-700">
                  <span>Koltuk Türü:</span>
                  <span>{sofa.type} ({sofa.seatingCount} kişilik)</span>
                </div>
                {sofa.fabricType && (
                  <div className="flex justify-between text-slate-600 text-[11px]">
                    <span>Kumaş Türü:</span>
                    <span>{sofa.fabricType}</span>
                  </div>
                )}
                {sofa.stainNote && (
                  <div className="text-[11px] text-amber-700 bg-amber-50 p-1 rounded">
                    Leke/Talep: {sofa.stainNote}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Curtain details */}
        {orderDraft.curtainDetails && (
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1 text-[11px]">
            <div className="flex justify-between font-medium text-slate-700 text-xs">
              <span>Stor Perde:</span>
              <span>{orderDraft.curtainDetails.count} adet</span>
            </div>
            {orderDraft.curtainDetails.dimensions && (
              <div className="flex justify-between text-slate-600">
                <span>Ölçüler:</span>
                <span>{orderDraft.curtainDetails.dimensions}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>Sökme / Takma:</span>
              <span>{orderDraft.curtainDetails.demountInstallRequest ? 'Talep edildi' : 'Talep edilmedi'}</span>
            </div>
          </div>
        )}

        {/* Vehicle seat details */}
        {orderDraft.vehicleDetails && (
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1 text-[11px]">
            <div className="flex justify-between font-medium text-slate-700 text-xs">
              <span>Araç Koltuğu:</span>
              <span>{orderDraft.vehicleDetails.vehicleType} ({orderDraft.vehicleDetails.brandModel})</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Koltuk Sayısı:</span>
              <span>{orderDraft.vehicleDetails.seatCount} adet</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Taban & Bagaj:</span>
              <span>{orderDraft.vehicleDetails.floorTrunkCleanRequest ? 'İsteniyor' : 'İstenmiyor'}</span>
            </div>
          </div>
        )}

        {/* Uploaded photos preview */}
        {orderDraft.photos && orderDraft.photos.length > 0 && (
          <div className="pt-1">
            <div className="text-[11px] font-medium text-slate-600 mb-1 flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-slate-400" />
              Yüklenen Fotoğraflar ({orderDraft.photos.length}):
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {orderDraft.photos.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Ürün ${i + 1}`}
                  className="w-12 h-12 object-cover rounded-lg border border-slate-200"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Delivery & Appointment Info */}
      <div className="py-3 border-b border-slate-100 text-xs space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-slate-500 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" /> Teslim Alma Biçimi:
          </span>
          <span className="font-semibold text-slate-800">{orderDraft.delivery?.type || 'Evimden alınsın'}</span>
        </div>

        {addr && (
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px] space-y-1 text-slate-600">
            <div className="font-medium text-slate-700">
              {addr.district} / {addr.neighborhood}
            </div>
            <div>
              {addr.street}, No: {addr.buildingNo}, Kat: {addr.floor}, Daire: {addr.apartmentNo}
            </div>
            {addr.directions && (
              <div className="text-slate-500 italic">Tarif: {addr.directions}</div>
            )}
            {addr.locationUrl && (
              <a
                href={addr.locationUrl}
                target="_blank"
                rel="noreferrer"
                className="text-emerald-700 underline flex items-center gap-1 pt-0.5"
              >
                <span>Konum Bağlantısı</span>
              </a>
            )}
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <span className="text-slate-500 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" /> Talep Edilen Tarih:
          </span>
          <span className="font-semibold text-slate-800">{orderDraft.appointment?.day || 'Bugün'}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-slate-500 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" /> Saat Aralığı:
          </span>
          <span className="font-semibold text-slate-800">{orderDraft.appointment?.timeSlot || '12.00–15.00'}</span>
        </div>
      </div>

      {/* Pricing Breakdown */}
      <div className="py-3 border-b border-slate-100 text-xs space-y-1.5">
        <div className="flex justify-between text-slate-600">
          <span>Hizmet Bedeli:</span>
          <span>{pricing?.estimatedServicePrice ? `${pricing.estimatedServicePrice} TL` : 'İnceleme sonrası'}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Servis / Teslim Alma:</span>
          <span className="text-emerald-700 font-medium">
            {pricing?.pickupFee === 0 ? 'Ücretsiz Servis' : `${pricing?.pickupFee} TL`}
          </span>
        </div>
        <div className="flex justify-between items-center pt-1 border-t border-slate-100 font-bold text-sm text-slate-900">
          <span>Tahmini Toplam:</span>
          <span className="text-emerald-700 text-base">
            {pricing?.estimatedTotal ? `${pricing.estimatedTotal} TL` : 'Firma Tarafından Belirlenecek'}
          </span>
        </div>
        <p className="text-[10px] text-slate-500 italic pt-1 leading-tight">
          * Bu tutar ön fiyatlandırmadır. Kesin fiyat, ürünler kontrol edildikten sonra firma tarafından onaylanacaktır.
        </p>
      </div>

      {/* Required Legal Consent Checkboxes */}
      <div className="py-3 space-y-2 border-b border-slate-100 text-[11px] text-slate-700 select-none">
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={consent1}
            onChange={(e) => setConsent1(e.target.checked)}
            className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300 w-3.5 h-3.5"
          />
          <span className="leading-tight">
            Bilgilerimin sipariş talebinin oluşturulması için kullanılmasını kabul ediyorum.
          </span>
        </label>

        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={consent2}
            onChange={(e) => setConsent2(e.target.checked)}
            className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300 w-3.5 h-3.5"
          />
          <span className="leading-tight">
            Cömertler Halı ve Koltuk Yıkama’nın sipariş hakkında benimle telefon veya WhatsApp üzerinden iletişim kurmasını kabul ediyorum.
          </span>
        </label>
      </div>

      {/* Action Buttons */}
      <div className="pt-3 space-y-2 select-none">
        <button
          type="button"
          onClick={onConfirm}
          disabled={!canConfirm}
          className="w-full bg-[#128C7E] hover:bg-[#075E54] disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-sm py-2.5 px-4 rounded-xl shadow transition-all flex items-center justify-center gap-2 active:scale-98"
          id="confirm-order-btn"
        >
          <Check className="w-4 h-4 stroke-[3]" />
          <span>{isSubmitting ? 'Kaydediliyor...' : 'Siparişi Onayla'}</span>
        </button>

        <div className="grid grid-cols-3 gap-1.5 text-[11px]">
          <button
            type="button"
            onClick={onEdit}
            className="flex items-center justify-center gap-1 py-2 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
          >
            <Edit2 className="w-3 h-3 text-slate-500" />
            <span>Bilgileri Düzenle</span>
          </button>

          <button
            type="button"
            onClick={onAddMoreProduct}
            className="flex items-center justify-center gap-1 py-2 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
          >
            <PlusCircle className="w-3 h-3 text-slate-500" />
            <span>Ürün Ekle</span>
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="flex items-center justify-center gap-1 py-2 px-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium rounded-xl transition-colors"
          >
            <XCircle className="w-3 h-3 text-rose-500" />
            <span>İptal Et</span>
          </button>
        </div>
      </div>
    </div>
  );
};
