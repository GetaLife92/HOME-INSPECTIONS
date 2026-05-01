import { useState } from 'react';
import { ChevronDown, Phone, Mail, MapPin, AlertCircle, Loader2 } from 'lucide-react';
import type { FaqItem } from '../types';

interface FAQSectionProps {
  faqItems: FaqItem[];
  loading: boolean;
  error: string | null;
}

const CATEGORY_LABELS: Record<string, string> = {
  general: 'General',
  scheduling: 'Scheduling',
  reports: 'Reports',
  service_area: 'Service Area',
  services: 'Services',
  credentials: 'Credentials',
};

const CATEGORY_STYLES: Record<string, string> = {
  general: 'bg-blue-50 text-blue-700 border-blue-200',
  scheduling: 'bg-amber-50 text-amber-700 border-amber-200',
  reports: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  service_area: 'bg-orange-50 text-orange-700 border-orange-200',
  services: 'bg-slate-100 text-slate-700 border-slate-200',
  credentials: 'bg-sky-50 text-sky-700 border-sky-200',
};

function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const catStyle = CATEGORY_STYLES[item.category] ?? CATEGORY_STYLES['general'];
        return (
          <div
            key={item.id}
            className={`border-2 rounded-xl overflow-hidden transition-all ${
              isOpen ? 'border-navy shadow-md shadow-navy/10' : 'border-light-gray hover:border-mid-gray'
            }`}
          >
            <button
              className="w-full flex items-center gap-4 px-5 py-4 text-left bg-white hover:bg-off-white transition-colors"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
            >
              <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border flex-shrink-0 ${catStyle}`}>
                {CATEGORY_LABELS[item.category] ?? item.category}
              </span>
              <span className="font-bold text-ink text-sm sm:text-base leading-snug flex-1">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-muted flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 bg-white border-t border-light-gray">
                <p className="text-body text-sm leading-relaxed pl-0 sm:pl-[calc(theme(spacing.20)+theme(spacing.4))]">
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ContactCard() {
  return (
    <div className="mt-12 bg-navy rounded-2xl p-8 text-white">
      <div className="text-center mb-8">
        <h3 className="text-xl font-black mb-2">Still Have Questions?</h3>
        <p className="text-slate-300 text-sm">We're ready to help. Reach out any time.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <a
          href="tel:4175719030"
          className="flex items-center gap-3 p-4 bg-white/8 hover:bg-white/15 border border-white/15 rounded-xl transition-all group"
        >
          <div className="w-10 h-10 bg-safety-orange rounded-lg flex items-center justify-center flex-shrink-0">
            <Phone className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Call Us</p>
            <p className="text-white font-bold text-sm mt-0.5">(417) 571-9030</p>
          </div>
        </a>
        <a
          href="mailto:showmeinspections@outlook.com"
          className="flex items-center gap-3 p-4 bg-white/8 hover:bg-white/15 border border-white/15 rounded-xl transition-all"
        >
          <div className="w-10 h-10 bg-safety-orange rounded-lg flex items-center justify-center flex-shrink-0">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Email</p>
            <p className="text-white font-bold text-sm mt-0.5 break-all">showmeinspections@outlook.com</p>
          </div>
        </a>
        <div className="flex items-center gap-3 p-4 bg-white/8 border border-white/15 rounded-xl">
          <div className="w-10 h-10 bg-safety-orange rounded-lg flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Service Area</p>
            <p className="text-white font-bold text-sm mt-0.5">Springfield &amp; Branson, MO</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection({ faqItems, loading, error }: FAQSectionProps) {
  return (
    <section id="faq" className="bg-off-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-safety-orange mb-3 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-full">
            Questions &amp; Answers
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-ink leading-tight mt-2">
            Frequently Asked Questions
          </h2>
          <p className="text-body mt-4 max-w-xl mx-auto text-base">
            Straight answers to common questions about home inspections in Missouri.
          </p>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-navy animate-spin mr-3" />
            <span className="text-body font-medium">Loading FAQs...</span>
          </div>
        )}

        {error && !loading && (
          <div className="flex items-center justify-center py-10 gap-3 text-muted">
            <AlertCircle className="w-5 h-5" />
            <p>Could not load FAQ items.</p>
          </div>
        )}

        {!loading && !error && faqItems.length > 0 && (
          <FAQAccordion items={faqItems} />
        )}

        <ContactCard />
      </div>
    </section>
  );
}
