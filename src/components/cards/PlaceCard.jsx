import { Link } from 'react-router-dom'
import Badge from '../ui/Badge'
import StarRating from '../ui/StarRating'

export default function PlaceCard({ place, index = 0 }) {
  return (
    <Link
      to={`/place/${place.googlePlaceId}`}
      className="group block rounded-2xl overflow-hidden cursor-pointer"
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      <article className="relative h-72 sm:h-80 rounded-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.02] group-hover:shadow-2xl group-hover:shadow-brand-purple/20">
        {/* Background image */}
        <img
          src={place.heroImage}
          alt={place.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

        {/* Subtle purple glow on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ backgroundImage: 'linear-gradient(to top, rgba(124,58,237,0.3) 0%, transparent 60%)' }} />

        {/* Badge top-right */}
        <div className="absolute top-3 right-3">
          <Badge label={place.category} />
        </div>

        {/* Content bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-white font-bold text-xl leading-tight truncate group-hover:text-brand-pink transition-colors duration-200">
                {place.name}
              </h3>
              <p className="text-gray-300 text-sm mt-0.5 flex items-center gap-1">
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {place.country}
              </p>
            </div>
            <div className="flex-shrink-0 text-right">
              <div className="flex items-center gap-1 mb-0.5">
                <StarRating rating={place.rating} />
              </div>
              <span className="text-yellow-400 font-bold text-sm">{place.rating}</span>
            </div>
          </div>

          <p className="text-gray-400 text-xs mt-2 line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
            {place.description}
          </p>

          <div className="mt-3 flex items-center gap-1 text-brand-purple text-xs font-semibold opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 delay-75">
            Explore →
          </div>
        </div>
      </article>
    </Link>
  )
}
