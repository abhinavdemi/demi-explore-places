import { Link } from 'react-router-dom'
import Badge from '../ui/Badge'
import StarRating from '../ui/StarRating'

export default function AttractionCard({ attraction }) {
  const content = (
    <div className="flex items-center gap-4 card-glass p-4 transition-all duration-300 hover:border-brand-purple/30 hover:shadow-lg hover:shadow-brand-purple/10 group">
      {/* Thumbnail */}
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden flex-shrink-0">
        {attraction.image ? (
          <img
            src={attraction.image}
            alt={attraction.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-surface-600 flex items-center justify-center">
            <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909" />
            </svg>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <h4 className="text-white font-semibold text-sm sm:text-base truncate group-hover:text-brand-purple transition-colors">
          {attraction.name}
        </h4>
        <div className="flex items-center gap-2 mt-1">
          <Badge label={attraction.type} />
          {attraction.rating && (
            <div className="flex items-center gap-1">
              <StarRating rating={attraction.rating} />
              <span className="text-xs text-gray-400">{attraction.rating}</span>
            </div>
          )}
        </div>
      </div>

      <svg className="w-4 h-4 text-gray-600 group-hover:text-brand-purple transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </div>
  )

  if (attraction.placeId) {
    return <Link to={`/place/${attraction.placeId}`}>{content}</Link>
  }
  return content
}
