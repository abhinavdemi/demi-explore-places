import StarRating from '../ui/StarRating'

export default function ReviewCard({ review }) {
  const initials = review.initials
    ?? review.author_name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    ?? '??'

  const AVATAR_COLORS = ['bg-brand-purple', 'bg-brand-pink', 'bg-brand-blue', 'bg-emerald-600', 'bg-amber-600']
  const colorIdx = initials.charCodeAt(0) % AVATAR_COLORS.length

  return (
    <div className="card-glass p-5 flex flex-col gap-3">
      {/* Author row */}
      <div className="flex items-center gap-3">
        {review.profile_photo_url ? (
          <img
            src={review.profile_photo_url}
            alt={review.author_name}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
          />
        ) : (
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${AVATAR_COLORS[colorIdx]}`}>
            {initials}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-white font-semibold text-sm truncate">
            {review.author_name}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <StarRating rating={review.rating} />
            <span className="text-gray-500 text-xs">{review.rating}/5</span>
          </div>
        </div>
      </div>

      {/* Review text */}
      <p className="text-gray-300 text-sm leading-relaxed line-clamp-4">
        "{review.text}"
      </p>
    </div>
  )
}
