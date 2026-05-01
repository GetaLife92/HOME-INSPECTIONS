import { Shield, Star, MapPin, Clock, FileText, CheckCircle } from 'lucide-react';
import type { Review } from '../types';

interface HeroSectionProps {
  reviews: Review[];
}

const TRUST_POINTS = [
  { icon: Shield, label: 'Licensed & Insured' },
  { icon: Clock, label: 'Same-Day Reports' },
  { icon: CheckCircle, label: 'Thermal Imaging Included' },
  { icon: FileText, label: '200-Point Checklist' },
  { icon: MapPin, label: 'Springfield & Branson' },
  { icon: Star, label: 'Satisfaction Guaranteed' },
];

function StarRating({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' }) {
  const sz = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${sz} ${i <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-500'}`}
        />
      ))}
    </span>
  );
}

export default function HeroSection({ reviews }: HeroSectionProps) {
  const approvedReviews = reviews.filter((r) => r.is_approved);
  const avgRating =
    approvedReviews.length > 0
      ? approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length
      : 0;

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden" id="hero">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(150deg, #0F172A 0%, #1E3A5F 55%, #152B47 100%)',
        }}
      />
      {/* Blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)
          `,
          backgroundSize: '8px 8px',
        }}
      />
      {/* Orange accent slash */}
      <div
        className="absolute top-0 right-0 w-1/3 h-full opacity-[0.04]"
        style={{
          background: 'linear-gradient(135deg, transparent 40%, #EA580C 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="max-w-3xl">
          {/* Live Rating Badge */}
          {approvedReviews.length > 0 && (
            <div className="inline-flex items-center gap-2.5 bg-white/10 border border-white/20 rounded-full px-5 py-2 mb-8">
              <StarRating rating={avgRating} size="sm" />
              <span className="text-white text-sm font-bold">
                {avgRating.toFixed(1)}&nbsp;avg&nbsp;&bull;&nbsp;{approvedReviews.length} verified review{approvedReviews.length !== 1 ? 's' : ''}
              </span>
            </div>
          )}

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-6">
            Home Inspections Built{' '}
            <span className="text-safety-orange">for Missouri Homes</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl">
            Serving Springfield, Branson, and the Ozarks with same-day reports, practical findings, and
            straight answers before you buy, sell, or maintain your property.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <button
              onClick={() => scrollTo('#checkout')}
              className="px-8 py-4 bg-safety-orange hover:bg-orange-hover text-white font-black text-lg rounded tracking-wide shadow-xl shadow-orange-900/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              BOOK AN INSPECTION
            </button>
            <button
              onClick={() => scrollTo('#services')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 border-2 border-white/30 hover:border-white/50 text-white font-bold text-lg rounded tracking-wide transition-all"
            >
              VIEW SERVICES
            </button>
          </div>

          {/* Certifications */}
          <div className="flex flex-wrap gap-2.5">
            {['InterNACHI Certified', 'ASHI Standards', 'Licensed & Insured', 'Thermal Imaging'].map((cert) => (
              <span
                key={cert}
                className="px-3 py-1.5 bg-white/8 border border-white/20 text-slate-200 text-xs font-semibold rounded uppercase tracking-wider"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Trust Bar */}
      <div className="relative z-10 border-t border-white/10 bg-black/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TRUST_POINTS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 text-safety-orange flex-shrink-0" />
                <span className="text-slate-200 text-xs font-semibold tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
