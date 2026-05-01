import { Check } from 'lucide-react';
import type { Service } from '../../types';

interface OrderSummaryProps {
  services: Service[];
  totalPrice: number;
}

export default function OrderSummary({ services, totalPrice }: OrderSummaryProps) {
  return (
    <div className="bg-navy rounded-xl p-6 text-white sticky top-20 shadow-xl">
      <h3 className="font-black text-base uppercase tracking-widest mb-5 pb-4 border-b border-white/15">
        Order Summary
      </h3>

      <div className="space-y-5 mb-6">
        {services.map((s) => (
          <div key={s.id} className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="font-bold text-sm leading-snug text-white">{s.name}</p>
              <p className="text-slate-300 text-xs mt-1 leading-relaxed">{s.description}</p>
              <div className="flex flex-col gap-1 mt-2">
                {s.included.slice(0, 3).map((item) => (
                  <span key={item} className="flex items-center gap-1.5 text-xs text-slate-300">
                    <Check className="w-3 h-3 text-safety-orange flex-shrink-0" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <span className="font-bold text-lg text-white flex-shrink-0">${s.price}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-white/20 pt-5">
        <div className="flex justify-between items-center">
          <span className="text-slate-300 font-semibold uppercase tracking-wide text-xs">Total Due</span>
          <span className="text-3xl font-black text-safety-orange">${totalPrice.toLocaleString()}</span>
        </div>
        <p className="text-slate-400 text-xs mt-2.5 leading-relaxed">
          Includes all selected inspections. Payment collected at time of booking.
        </p>
      </div>
    </div>
  );
}
