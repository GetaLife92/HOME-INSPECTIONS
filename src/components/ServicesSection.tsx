import { useState } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';
import type { Service } from '../types';
import ServiceCard from './ServiceCard';
import WhyChooseUs from './WhyChooseUs';

interface ServicesSectionProps {
  services: Service[];
  loading: boolean;
  error: string | null;
}

const CATEGORIES = ['All', 'Residential', 'Environmental', 'Insurance', 'Maintenance', 'Commercial'];

export default function ServicesSection({ services, loading, error }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All' ? services : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-safety-orange mb-3 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-full">
            Services &amp; Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-ink leading-tight mt-2">
            Inspection Services for Missouri Homes
          </h2>
          <p className="text-body mt-4 max-w-xl mx-auto text-base">
            Select one or more services to add to your booking. No fluff. No upsells. Just what you need.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg font-bold text-sm tracking-wide transition-all border-2 ${
                activeCategory === cat
                  ? 'bg-navy text-white border-navy shadow-md'
                  : 'bg-white text-body border-light-gray hover:border-navy hover:text-navy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* States */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-navy animate-spin mr-3" />
            <span className="text-body font-medium">Loading services...</span>
          </div>
        )}

        {error && !loading && (
          <div className="flex items-center justify-center py-20 gap-3 text-red-600">
            <AlertCircle className="w-6 h-6 flex-shrink-0" />
            <p className="font-medium">We could not load services. Please try again.</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20 text-muted">
            <p className="text-lg font-medium">No services in this category.</p>
          </div>
        )}

        {/* Service Grid */}
        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {filtered.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </div>

      {/* Why Choose Us */}
      <WhyChooseUs />
    </section>
  );
}
