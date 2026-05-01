import { useState } from 'react';
import { CreditCard, Building2, Lock, ShieldCheck } from 'lucide-react';

interface PaymentPlaceholderProps {
  totalPrice: number;
}

type PaymentMethod = 'card' | 'ach';

export default function PaymentPlaceholder({ totalPrice }: PaymentPlaceholderProps) {
  const [method, setMethod] = useState<PaymentMethod>('card');

  return (
    <div className="border-2 border-light-gray rounded-xl bg-white overflow-hidden">
      {/* Secure header */}
      <div className="bg-off-white border-b border-light-gray px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-success-green" />
          <span className="text-xs font-bold text-success-green uppercase tracking-wider">Secure Payment</span>
        </div>
        <span className="text-xs text-muted font-medium">SSL / 256-bit Encrypted</span>
      </div>

      <div className="p-5">
        {/* Payment Method Toggle */}
        <div className="flex gap-2 mb-5 p-1 bg-off-white border border-light-gray rounded-lg">
          <button
            type="button"
            onClick={() => setMethod('card')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-bold transition-all ${
              method === 'card'
                ? 'bg-white text-navy shadow-sm border border-light-gray'
                : 'text-muted hover:text-body'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            Card
          </button>
          <button
            type="button"
            onClick={() => setMethod('ach')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-bold transition-all ${
              method === 'ach'
                ? 'bg-white text-navy shadow-sm border border-light-gray'
                : 'text-muted hover:text-body'
            }`}
          >
            <Building2 className="w-4 h-4" />
            ACH Bank Transfer
          </button>
        </div>

        {/* Card Form Placeholder */}
        {/* Replace with Stripe Elements (CardElement or PaymentElement) for live payments */}
        {method === 'card' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5 uppercase tracking-wide">
                Card Number
              </label>
              <div className="flex items-center gap-2 border-2 border-light-gray rounded-lg px-3 py-3 bg-off-white">
                <CreditCard className="w-4 h-4 text-muted" />
                <span className="text-muted text-sm tracking-widest">•••• •••• •••• ••••</span>
                <span className="ml-auto flex gap-1.5">
                  {['VISA', 'MC', 'AMEX'].map((b) => (
                    <span key={b} className="text-xs bg-white border border-mid-gray rounded px-1.5 py-0.5 text-body font-bold">
                      {b}
                    </span>
                  ))}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-ink mb-1.5 uppercase tracking-wide">
                  Expiration
                </label>
                <div className="border-2 border-light-gray rounded-lg px-3 py-3 bg-off-white text-muted text-sm">
                  MM / YY
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-ink mb-1.5 uppercase tracking-wide">
                  CVV
                </label>
                <div className="border-2 border-light-gray rounded-lg px-3 py-3 bg-off-white text-muted text-sm tracking-widest">
                  •••
                </div>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5 uppercase tracking-wide">
                Name on Card
              </label>
              <div className="border-2 border-light-gray rounded-lg px-3 py-3 bg-off-white text-muted text-sm">
                Full name as it appears on card
              </div>
            </div>
          </div>
        )}

        {/* ACH Placeholder */}
        {/* Replace with Stripe ACH / Plaid link for live bank transfers */}
        {method === 'ach' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5 uppercase tracking-wide">
                Bank Routing Number
              </label>
              <div className="border-2 border-light-gray rounded-lg px-3 py-3 bg-off-white text-muted text-sm">
                9-digit routing number
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5 uppercase tracking-wide">
                Account Number
              </label>
              <div className="border-2 border-light-gray rounded-lg px-3 py-3 bg-off-white text-muted text-sm">
                Bank account number
              </div>
            </div>
            <p className="text-xs text-body bg-blue-50 border border-blue-100 rounded-lg px-3 py-2.5 leading-relaxed">
              ACH transfers typically process within 1–3 business days. Your booking is confirmed immediately upon submission.
            </p>
          </div>
        )}

        {/* Total */}
        <div className="mt-5 pt-4 border-t border-light-gray flex items-center justify-between">
          <span className="text-sm font-bold text-ink">Total Charged Today</span>
          <span className="text-2xl font-black text-navy">${totalPrice.toLocaleString()}</span>
        </div>

        <p className="text-xs text-muted mt-3 flex items-center gap-1.5">
          <Lock className="w-3 h-3" />
          Powered by Stripe. Demo mode — no real charge will occur.
        </p>
      </div>
    </div>
  );
}
