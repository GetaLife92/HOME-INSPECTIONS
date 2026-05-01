import { useState } from 'react';
import { Star, Send, CheckCircle, Loader2 } from 'lucide-react';
import type { Service } from '../types';
import { submitReview } from '../lib/api';

interface ReviewSubmissionFormProps {
  services: Service[];
}

const inputBase = 'w-full border-2 rounded-lg px-4 py-3 text-ink font-medium focus:outline-none transition-colors bg-white';
const inputNormal = `${inputBase} border-light-gray focus:border-navy`;
const inputError = `${inputBase} border-red-400 bg-red-50`;

export default function ReviewSubmissionForm({ services }: ReviewSubmissionFormProps) {
  const [form, setForm] = useState({
    customer_name: '',
    confirmation_number: '',
    service_type: '',
    rating: 0,
    review_text: '',
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.customer_name.trim()) errs.customer_name = 'Name is required';
    if (!form.service_type) errs.service_type = 'Please select a service';
    if (!form.rating) errs.rating = 'Please select a star rating';
    if (!form.review_text.trim() || form.review_text.trim().length < 10)
      errs.review_text = 'Please write at least 10 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setError('');
    try {
      await submitReview({
        customer_name: form.customer_name.trim(),
        rating: form.rating,
        review_text: form.review_text.trim(),
        service_type: form.service_type,
        confirmation_number: form.confirmation_number.trim() || undefined,
      });
      setSubmitted(true);
    } catch {
      setError('Could not submit your review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-success-bg border-2 border-emerald-200 rounded-xl p-8 text-center">
        <CheckCircle className="w-12 h-12 text-success-green mx-auto mb-4" />
        <h4 className="text-lg font-black text-ink mb-2">Review Submitted!</h4>
        <p className="text-body text-sm leading-relaxed">
          Thanks. Your review has been submitted for approval. Verified reviews are posted within 1–2 business days.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({ customer_name: '', confirmation_number: '', service_type: '', rating: 0, review_text: '' });
          }}
          className="mt-5 px-5 py-2.5 bg-navy text-white font-bold rounded-lg text-sm hover:bg-deep-blue transition-colors"
        >
          Submit Another Review
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border-2 border-light-gray rounded-xl p-6 space-y-5 shadow-sm" noValidate>
      <div>
        <h4 className="font-black text-ink text-base uppercase tracking-wide mb-1">Leave a Review</h4>
        <p className="text-muted text-sm">Share your experience with Ozark Pro Home Inspections.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rev_name" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
            Your Name *
          </label>
          <input
            id="rev_name"
            type="text"
            value={form.customer_name}
            onChange={(e) => setForm((f) => ({ ...f, customer_name: e.target.value }))}
            className={errors.customer_name ? inputError : inputNormal}
            placeholder="Jane D."
          />
          {errors.customer_name && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.customer_name}</p>}
        </div>

        <div>
          <label htmlFor="rev_confirm" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
            Confirmation # <span className="text-muted font-normal normal-case">(optional)</span>
          </label>
          <input
            id="rev_confirm"
            type="text"
            value={form.confirmation_number}
            onChange={(e) => setForm((f) => ({ ...f, confirmation_number: e.target.value }))}
            className={inputNormal}
            placeholder="OZK-20260425-1234"
          />
          <p className="text-muted text-xs mt-1">Adds a Verified badge to your review.</p>
        </div>
      </div>

      <div>
        <label htmlFor="rev_service" className="block text-xs font-black text-ink mb-1.5 uppercase tracking-wide">
          Service Type *
        </label>
        <select
          id="rev_service"
          value={form.service_type}
          onChange={(e) => setForm((f) => ({ ...f, service_type: e.target.value }))}
          className={errors.service_type ? inputError : inputNormal}
        >
          <option value="">Select service...</option>
          {services.map((s) => (
            <option key={s.id} value={s.name}>{s.name}</option>
          ))}
        </select>
        {errors.service_type && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.service_type}</p>}
      </div>

      <div>
        <label className="block text-xs font-black text-ink mb-2 uppercase tracking-wide">
          Rating *
        </label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => setForm((f) => ({ ...f, rating: i }))}
              onMouseEnter={() => setHoverRating(i)}
              onMouseLeave={() => setHoverRating(0)}
              className="p-0.5 transition-transform hover:scale-110"
              aria-label={`${i} star${i !== 1 ? 's' : ''}`}
            >
              <Star
                className={`w-8 h-8 transition-colors ${
                  i <= (hoverRating || form.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-300'
                }`}
              />
            </button>
          ))}
        </div>
        {errors.rating && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.rating}</p>}
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="rev_text" className="block text-xs font-black text-ink uppercase tracking-wide">
            Your Review *
          </label>
          <span className={`text-xs font-medium ${form.review_text.length < 10 ? 'text-muted' : 'text-success-green'}`}>
            {form.review_text.length} / 10 min
          </span>
        </div>
        <textarea
          id="rev_text"
          rows={4}
          value={form.review_text}
          onChange={(e) => setForm((f) => ({ ...f, review_text: e.target.value }))}
          className={`${errors.review_text ? inputError : inputNormal} resize-none`}
          placeholder="Tell us about your experience with Ozark Pro Home Inspections..."
        />
        {errors.review_text && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.review_text}</p>}
      </div>

      {error && (
        <p className="text-red-600 text-sm font-semibold bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3.5 bg-navy hover:bg-deep-blue disabled:opacity-60 text-white font-bold rounded-lg tracking-wide transition-colors flex items-center justify-center gap-2 shadow-md"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Submit Review
          </>
        )}
      </button>
    </form>
  );
}
