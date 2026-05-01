import { Star, BadgeCheck } from 'lucide-react';
import type { Review } from '../types';

interface ReviewCardProps {
  review: Review;
}

function StarRow({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`}
        />
      ))}
    </span>
  );
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white border-2 border-light-gray rounded-xl p-5 shadow-sm hover:shadow-md hover:border-mid-gray transition-all flex flex-col">
      {/* Rating + Verified */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <StarRow rating={review.rating} />
          <p className="text-xs text-muted mt-1.5 font-semibold">{review.service_type}</p>
        </div>
        {review.is_verified && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-success-green bg-success-bg border border-emerald-200 px-2.5 py-1 rounded-full flex-shrink-0">
            <BadgeCheck className="w-3.5 h-3.5" />
            Verified
          </span>
        )}
      </div>

      {/* Review Text */}
      <p className="text-body text-sm leading-relaxed flex-1 mb-4">"{review.review_text}"</p>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-light-gray pt-3">
        <span className="font-bold text-ink text-sm">{review.customer_name}</span>
        <span className="text-muted text-xs">{formatDate(review.created_at)}</span>
      </div>
    </div>
  );
}
