export type OrderStatus =
  | 'Yeni talep'
  | 'Müşteri aranacak'
  | 'Fiyat bekliyor'
  | 'Sipariş onaylandı'
  | 'Teslim alma planlandı'
  | 'Ürün teslim alındı'
  | 'Yıkama işleminde'
  | 'Kurutma aşamasında'
  | 'Kalite kontrol'
  | 'Teslimata hazır'
  | 'Dağıtıma çıktı'
  | 'Teslim edildi'
  | 'İptal edildi';

export interface ServiceItem {
  id: string;
  name: string;
  description?: string;
  unit: string;
  basePrice: number;
  iconName: string;
}

export interface CarpetDetail {
  count: number;
  dimensions: string[]; // e.g., ["2x3 m", "1.5x2 m"]
  type: string; // Makine halısı, Yün halı, Şagi, El dokuma, Çin/Hint
  stainNote?: string;
  calculatedM2: number;
}

export interface SofaDetail {
  type: string; // Koltuk takımı, Köşe koltuk, Çekyat, Tekli koltuk, Sandalye, Yatak
  seatingCount: number;
  fabricType?: string;
  stainNote?: string;
}

export interface CurtainDetail {
  count: number;
  dimensions?: string;
  demountInstallRequest: boolean;
  calculatedM2: number;
}

export interface VehicleSeatDetail {
  vehicleType: string; // Sedan, SUV, Hatchback, Minibüs
  brandModel: string;
  seatCount: number;
  floorTrunkCleanRequest: boolean;
}

export interface DeliveryMethod {
  type: 'Evimden alınsın' | 'Kendim getireceğim' | 'Yerinde temizlik istiyorum';
  address?: {
    district: string;
    neighborhood: string;
    street: string;
    buildingNo: string;
    apartmentNo: string;
    floor: string;
    directions?: string;
    locationUrl?: string;
  };
}

export interface CustomerInfo {
  fullName: string;
  phone: string;
  altPhone?: string;
}

export interface AppointmentSlot {
  day: 'Bugün' | 'Yarın' | string;
  timeSlot: '09.00–12.00' | '12.00–15.00' | '15.00–18.00' | 'Firma beni arasın';
}

export interface PriceCalculation {
  selectedServices: string[];
  totalItemCount: number;
  totalM2: number;
  unitPriceDesc: string;
  estimatedServicePrice: number;
  pickupFee: number;
  estimatedTotal: number;
  isPriceFixed: boolean;
  notes?: string;
}

export interface Order {
  id: string;
  trackingNumber: string;
  createdAt: string; // ISO string or formatted
  status: OrderStatus;
  customer: CustomerInfo;
  services: string[];
  carpetDetails?: CarpetDetail;
  sofaDetails?: SofaDetail[];
  curtainDetails?: CurtainDetail;
  vehicleDetails?: VehicleSeatDetail;
  additionalNotes?: string;
  delivery: DeliveryMethod;
  appointment: AppointmentSlot;
  pricing: PriceCalculation;
  finalPrice?: number;
  photos: string[]; // Base64 or object URLs
  assignedStaff?: string;
  assignedVehicle?: string;
  cancellationReason?: string;
  internalNotes?: string;
  consentReceived: boolean;
  history?: {
    timestamp: string;
    status: OrderStatus;
    note?: string;
  }[];
}

export type ChatStep =
  | 'INITIAL'
  | 'SERVICE_SELECT'
  | 'CARPET_COUNT'
  | 'CARPET_DIMS'
  | 'CARPET_TYPE'
  | 'CARPET_STAINS'
  | 'SOFA_TYPE'
  | 'SOFA_SEATS'
  | 'SOFA_FABRIC'
  | 'SOFA_STAINS'
  | 'CURTAIN_COUNT'
  | 'CURTAIN_DIMS'
  | 'CURTAIN_DISMOUNT'
  | 'VEHICLE_TYPE'
  | 'VEHICLE_BRAND'
  | 'VEHICLE_SEATS'
  | 'VEHICLE_TRUNK'
  | 'PHOTO_UPLOAD'
  | 'DELIVERY_SELECT'
  | 'CUST_NAME'
  | 'CUST_PHONE'
  | 'CUST_ALT_PHONE'
  | 'ADDR_DISTRICT'
  | 'ADDR_NEIGHBORHOOD'
  | 'ADDR_STREET'
  | 'ADDR_BUILDING'
  | 'ADDR_APT_FLOOR'
  | 'ADDR_DIRECTIONS'
  | 'ADDR_LOCATION_URL'
  | 'DATE_SELECT'
  | 'TIME_SELECT'
  | 'PRICE_REVIEW'
  | 'SUMMARY_CONFIRM'
  | 'ORDER_COMPLETED'
  | 'TRACKING_QUERY'
  | 'SERVICE_AREAS'
  | 'PRICING_INFO'
  | 'REPRESENTATIVE';

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  options?: string[];
  isMultipleSelect?: boolean;
  selectedOptions?: string[];
  isSummary?: boolean;
  isSuccess?: boolean;
  orderData?: Partial<Order>;
}
