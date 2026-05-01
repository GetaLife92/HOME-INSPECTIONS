import { Check, Clock, FileText, Star } from 'lucide-react';
import type { Service } from '../types';
import { useBookingCart } from '../context/BookingCartContext';

interface ServiceCardProps {
  service: Service;
}

const CATEGORY_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  Residential: { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-200' },
  Environmental: { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-200' },
  Insurance: { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-200' },
  Maintenance: { bg: 'bg-orange-50', text: 'text-orange-800', border: 'border-orange-200' },
  Commercial: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300' },
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const { addService, removeService, isSelected } = useBookingCart();
  const selected = isSelected(service.id);

  const toggle = () => {
    if (selected) removeService(service.id);
    else addService(service);
  };

  const cat = CATEGORY_STYLES[service.category] ?? CATEGORY_STYLES['Residential'];

  return (
    <div
      className={`relative bg-white border-2 rounded-xl shadow-sm flex flex-col transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 ${
        selected
          ? 'border-safety-orange ring-2 ring-safety-orange/20 shadow-orange-100'
          : 'border-light-gray hover:border-slate-300'
      }`}
    >
      {/* Featured Badge */}
      {service.is_featured && (
        <div className="absolute -top-3 left-4">
          <span className="inline-flex items-center gap-1 bg-navy text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            Featured
          </span>
        </div>
      )}

      {/* Selected badge */}
      {selected && (
        <div className="absolute -top-3 right-4">
          <span className="inline-flex items-center gap-1 bg-safety-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
            <Check className="w-3 h-3" />
            Added
          </span>
        </div>
      )}

      <div className="p-5 flex flex-col flex-1">
        {/* Header */}
        <div className="mb-3">
          <div className="flex items-start justify-between gap-3 mb-2.5">
            <div className="flex-1">
              <span className={`inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border ${cat.bg} ${cat.text} ${cat.border} mb-2`}>
                {service.category}
              </span>
              <h3 className="text-ink font-bold text-lg leading-snug">{service.name}</h3>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-2xl font-black text-ink">${service.price}</div>
            </div>
          </div>
          <p className="text-body text-sm leading-relaxed">{service.description}</p>
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-1.5 text-xs text-muted font-medium">
            <Clock className="w-3.5 h-3.5 text-safety-orange" />
            {Math.floor(service.duration_minutes / 60)}h{service.duration_minutes % 60 > 0 ? ` ${service.duration_minutes % 60}m` : ''}
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-success-green bg-success-bg border border-emerald-200 px-2 py-0.5 rounded-full">
            <FileText className="w-3.5 h-3.5" />
            {service.turnaround_time}
          </div>
        </div>

        {/* Included */}
        <div className="mb-5 flex-1">
          <p className="text-xs font-black text-ink uppercase tracking-wider mb-2">What's Included:</p>
          <ul className="space-y-1.5">
            {service.included.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-body">
                <Check className="w-3.5 h-3.5 text-success-green flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <button
          onClick={toggle}
          className={`w-full py-3 rounded-lg font-bold text-sm tracking-wide transition-all ${
            selected
              ? 'bg-safety-orange hover:bg-orange-hover text-white shadow-md'
              : 'bg-navy hover:bg-deep-blue text-white'
          }`}
        >
          {selected ? 'REMOVE FROM BOOKING' : 'ADD TO BOOKING'}
        </button>
      </div>
    </div>
  );
}
