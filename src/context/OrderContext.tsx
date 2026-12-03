import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, OrderStatus, PriceCalculation } from '../types';
import { INITIAL_ORDERS, DEFAULT_PRICING } from '../constants/initialData';

interface OrderContextType {
  orders: Order[];
  pricing: typeof DEFAULT_PRICING;
  closedDays: string[];
  addOrder: (order: Order) => boolean;
  updateOrder: (id: string, updates: Partial<Order>) => void;
  deleteOrder: (id: string) => void;
  getOrder: (trackingOrIdOrPhone: string) => Order | undefined;
  updatePricing: (newPricing: typeof DEFAULT_PRICING) => void;
  toggleClosedDay: (dayString: string) => void;
  calculateEstimatedPrice: (draft: Partial<Order>) => PriceCalculation;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

const ORDERS_KEY = 'comertler_orders_v1';
const PRICING_KEY = 'comertler_pricing_v1';
const CLOSED_DAYS_KEY = 'comertler_closed_days_v1';

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load orders', e);
    }
    return INITIAL_ORDERS;
  });

  const [pricing, setPricing] = useState<typeof DEFAULT_PRICING>(() => {
    try {
      const saved = localStorage.getItem(PRICING_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load pricing', e);
    }
    return DEFAULT_PRICING;
  });

  const [closedDays, setClosedDays] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(CLOSED_DAYS_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load closed days', e);
    }
    return []; // e.g. empty or closed specific dates
  });

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save orders', e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(PRICING_KEY, JSON.stringify(pricing));
    } catch (e) {
      console.error('Failed to save pricing', e);
    }
  }, [pricing]);

  useEffect(() => {
    try {
      localStorage.setItem(CLOSED_DAYS_KEY, JSON.stringify(closedDays));
    } catch (e) {
      console.error('Failed to save closed days', e);
    }
  }, [closedDays]);

  const addOrder = (newOrder: Order): boolean => {
    // Prevent duplicate submission
    const exists = orders.some(
      (o) => o.trackingNumber === newOrder.trackingNumber || o.id === newOrder.id
    );
    if (exists) {
      return false;
    }
    setOrders((prev) => [newOrder, ...prev]);
    return true;
  };

  const updateOrder = (id: string, updates: Partial<Order>) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, ...updates } : order))
    );
  };

  const deleteOrder = (id: string) => {
    setOrders((prev) => prev.filter((order) => order.id !== id));
  };

  const getOrder = (query: string): Order | undefined => {
    const cleanQuery = query.trim().toUpperCase();
    const cleanDigits = query.replace(/\D/g, '');

    return orders.find((o) => {
      if (o.trackingNumber.toUpperCase() === cleanQuery) return true;
      if (o.id === query) return true;
      if (cleanDigits && o.customer.phone.replace(/\D/g, '').includes(cleanDigits)) return true;
      return false;
    });
  };

  const updatePricing = (newPricing: typeof DEFAULT_PRICING) => {
    setPricing(newPricing);
  };

  const toggleClosedDay = (dayString: string) => {
    setClosedDays((prev) =>
      prev.includes(dayString) ? prev.filter((d) => d !== dayString) : [...prev, dayString]
    );
  };

  // Accurate price calculator based on inputs and pricing matrix
  const calculateEstimatedPrice = (draft: Partial<Order>): PriceCalculation => {
    const selected = draft.services || [];
    let totalItems = 0;
    let totalM2 = 0;
    let subtotal = 0;
    let unitDescParts: string[] = [];
    let isFixed = true;

    // Carpet
    if (draft.carpetDetails) {
      const c = draft.carpetDetails;
      totalItems += c.count || 1;
      let m2Rate = pricing.haliM2;
      const typeLower = (c.type || '').toLowerCase();

      if (typeLower.includes('yün') || typeLower.includes('şagi') || typeLower.includes('shaggy')) {
        m2Rate = pricing.yunShagiM2;
        unitDescParts.push(`Yün/Şagi Halı (${m2Rate} TL/m²)`);
      } else if (typeLower.includes('çin') || typeLower.includes('hint') || typeLower.includes('el dokuma')) {
        m2Rate = pricing.cinHintM2;
        unitDescParts.push(`Özel Dokuma (${m2Rate} TL/m²)`);
      } else {
        unitDescParts.push(`Makine Halısı (${m2Rate} TL/m²)`);
      }

      // Calculate m2 from dimensions or average 4m2 per carpet if unspecified
      let calculatedM2 = 0;
      if (c.dimensions && c.dimensions.length > 0) {
        c.dimensions.forEach((dim) => {
          // Parse e.g. "2x3", "2*3", "1.5x2", "6"
          const match = dim.toLowerCase().match(/(\d+[.,]?\d*)\s*[xX*×]\s*(\d+[.,]?\d*)/);
          if (match) {
            const w = parseFloat(match[1].replace(',', '.'));
            const h = parseFloat(match[2].replace(',', '.'));
            if (!isNaN(w) && !isNaN(h)) calculatedM2 += w * h;
          } else {
            const singleNum = parseFloat(dim.replace(',', '.'));
            if (!isNaN(singleNum) && singleNum > 0 && singleNum < 50) {
              calculatedM2 += singleNum;
            } else {
              calculatedM2 += 4; // standard default
            }
          }
        });
      } else {
        calculatedM2 = (c.count || 1) * 4; // default ~4m2 each
      }

      totalM2 += calculatedM2;
      subtotal += calculatedM2 * m2Rate;
    }

    // Sofa
    if (draft.sofaDetails && draft.sofaDetails.length > 0) {
      draft.sofaDetails.forEach((sofa) => {
        totalItems += 1;
        const t = sofa.type.toLowerCase();
        let sofaPrice = 0;
        if (t.includes('takım')) {
          sofaPrice = pricing.koltukTakimi;
          unitDescParts.push(`Koltuk Takımı (${sofaPrice} TL)`);
        } else if (t.includes('köşe')) {
          sofaPrice = pricing.koseKoltuk;
          unitDescParts.push(`Köşe Koltuk (${sofaPrice} TL)`);
        } else if (t.includes('çekyat')) {
          sofaPrice = pricing.cekyat;
          unitDescParts.push(`Çekyat (${sofaPrice} TL)`);
        } else if (t.includes('tekli') || t.includes('berjer')) {
          sofaPrice = pricing.tekliKoltuk;
          unitDescParts.push(`Tekli Koltuk (${sofaPrice} TL)`);
        } else if (t.includes('sandalye')) {
          const count = sofa.seatingCount || 4;
          sofaPrice = count * pricing.sandalye;
          unitDescParts.push(`${count} Sandalye (${pricing.sandalye} TL/adet)`);
        } else if (t.includes('yatak')) {
          sofaPrice = pricing.yatakCift;
          unitDescParts.push(`Yatak Temizliği (${sofaPrice} TL)`);
        } else {
          sofaPrice = 800;
          unitDescParts.push(`Koltuk Temizliği (${sofaPrice} TL)`);
        }
        subtotal += sofaPrice;
      });
    }

    // Curtain
    if (draft.curtainDetails) {
      const cur = draft.curtainDetails;
      totalItems += cur.count || 1;
      const curM2 = cur.calculatedM2 || (cur.count || 1) * 3;
      totalM2 += curM2;
      let curPrice = curM2 * pricing.storPerdeM2;
      if (cur.demountInstallRequest) {
        curPrice += (cur.count || 1) * 50; // 50 TL per curtain demount/remount
        unitDescParts.push(`Stor Perde + Sökme/Takma (${pricing.storPerdeM2} TL/m²)`);
      } else {
        unitDescParts.push(`Stor Perde (${pricing.storPerdeM2} TL/m²)`);
      }
      subtotal += curPrice;
    }

    // Vehicle
    if (draft.vehicleDetails) {
      const v = draft.vehicleDetails;
      totalItems += 1;
      let vPrice = pricing.aracKoltuk;
      if (v.floorTrunkCleanRequest) {
        vPrice += pricing.aracTabanBagaj;
        unitDescParts.push(`Araç Koltuk + Taban/Bagaj (${vPrice} TL)`);
      } else {
        unitDescParts.push(`Araç Koltuk Temizliği (${vPrice} TL)`);
      }
      subtotal += vPrice;
    }

    // If services selected but no concrete items could be sized:
    if (selected.length > 0 && subtotal === 0) {
      isFixed = false;
    }

    const pickupFee = pricing.pickupFee;
    const estimatedTotal = Math.round(subtotal + pickupFee);

    return {
      selectedServices: selected,
      totalItemCount: Math.max(1, totalItems),
      totalM2: Math.round(totalM2 * 10) / 10,
      unitPriceDesc: unitDescParts.join(' + ') || 'Birim fiyat listesi',
      estimatedServicePrice: Math.round(subtotal),
      pickupFee,
      estimatedTotal,
      isPriceFixed: isFixed && estimatedTotal > 0,
      notes: isFixed
        ? 'Bu tutar ön fiyatlandırmadır. Ürünün türü, gerçek ölçüsü, kumaşı ve leke durumuna göre kesin fiyat değişebilir. Siparişiniz firma tarafından kontrol edilip onaylanacaktır.'
        : 'Ürününüz için fotoğraf veya kısa inceleme gerekiyor. Talebiniz alındıktan sonra size kesin fiyat bilgisi verilecektir.',
    };
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        pricing,
        closedDays,
        addOrder,
        updateOrder,
        deleteOrder,
        getOrder,
        updatePricing,
        toggleClosedDay,
        calculateEstimatedPrice,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};
