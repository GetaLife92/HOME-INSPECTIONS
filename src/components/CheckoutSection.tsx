import { useState } from 'react';
import { ShoppingCart, AlertCircle, Loader2, User, Home, Building } from 'lucide-react';
import { useBookingCart } from '../context/BookingCartContext';
import type { BookingFormData, Service } from '../types';
import OrderSummary from './checkout/OrderSummary';
import DateTimePicker from './checkout/DateTimePicker';
import PaymentPlaceholder from './checkout/PaymentPlaceholder';
import ConfirmationScreen from './checkout/ConfirmationScreen';
import { createBooking, generateConfirmationNumber, sendBookingConfirmationEmail } from '../lib/api';

const PROPERTY_TYPES = ['Single Family', 'Condo', 'Townhouse', 'Duplex', 'Multi-Family', 'Commercial'];

const EMPTY_FORM: BookingFormData = {
  customer_name: '',
  customer_email: '',
  customer_phone: '',
  property_street: '',
  property_city: '',
  property_zip: '',
  property_square_feet: '',
  property_age: '',
  property_type: '',
  scheduled_date: '',
  scheduled_time: '',
};

const PHONE_RE = /^[\d\s\-().+]{7,20}$/;

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="text-red-600 text-xs mt-1.5 font-medium">{msg}</p>;
}

function SectionCard({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-light-gray">
      <h3 className="font-black text-ink text-sm uppercase tracking-widest mb-5 flex items-center gap-2.5">
        <Icon className="w-5 h-5 text-safety-orange" />
        {title}
      </h3>
      {children}
    </div>
  );
}

const inputBase = 'w-full border-2 rounded-lg px-4 py-3 text-ink font-medium focus:outline-none transition-colors bg-white';
const inputNormal = `${inputBase} border-light-gray focus:border-navy`;
const inputError = `${inputBase} border-red-400 focus:border-red-500 bg-red-50`;

export default function CheckoutSection() {
  const { selectedServices, totalPrice, clearCart } = useBookingCart();
  const [form, setForm] = useState<BookingFormData>(EMPTY_FORM);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Partial<BookingFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmation, setConfirmation] = useState<{
    number: string; name: string; date: string; time: string; address: string;
    services: Service[]; total: number;
  } | null>(null);

  const set = (field: keyof BookingFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const validate = (): boolean => {
    const errs: Partial<BookingFormData> = {};
    if (!form.customer_name.trim()) errs.customer_name = 'Name is required';
    if (!form.customer_email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customer_email))
      errs.customer_email = 'Valid email is required';
    if (!form.customer_phone.trim() || !PHONE_RE.test(form.customer_phone.trim()))
      errs.customer_phone = 'Valid phone number is required';
    if (!form.property_street.trim()) errs.property_street = 'Street address is required';
    if (!form.property_city.trim()) errs.property_city = 'City is required';
    if (!form.property_zip.trim() || !/^\d{5}(-\d{4})?$/.test(form.property_zip))
      errs.property_zip = 'Valid ZIP code is required';
    if (!form.scheduled_date) errs.scheduled_date = 'Please select a date';
    if (!form.scheduled_time) errs.scheduled_time = 'Please select a time slot';
    if (form.property_square_feet && isNaN(Number(form.property_square_feet)))
      errs.property_square_feet = 'Must be a number';
    if (form.property_age && isNaN(Number(form.property_age)))
      errs.property_age = 'Must be a number';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      const confirmationNumber = generateConfirmationNumber();
      await createBooking({
        confirmation_number: confirmationNumber,
        customer_name: form.customer_name.trim(),
        customer_email: form.customer_email.trim(),
        customer_phone: form.customer_phone.trim(),
        property_street: form.property_street.trim(),
        property_city: form.property_city.trim(),
        property_zip: form.property_zip.trim(),
        property_square_feet: form.property_square_feet ? Number(form.property_square_feet) : undefined,
        property_age: form.property_age ? Number(form.property_age) : undefined,
        property_type: form.property_type || undefined,
        selected_services: selectedServices,
        scheduled_date: form.scheduled_date,
        scheduled_time: form.scheduled_time,
        total_price: totalPrice,
        payment_status: 'paid',
        booking_status: 'confirmed',
      });
      const address = `${form.property_street.trim()}, ${form.property_city.trim()}, MO ${form.property_zip.trim()}`;
      setConfirmation({
        number: confirmationNumber,
        name: form.customer_name.trim(),
        date: form.scheduled_date,
        time: form.scheduled_time,
        address,
        services: [...selectedServices],
        total: totalPrice,
      });
      sendBookingConfirmationEmail({
        confirmationNumber,
        customerName: form.customer_name.trim(),
        customerEmail: form.customer_email.trim(),
        customerPhone: form.customer_phone.trim(),
        scheduledDate: form.scheduled_date,
        scheduledTime: form.scheduled_time,
        propertyAddress: address,
        services: selectedServices.map((s) => ({ name: s.name, price: s.price })),
        totalPrice,
      });
      clearCart();
      setForm(EMPTY_FORM);
    } catch {
      setSubmitError('Booking could not be completed. Please check your details and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDone = () => {
    setConfirmation(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="checkout" className="bg-off-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-safety-orange mb-3 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-full">
            Book Your Inspection
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-ink leading-tight mt-2">
            Complete Your Booking
          </h2>
          <p className="text-body mt-4 max-w-xl mx-auto text-base">
            Fill out your details, pick a date and time, and confirm. We'll handle the rest.
          </p>
        </div>

        {/* Empty Cart */}
        {selectedServices.length === 0 && !confirmation && (
          <div className="max-w-md mx-auto text-center py-16 bg-white rounded-xl border border-light-gray shadow-sm">
            <div className="w-16 h-16 bg-navy/8 rounded-full flex items-center justify-center mx-auto mb-5">
              <ShoppingCart className="w-8 h-8 text-navy" />
            </div>
            <h3 className="text-xl font-black text-ink mb-3">No Services Selected</h3>
            <p className="text-body mb-6 px-4">
              Head back to the services section and add at least one inspection to your booking.
            </p>
            <button
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 bg-safety-orange hover:bg-orange-hover text-white font-bold rounded-lg tracking-wide transition-colors"
            >
              Browse Services
            </button>
          </div>
        )}

        {/* Confirmation */}
        {confirmation && (
          <div className="max-w-xl mx-auto">
            <ConfirmationScreen
              confirmationNumber={confirmation.number}
              customerName={confirmation.name}
              scheduledDate={confirmation.date}
              scheduledTime={confirmation.time}
              propertyAddress={confirmation.address}
              services={confirmation.services}
              totalPrice={confirmation.total}
              onDone={handleDone}
            />
          </div>
        )}

        {/* Booking Form */}
        {selectedServices.length > 0 && !confirmation && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Scheduling */}
                <SectionCard title="Schedule Your Inspection" icon={Building}>
                  <DateTimePicker
                    selectedDate={form.scheduled_date}
                    selectedTime={form.scheduled_time}
                    onDateChange={(d) => {
                      setForm((f) => ({ ...f, scheduled_date: d, scheduled_time: '' }));
                      setErrors((e) => ({ ...e, scheduled_date: undefined }));
                    }}
                    onTimeChange={(t) => {
                      setForm((f) => ({ ...f, scheduled_time: t }));
                      setErrors((e) => ({ ...e, scheduled_time: undefined }));
                    }}
                  />
                  <FieldError msg={errors.scheduled_date} />
                  {form.scheduled_date && <FieldError msg={errors.scheduled_time} />}
                </SectionCard>

                {/* Contact Info */}
                <SectionCard title="Contact Information" icon={User}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="customer_name" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
                        Full Name *
                      </label>
                      <input
                        id="customer_name"
                        type="text"
                        value={form.customer_name}
                        onChange={set('customer_name')}
                        className={errors.customer_name ? inputError : inputNormal}
                        placeholder="John Smith"
                      />
                      <FieldError msg={errors.customer_name} />
                    </div>
                    <div>
                      <label htmlFor="customer_email" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
                        Email Address *
                      </label>
                      <input
                        id="customer_email"
                        type="email"
                        value={form.customer_email}
                        onChange={set('customer_email')}
                        className={errors.customer_email ? inputError : inputNormal}
                        placeholder="john@example.com"
                      />
                      <FieldError msg={errors.customer_email} />
                    </div>
                    <div>
                      <label htmlFor="customer_phone" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
                        Phone Number *
                      </label>
                      <input
                        id="customer_phone"
                        type="tel"
                        value={form.customer_phone}
                        onChange={set('customer_phone')}
                        className={errors.customer_phone ? inputError : inputNormal}
                        placeholder="(417) 555-0000"
                      />
                      <FieldError msg={errors.customer_phone} />
                    </div>
                  </div>
                </SectionCard>

                {/* Property Details */}
                <SectionCard title="Property Details" icon={Home}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="property_street" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
                        Street Address *
                      </label>
                      <input
                        id="property_street"
                        type="text"
                        value={form.property_street}
                        onChange={set('property_street')}
                        className={errors.property_street ? inputError : inputNormal}
                        placeholder="123 Oak Street"
                      />
                      <FieldError msg={errors.property_street} />
                    </div>
                    <div>
                      <label htmlFor="property_city" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
                        City *
                      </label>
                      <input
                        id="property_city"
                        type="text"
                        value={form.property_city}
                        onChange={set('property_city')}
                        className={errors.property_city ? inputError : inputNormal}
                        placeholder="Springfield"
                      />
                      <FieldError msg={errors.property_city} />
                    </div>
                    <div>
                      <label htmlFor="property_zip" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
                        ZIP Code *
                      </label>
                      <input
                        id="property_zip"
                        type="text"
                        value={form.property_zip}
                        onChange={set('property_zip')}
                        className={errors.property_zip ? inputError : inputNormal}
                        placeholder="65801"
                        maxLength={10}
                      />
                      <FieldError msg={errors.property_zip} />
                    </div>
                    <div>
                      <label htmlFor="property_type" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
                        Property Type
                      </label>
                      <select
                        id="property_type"
                        value={form.property_type}
                        onChange={set('property_type')}
                        className={inputNormal}
                      >
                        <option value="">Select type...</option>
                        {PROPERTY_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="property_square_feet" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
                        Square Footage
                      </label>
                      <input
                        id="property_square_feet"
                        type="number"
                        value={form.property_square_feet}
                        onChange={set('property_square_feet')}
                        className={errors.property_square_feet ? inputError : inputNormal}
                        placeholder="1,800"
                        min="0"
                      />
                      <FieldError msg={errors.property_square_feet} />
                    </div>
                    <div>
                      <label htmlFor="property_age" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
                        Age of Home (years)
                      </label>
                      <input
                        id="property_age"
                        type="number"
                        value={form.property_age}
                        onChange={set('property_age')}
                        className={errors.property_age ? inputError : inputNormal}
                        placeholder="25"
                        min="0"
                      />
                      <FieldError msg={errors.property_age} />
                    </div>
                  </div>
                </SectionCard>

                {/* Payment */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-light-gray">
                  <h3 className="font-black text-ink text-sm uppercase tracking-widest mb-5">Payment</h3>
                  <PaymentPlaceholder totalPrice={totalPrice} />
                </div>

                {/* Honeypot — hidden from real users, bots fill it */}
                <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Submit error */}
                {submitError && (
                  <div className="flex items-start gap-3 p-4 bg-red-50 border-2 border-red-200 rounded-xl text-red-700">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">{submitError}</p>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-safety-orange hover:bg-orange-hover disabled:opacity-60 disabled:cursor-not-allowed text-white font-black text-lg rounded-xl tracking-wide transition-all shadow-lg shadow-orange-900/20 flex items-center justify-center gap-2.5"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing Booking...
                    </>
                  ) : (
                    'SUBMIT BOOKING'
                  )}
                </button>
              </form>
            </div>

            {/* Order Summary Sidebar */}
            <div>
              <OrderSummary services={selectedServices} totalPrice={totalPrice} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
