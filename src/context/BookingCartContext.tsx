import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Service } from '../types';

interface BookingCartContextValue {
  selectedServices: Service[];
  addService: (service: Service) => void;
  removeService: (serviceId: string) => void;
  clearCart: () => void;
  isSelected: (serviceId: string) => boolean;
  totalPrice: number;
  selectedCount: number;
}

const BookingCartContext = createContext<BookingCartContextValue | null>(null);

export function BookingCartProvider({ children }: { children: ReactNode }) {
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);

  const addService = useCallback((service: Service) => {
    setSelectedServices((prev) =>
      prev.find((s) => s.id === service.id) ? prev : [...prev, service]
    );
  }, []);

  const removeService = useCallback((serviceId: string) => {
    setSelectedServices((prev) => prev.filter((s) => s.id !== serviceId));
  }, []);

  const clearCart = useCallback(() => setSelectedServices([]), []);

  const isSelected = useCallback(
    (serviceId: string) => selectedServices.some((s) => s.id === serviceId),
    [selectedServices]
  );

  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const selectedCount = selectedServices.length;

  return (
    <BookingCartContext.Provider
      value={{ selectedServices, addService, removeService, clearCart, isSelected, totalPrice, selectedCount }}
    >
      {children}
    </BookingCartContext.Provider>
  );
}

export function useBookingCart() {
  const ctx = useContext(BookingCartContext);
  if (!ctx) throw new Error('useBookingCart must be used within BookingCartProvider');
  return ctx;
}
