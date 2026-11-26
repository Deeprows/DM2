import React, { useState } from 'react';
import { Star, ShieldCheck, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export interface ReviewItem {
  id: string;
  authorName: string;
  authorCountry: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

interface SellerRatingSectionProps {
  sellerId: string;
  sellerName: string;
  initialReviews?: ReviewItem[];
}

export const SellerRatingSection: React.FC<SellerRatingSectionProps> = ({
  sellerId,
  sellerName,
  initialReviews = [
    {
      id: 'rev-1',
      authorName: 'Aisha Bello',
      authorCountry: '🇬🇧 United Kingdom',
      rating: 5,
      date: '2 days ago',
      comment: 'Absolutely exceptional quality. The physical hub inspection guarantee gave me complete peace of mind when ordering across borders!',
      verifiedPurchase: true,
    },
    {
      id: 'rev-2',
      authorName: 'Marcus Adebayo',
      authorCountry: '🇺🇸 United States',
      rating: 5,
      date: '1 week ago',
      comment: 'Fast dispatch through Diaspora Express and gorgeous packaging. Will definitely buy again.',
      verifiedPurchase: true,
    },
    {
      id: 'rev-3',
      authorName: 'Fatou Diallo',
      authorCountry: '🇫🇷 France',
      rating: 4,
      date: '3 weeks ago',
      comment: 'Genuine item as described. Customer support was very responsive.',
      verifiedPurchase: true,
    },
  ],
}) => {
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Calculate average rating
  const totalRatingSum = reviews.reduce((acc, r) => acc + r.rating, 0);
  const averageRating = reviews.length > 0 ? (totalRatingSum / reviews.length).toFixed(2) : '5.0';

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const review: ReviewItem = {
      id: `rev-${Date.now()}`,
      authorName: authorName.trim() || 'Verified Diaspora Buyer',
      authorCountry: '🌐 Diaspora Shopper',
      rating: newRating,
      date: 'Just now',
      comment: newComment.trim(),
      verifiedPurchase: true,
    };

    setReviews([review, ...reviews]);
    setNewComment('');
    setAuthorName('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-stone-200 p-6">
      {/* Header Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-stone-900 font-display">
              Store Ratings & Buyer Reviews
            </h3>
            <span className="text-xs bg-emerald-100 text-emerald-900 font-bold px-2.5 py-0.5 rounded-full">
              Verified Marketplace
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-0.5">
            Reviews from verified purchasers with completed escrow deliveries for {sellerName}
          </p>
        </div>

        {/* Big Average Score Card */}
        <div className="flex items-center gap-3 bg-stone-50 px-4 py-3 rounded-xl border border-stone-200">
          <div className="text-3xl font-extrabold text-[#06281E] font-mono">
            {averageRating}
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-1 text-amber-500">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-3.5 h-3.5 ${
                    star <= Math.round(Number(averageRating)) ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] text-stone-500 font-medium">
              Based on {reviews.length} verified reviews
            </span>
          </div>
        </div>
      </div>

      {/* Leave a Review Form */}
      <div className="bg-stone-50 rounded-xl p-5 border border-stone-200 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 flex items-center gap-1.5">
          <MessageSquare className="w-4 h-4 text-emerald-700" />
          <span>Leave Your Feedback & Star Rating</span>
        </h4>

        {submitted ? (
          <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>Thank you! Your verified buyer review has been posted successfully.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmitReview} className="space-y-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-stone-700">Your Rating:</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    className="p-1 focus:outline-hidden"
                  >
                    <Star
                      className={`w-5 h-5 transition-colors ${
                        star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-stone-300 hover:text-amber-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="font-bold text-stone-800 font-mono">({newRating}/5 Stars)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Your Name (e.g. Kwame M.)"
                className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-xs"
              />
            </div>

            <textarea
              rows={3}
              required
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write your experience with delivery speed, product quality, and hub inspection..."
              className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-xs"
            />

            <button
              type="submit"
              className="px-5 py-2.5 bg-[#06281E] hover:bg-[#0A4234] text-white font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Verified Review</span>
            </button>
          </form>
        )}
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800">
          Recent Buyer Reviews ({reviews.length})
        </h4>

        <div className="space-y-3">
          {reviews.map((rev) => (
            <div key={rev.id} className="p-4 rounded-xl border border-stone-200 bg-white space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-900 text-emerald-200 font-bold text-xs flex items-center justify-center">
                    {rev.authorName.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <span className="font-semibold text-stone-900 text-xs">{rev.authorName}</span>
                    <span className="text-[10px] text-stone-400 ml-2">{rev.authorCountry}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-3 h-3 ${
                        star <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                      }`}
                    />
                  ))}
                  <span className="text-[10px] text-stone-400 ml-1">{rev.date}</span>
                </div>
              </div>

              <p className="text-xs text-stone-600 leading-relaxed">
                {rev.comment}
              </p>

              {rev.verifiedPurchase && (
                <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-medium pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Purchase · Escrow Completed</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
