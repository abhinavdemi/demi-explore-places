import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { usePlaceDetails } from '../hooks/usePlaceDetails'
import { useNearbyAttractions } from '../hooks/useNearbyAttractions'
import Spinner from '../components/ui/Spinner'
import ErrorMessage from '../components/ui/ErrorMessage'
import Badge from '../components/ui/Badge'
import StarRating from '../components/ui/StarRating'
import ReviewCard from '../components/cards/ReviewCard'
import AttractionCard from '../components/cards/AttractionCard'
import PlaceMap from '../components/map/PlaceMap'

export default function PlaceDetailPage() {
  const { placeId } = useParams()
  const { details, photos, loading, error } = usePlaceDetails(placeId)
  const [activePhoto, setActivePhoto] = useState(0)

  const lat = details?.geometry?.location?.lat?.()
  const lng = details?.geometry?.location?.lng?.()

  const { attractions } = useNearbyAttractions(
    lat, lng, details?._mockAttractions ?? []
  )

  if (loading) return <Spinner fullPage label="Discovering this place…" />
  if (error || !details) return <ErrorMessage message={error ?? 'Place not found'} />

  const reviews = details.reviews ?? []
  const name = details.name
  const address = details.formatted_address
  const rating = details.rating
  const totalRatings = details.user_ratings_total
  const website = details.website
  const phone = details.formatted_phone_number
  const openingHours = details.opening_hours?.weekday_text
  const category = details._category ?? details.types?.[0]?.replace(/_/g, ' ') ?? 'Destination'
  const description = details._description
  const tagline = details._tagline

  return (
    <div className="min-h-screen pb-20">
      {/* ── Photo gallery hero ─────────────────────────────── */}
      <section className="relative h-[55vh] md:h-[65vh] overflow-hidden">
        {photos.length > 0 ? (
          <>
            <img
              key={activePhoto}
              src={photos[activePhoto]}
              alt={`${name} — photo ${activePhoto + 1}`}
              className="w-full h-full object-cover animate-fade-in"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-surface-900/20 to-transparent" />

            {/* Thumbnail strip — bottom right */}
            {photos.length > 1 && (
              <div className="absolute bottom-5 right-5 flex gap-2">
                {photos.slice(0, 4).map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePhoto(i)}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                      i === activePhoto
                        ? 'border-brand-purple shadow-lg shadow-brand-purple/40 scale-105'
                        : 'border-transparent opacity-60 hover:opacity-90 hover:scale-105'
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
                {photos.length > 4 && (
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-surface-700/80 flex items-center justify-center text-xs text-gray-300 font-semibold border-2 border-transparent">
                    +{photos.length - 4}
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full bg-surface-700 flex items-center justify-center">
            <span className="text-gray-500">No photos available</span>
          </div>
        )}

        {/* Back button */}
        <Link
          to="/"
          className="absolute top-5 left-5 flex items-center gap-2 px-4 py-2 rounded-full bg-surface-800/80 backdrop-blur-sm border border-white/10 text-gray-300 text-sm font-medium hover:text-white hover:bg-surface-800 transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </Link>

        {/* Photo count */}
        {photos.length > 0 && (
          <div className="absolute top-5 right-5 px-3 py-1.5 rounded-full bg-surface-800/80 backdrop-blur-sm border border-white/10 text-xs text-gray-300">
            {activePhoto + 1} / {photos.length}
          </div>
        )}
      </section>

      {/* ── Main content ────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-12 relative z-10">

        {/* Place header */}
        <div className="mb-8 animate-fade-up">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <Badge label={category} />
            {rating && (
              <div className="flex items-center gap-2">
                <StarRating rating={rating} size="lg" />
                <span className="text-white font-bold">{rating}</span>
                {totalRatings && (
                  <span className="text-gray-500 text-sm">({totalRatings.toLocaleString()} reviews)</span>
                )}
              </div>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-none mb-2">
            {name}
          </h1>
          {tagline && (
            <p className="gradient-text text-lg font-semibold mb-3">{tagline}</p>
          )}
          {address && (
            <p className="text-gray-400 flex items-center gap-1.5 text-sm">
              <svg className="w-4 h-4 text-brand-purple flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {address}
            </p>
          )}

          {/* Quick links */}
          <div className="flex flex-wrap gap-3 mt-4">
            {website && (
              <a href={website} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm py-2 px-4">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Website
              </a>
            )}
            {phone && (
              <a href={`tel:${phone}`} className="btn-secondary text-sm py-2 px-4">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {phone}
              </a>
            )}
            {lat && lng && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm py-2 px-4"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                </svg>
                Open in Maps
              </a>
            )}
          </div>
        </div>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Left column — info + reviews */}
          <div className="lg:col-span-3 space-y-10">

            {/* About */}
            {description && (
              <div className="animate-fade-up">
                <h2 className="section-title mb-4">About</h2>
                <p className="text-gray-300 leading-relaxed text-base">{description}</p>
              </div>
            )}

            {/* Opening hours */}
            {openingHours && openingHours.length > 0 && (
              <div className="animate-fade-up">
                <h2 className="section-title mb-4">Opening Hours</h2>
                <div className="card-glass p-5 space-y-2">
                  {openingHours.map((line, i) => {
                    const [day, ...rest] = line.split(': ')
                    return (
                      <div key={i} className="flex justify-between gap-4 text-sm">
                        <span className="text-gray-400 font-medium">{day}</span>
                        <span className="text-gray-300 text-right">{rest.join(': ') || '—'}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Reviews */}
            {reviews.length > 0 && (
              <div className="animate-fade-up">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="section-title">Top Reviews</h2>
                  {rating && (
                    <div className="flex items-center gap-2">
                      <StarRating rating={rating} size="lg" />
                      <span className="text-white font-bold text-lg">{rating}</span>
                    </div>
                  )}
                </div>
                <div className="space-y-4">
                  {reviews.slice(0, 5).map((rev, i) => (
                    <ReviewCard key={i} review={rev} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column — sticky map + attractions */}
          <div className="lg:col-span-2 space-y-8">
            {/* Map */}
            <div className="lg:sticky lg:top-20 space-y-6">
              <div className="h-72 sm:h-80 lg:h-96">
                <PlaceMap lat={lat} lng={lng} name={name} />
              </div>

              {/* Nearby attractions */}
              {attractions.length > 0 && (
                <div>
                  <h2 className="section-title mb-4">Things to Do Nearby</h2>
                  <div className="space-y-3">
                    {attractions.slice(0, 6).map((attr, i) => (
                      <AttractionCard key={i} attraction={attr} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
