import { useState, useEffect } from 'react'
import { useGoogleMaps } from './useGoogleMaps'
import { getNearbyAttractions, getPhotoUrl } from '../services/googlePlaces'

export function useNearbyAttractions(lat, lng, staticFallback = []) {
  const { loaded, error: mapsError } = useGoogleMaps()
  const [attractions, setAttractions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (lat == null || lng == null) return

    if (mapsError || !loaded) {
      setAttractions(staticFallback)
      setLoading(false)
      return
    }

    setLoading(true)
    getNearbyAttractions(lat, lng)
      .then(results => {
        const mapped = results.map(r => ({
          name: r.name,
          type: r.types?.[0]?.replace(/_/g, ' ') ?? 'Attraction',
          placeId: r.place_id,
          image: r.photos?.[0] ? getPhotoUrl(r.photos[0], 400) : null,
          rating: r.rating,
        }))
        setAttractions(mapped.length ? mapped : staticFallback)
      })
      .catch(() => setAttractions(staticFallback))
      .finally(() => setLoading(false))
  }, [lat, lng, loaded, mapsError])

  return { attractions, loading }
}
