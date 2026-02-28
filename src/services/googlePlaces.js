import { GOOGLE_MAPS_API_KEY, MAPS_LIBRARIES, MAPS_VERSION } from '../config/maps'
import { Loader } from '@googlemaps/js-api-loader'

let loaderInstance = null
let loadPromise = null

export function getMapsLoader() {
  if (!loaderInstance) {
    loaderInstance = new Loader({
      apiKey: GOOGLE_MAPS_API_KEY,
      version: MAPS_VERSION,
      libraries: MAPS_LIBRARIES,
    })
  }
  return loaderInstance
}

export function loadGoogleMaps() {
  if (loadPromise) return loadPromise
  loadPromise = getMapsLoader().load()
  return loadPromise
}

// Fetch full place details (name, photos, reviews, geometry, opening_hours, etc.)
export function getPlaceDetails(placeId) {
  return new Promise((resolve, reject) => {
    const service = new window.google.maps.places.PlacesService(
      document.createElement('div')
    )
    service.getDetails(
      {
        placeId,
        fields: [
          'place_id', 'name', 'formatted_address', 'formatted_phone_number',
          'geometry', 'photos', 'rating', 'user_ratings_total', 'reviews',
          'opening_hours', 'website', 'types', 'url',
        ],
      },
      (place, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK) {
          resolve(place)
        } else {
          reject(new Error(`PlacesService.getDetails failed: ${status}`))
        }
      }
    )
  })
}

// Get a photo URL from a Google Places photo reference
export function getPhotoUrl(photoRef, maxWidth = 1200) {
  if (!photoRef || typeof photoRef.getUrl !== 'function') return null
  return photoRef.getUrl({ maxWidth })
}

// Search for nearby tourist attractions around a lat/lng
export function getNearbyAttractions(lat, lng, radius = 5000) {
  return new Promise((resolve) => {
    const map = new window.google.maps.Map(document.createElement('div'))
    const service = new window.google.maps.places.PlacesService(map)
    service.nearbySearch(
      {
        location: { lat, lng },
        radius,
        type: 'tourist_attraction',
        rankBy: window.google.maps.places.RankBy.PROMINENCE,
      },
      (results, status) => {
        if (
          status === window.google.maps.places.PlacesServiceStatus.OK &&
          results
        ) {
          resolve(results.slice(0, 8))
        } else {
          resolve([])
        }
      }
    )
  })
}

// Attach Google Places Autocomplete to an input element.
// Returns the autocomplete instance so the caller can add event listeners.
export function initAutocomplete(inputEl) {
  if (!inputEl || !window.google?.maps?.places) return null
  return new window.google.maps.places.Autocomplete(inputEl, {
    types: ['(cities)', 'natural_feature', 'tourist_attraction'],
    fields: ['place_id', 'name', 'geometry', 'photos', 'types'],
  })
}
