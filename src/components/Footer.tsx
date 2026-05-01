import { Shield, Phone, Mail, MapPin } from 'lucide-react';
import { useBookingCart } from '../context/BookingCartContext';

const SERVICE_AREAS = [
  'Springfield, MO', 'Branson, MO', 'Nixa, MO', 'Ozark, MO',
  'Republic, MO', 'Hollister, MO', 'Battlefield, MO', 'Willard, MO',
  'Rogersville, MO', 'Bolivar, MO', 'Kimberling City, MO', 'Table Rock Lake Area',
];

const QUICK_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Book Inspection', href: '#checkout' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

const TRUST_BADGES = ['Licensed & Insured', 'InterNACHI Certified', 'ASHI Standards', 'Same-Day Reports'];

export default function Footer() {
  const { selectedCount } = useBookingCart();

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookNow = () => {
    scrollTo(selectedCount > 0 ? '#checkout' : '#services');
  };

  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-safety-orange rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="leading-none">
                <span className="block text-white font-bold text-sm tracking-wide">OZARK PRO</span>
                <span className="block text-slate-400 text-xs tracking-wider">HOME INSPECTIONS</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              No-nonsense inspections for Missouri homes.
            </p>
            <div className="space-y-2.5">
              <a href="tel:4175719030" className="flex items-center gap-2.5 text-slate-300 hover:text-white text-sm transition-colors font-medium">
                <Phone className="w-4 h-4 text-safety-orange flex-shrink-0" />
                (417) 571-9030
              </a>
              <a href="mailto:showmeinspections@outlook.com" className="flex items-start gap-2.5 text-slate-300 hover:text-white text-sm transition-colors font-medium">
                <Mail className="w-4 h-4 text-safety-orange flex-shrink-0 mt-0.5" />
                <span className="break-all">showmeinspections@outlook.com</span>
              </a>
              <div className="flex items-start gap-2.5 text-slate-400 text-sm">
                <MapPin className="w-4 h-4 text-safety-orange flex-shrink-0 mt-0.5" />
                <span>Springfield, Missouri</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-slate-400 hover:text-white text-sm transition-colors font-medium text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-widest mb-5">Service Area</h4>
            <ul className="space-y-2">
              {SERVICE_AREAS.map((area) => (
                <li key={area} className="text-slate-400 text-sm">{area}</li>
              ))}
            </ul>
          </div>

          {/* Trust */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-widest mb-5">Certifications</h4>
            <div className="space-y-2.5 mb-6">
              {TRUST_BADGES.map((badge) => (
                <div
                  key={badge}
                  className="px-3 py-2.5 border border-white/15 rounded-lg text-xs font-semibold text-slate-300 bg-white/5 tracking-wide"
                >
                  {badge}
                </div>
              ))}
            </div>
            <button
              onClick={handleBookNow}
              className="w-full py-3 bg-safety-orange hover:bg-orange-hover text-white font-bold text-sm rounded-lg tracking-wide transition-colors shadow-md"
            >
              BOOK NOW
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">
            &copy; {new Date().getFullYear()} Ozark Pro Home Inspections. All rights reserved. Springfield, MO.
          </p>
          <p className="text-slate-600 text-xs">
            Licensed &amp; Insured &bull; Serving the Ozarks
          </p>
        </div>
      </div>
    </footer>
  );
}
