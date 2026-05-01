import { Star, BadgeCheck, AlertCircle, Loader2 } from 'lucide-react';
import type { Review, Service } from '../types';
import ReviewCard from './ReviewCard';
import ReviewSubmissionForm from './ReviewSubmissionForm';

interface ReviewsSectionProps {
  reviews: Review[];
  services: Service[];
  loading: boolean;
  error: string | null;
}

export default function ReviewsSection({ reviews, services, loading, error }: ReviewsSectionProps) {
  const avg = reviews.length > 0 ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const verified = reviews.filter((r) => r.is_verified).length;

  return (
    <section id="reviews" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-safety-orange mb-3 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-full">
            Customer Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-ink leading-tight mt-2">
            What Missouri Homeowners Say
          </h2>

          {/* Stats bar */}
          {!loading && !error && reviews.length > 0 && (
            <div className="flex flex-wrap justify-center gap-10 mt-8">
              <div className="text-center">
                <div className="flex justify-center gap-0.5 mb-1.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={`w-6 h-6 ${i <= Math.round(avg) ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`}
                    />
                  ))}
                </div>
                <p className="text-3xl font-black text-ink">{avg.toFixed(1)}</p>
                <p className="text-muted text-sm font-medium mt-0.5">Average Rating</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-black text-ink mb-1.5">{reviews.length}</p>
                <p className="text-muted text-sm font-medium">Total Reviews</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-1.5">
                  <BadgeCheck className="w-7 h-7 text-success-green" />
                </div>
                <p className="text-3xl font-black text-ink">{verified}</p>
                <p className="text-muted text-sm font-medium">Verified Reviews</p>
              </div>
            </div>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-navy animate-spin mr-3" />
            <span className="text-body font-medium">Loading reviews...</span>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="flex items-center justify-center py-10 gap-3 text-muted">
            <AlertCircle className="w-5 h-5" />
            <p>Reviews unavailable. Check back soon.</p>
          </div>
        )}

        {/* Review Grid */}
        {!loading && !error && reviews.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}

        {!loading && !error && reviews.length === 0 && (
          <p className="text-center text-muted py-10">No reviews yet. Be the first!</p>
        )}

        {/* Submission Form */}
        <div className="max-w-2xl mx-auto">
          <ReviewSubmissionForm services={services} />
        </div>
      </div>
    </section>
  );
}
