import { useState, useEffect } from 'react'
import { useGoogleMaps } from './useGoogleMaps'
import { getPlaceDetails, getPhotoUrl } from '../services/googlePlaces'
import { getPlaceById } from '../data/featuredPlaces'

export function usePlaceDetails(placeId) {
  const { loaded, error: mapsError } = useGoogleMaps()
  const [details, setDetails] = useState(null)
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!placeId) return
    setLoading(true)
    setError(null)
    setDetails(null)
    setPhotos([])

    // No API key or load failed — fall back to static data
    if (mapsError) {
      const staticPlace = getPlaceById(placeId)
      if (staticPlace) {
        setDetails(buildStaticDetails(staticPlace))
        setPhotos([staticPlace.heroImage, ...(staticPlace.thumbnails ?? [])])
      } else {
        setError('Place not found')
      }
      setLoading(false)
      return
    }

    // Wait for Maps to load
    if (!loaded) return

    getPlaceDetails(placeId)
      .then(place => {
        // Resolve photo URLs
        const photoUrls = (place.photos ?? [])
          .slice(0, 10)
          .map(p => getPhotoUrl(p, 1200))
          .filter(Boolean)

        // Merge live data with static fallback images if needed
        const staticFallback = getPlaceById(placeId)
        const mergedPhotos = photoUrls.length
          ? photoUrls
          : [staticFallback?.heroImage, ...(staticFallback?.thumbnails ?? [])].filter(Boolean)

        setDetails(place)
        setPhotos(mergedPhotos)
      })
      .catch(() => {
        // API error — fall back to static data
        const staticPlace = getPlaceById(placeId)
        if (staticPlace) {
          setDetails(buildStaticDetails(staticPlace))
          setPhotos([staticPlace.heroImage, ...(staticPlace.thumbnails ?? [])])
        } else {
          setError('Failed to load place details')
        }
      })
      .finally(() => setLoading(false))
  }, [placeId, loaded, mapsError])

  return { details, photos, loading, error }
}

function buildStaticDetails(place) {
  return {
    name: place.name,
    formatted_address: `${place.country}`,
    rating: place.rating,
    user_ratings_total: place.mockReviews?.length ?? 0,
    reviews: place.mockReviews?.map(r => ({
      author_name: r.author,
      rating: r.rating,
      text: r.text,
      profile_photo_url: null,
      initials: r.avatar,
    })) ?? [],
    geometry: { location: { lat: () => place.lat, lng: () => place.lng } },
    opening_hours: null,
    website: null,
    formatted_phone_number: null,
    types: [place.category?.toLowerCase()],
    // Static extras
    _static: true,
    _description: place.description,
    _tagline: place.tagline,
    _mockAttractions: place.mockAttractions,
    _category: place.category,
    _country: place.country,
  }
}
