import { Award, FileText, Thermometer, ClipboardList, Target, MapPin, Shield, Calendar } from 'lucide-react';

const FEATURES = [
  {
    icon: Award,
    title: 'InterNACHI / ASHI Certified',
    desc: 'Trained and certified to the highest inspection standards in the industry.',
  },
  {
    icon: FileText,
    title: 'Same-Day Digital Reports',
    desc: 'Detailed photo reports delivered the same day, ready for negotiations or closings.',
  },
  {
    icon: Thermometer,
    title: 'Thermal Imaging Included',
    desc: 'Infrared scanning included with standard inspections to catch hidden moisture and heat issues.',
  },
  {
    icon: ClipboardList,
    title: '200-Point Checklist',
    desc: 'Every inspection covers 200 checkpoints across all major systems and components.',
  },
  {
    icon: Target,
    title: 'Clear Repair-Priority Guidance',
    desc: 'We separate safety concerns from maintenance items so you know exactly what matters most.',
  },
  {
    icon: MapPin,
    title: 'Local Ozarks Knowledge',
    desc: 'We know Missouri homes, soil, and weather. Local experience makes a real difference.',
  },
  {
    icon: Shield,
    title: 'Licensed & Insured',
    desc: 'Fully licensed in Missouri and insured for your protection on every inspection.',
  },
  {
    icon: Calendar,
    title: 'Easy Online Booking',
    desc: 'Book your inspection online in minutes with real-time scheduling and instant confirmation.',
  },
];

export default function WhyChooseUs() {
  return (
    <div className="bg-navy py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-safety-orange mb-3 border border-safety-orange/50 bg-safety-orange/10 px-3 py-1.5 rounded-full">
            Why Ozark Pro
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mt-2">
            Why Choose Ozark Pro?
          </h2>
          <p className="text-slate-300 mt-4 max-w-xl mx-auto text-base">
            You need a straight answer about a home. We deliver exactly that.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white/5 border border-white/12 rounded-xl p-5 hover:bg-white/10 hover:border-safety-orange/60 transition-all group"
            >
              <div className="w-10 h-10 bg-safety-orange/15 rounded-lg flex items-center justify-center mb-4 group-hover:bg-safety-orange/25 transition-colors">
                <Icon className="w-5 h-5 text-safety-orange" />
              </div>
              <h3 className="text-white font-bold text-sm mb-2 leading-snug">{title}</h3>
              <p className="text-slate-300 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
