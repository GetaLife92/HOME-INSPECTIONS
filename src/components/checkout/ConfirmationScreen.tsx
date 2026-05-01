import { CheckCircle, Calendar, MapPin, ClipboardList, Mail } from 'lucide-react';
import type { Service } from '../../types';

interface ConfirmationScreenProps {
  confirmationNumber: string;
  customerName: string;
  scheduledDate: string;
  scheduledTime: string;
  propertyAddress: string;
  services: Service[];
  totalPrice: number;
  onDone: () => void;
}

function formatTime(time: string): string {
  const [h, m] = time.split(':');
  const hour = parseInt(h, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 || 12;
  return `${h12}:${m} ${ampm}`;
}

function formatDate(date: string): string {
  const d = new Date(date + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

export default function ConfirmationScreen({
  confirmationNumber,
  customerName,
  scheduledDate,
  scheduledTime,
  propertyAddress,
  services,
  totalPrice,
  onDone,
}: ConfirmationScreenProps) {
  return (
    <div className="bg-white border-2 border-success-green rounded-xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="bg-success-green px-6 py-8 text-white text-center">
        <CheckCircle className="w-14 h-14 mx-auto mb-4" />
        <h2 className="text-2xl font-black mb-2">Inspection Booked!</h2>
        <p className="text-green-100 text-sm leading-relaxed">
          Your inspection is confirmed. A confirmation has been sent to your email.
        </p>
      </div>

      <div className="p-6 space-y-5">
        {/* Confirmation Number */}
        <div className="bg-success-bg border-2 border-emerald-200 rounded-xl p-5 text-center">
          <p className="text-xs font-black text-success-green uppercase tracking-widest mb-1.5">Confirmation Number</p>
          <p className="text-2xl font-black text-ink tracking-widest">{confirmationNumber}</p>
          <p className="text-xs text-body mt-2">Save this number — you'll need it to submit a review.</p>
        </div>

        {/* Details grid */}
        <div className="space-y-4">
          {[
            { icon: ClipboardList, label: 'Customer', value: customerName },
            { icon: Calendar, label: 'Scheduled', value: `${formatDate(scheduledDate)} at ${formatTime(scheduledTime)}` },
            { icon: MapPin, label: 'Property', value: propertyAddress },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3 p-3 bg-off-white rounded-lg border border-light-gray">
              <Icon className="w-5 h-5 text-safety-orange flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-black text-ink uppercase tracking-wide mb-0.5">{label}</p>
                <p className="text-sm text-body">{value}</p>
              </div>
            </div>
          ))}

          <div className="flex items-start gap-3 p-3 bg-off-white rounded-lg border border-light-gray">
            <Mail className="w-5 h-5 text-safety-orange flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-xs font-black text-ink uppercase tracking-wide mb-2">Services Booked</p>
              <ul className="space-y-1.5">
                {services.map((s) => (
                  <li key={s.id} className="flex justify-between text-sm">
                    <span className="text-body">{s.name}</span>
                    <span className="font-bold text-ink">${s.price}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 pt-3 border-t border-mid-gray flex justify-between font-black">
                <span className="text-ink text-sm">Total Paid</span>
                <span className="text-safety-orange text-lg">${totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onDone}
          className="w-full py-3.5 bg-navy hover:bg-deep-blue text-white font-black rounded-lg tracking-wide transition-colors shadow-md"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
