import { useState, useEffect } from 'react';
import { Shield, Menu, X, Phone } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Book', href: '#checkout' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-deep-blue shadow-xl shadow-black/20' : 'bg-deep-blue/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group"
            aria-label="Go to top"
          >
            <div className="w-9 h-9 bg-safety-orange rounded flex items-center justify-center shadow-md group-hover:bg-orange-hover transition-colors">
              <Shield className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="leading-none">
              <span className="block text-white font-bold text-sm tracking-wide">OZARK PRO</span>
              <span className="block text-blue-300 text-xs tracking-wider">HOME INSPECTIONS</span>
            </div>
          </button>

          {/* Tap-to-call (desktop) */}
          <a
            href="tel:4175719030"
            className="hidden lg:flex items-center gap-1.5 text-slate-300 hover:text-white text-sm font-semibold transition-colors mr-2"
            aria-label="Call us"
          >
            <Phone className="w-3.5 h-3.5 text-safety-orange" />
            (417) 571-9030
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="px-4 py-2 text-slate-300 hover:text-white hover:bg-white/10 rounded text-sm font-semibold tracking-wide transition-all"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#checkout')}
              className="ml-3 px-5 py-2 bg-safety-orange hover:bg-orange-hover text-white font-bold text-sm rounded tracking-wide transition-colors shadow-md"
            >
              BOOK NOW
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white hover:bg-white/10 rounded transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-navy border-t border-white/10">
          <div className="px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="block w-full text-left px-4 py-3 text-slate-200 hover:text-white hover:bg-white/10 rounded text-sm font-semibold tracking-wide transition-all"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#checkout')}
              className="block w-full mt-2 px-4 py-3 bg-safety-orange hover:bg-orange-hover text-white font-bold text-sm rounded tracking-wide transition-colors text-left"
            >
              BOOK NOW
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
