import { useEffect, useRef } from 'react'
import { useGoogleMaps } from '../../hooks/useGoogleMaps'
import { DARK_MAP_STYLES } from '../../config/maps'
import Spinner from '../ui/Spinner'

export default function PlaceMap({ lat, lng, name }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const { loaded, error } = useGoogleMaps()

  useEffect(() => {
    if (!loaded || !mapRef.current || !lat || !lng) return

    const center = { lat, lng }

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = new window.google.maps.Map(mapRef.current, {
        center,
        zoom: 13,
        styles: DARK_MAP_STYLES,
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
        gestureHandling: 'cooperative',
      })

      // Custom marker with gradient colour
      new window.google.maps.Marker({
        position: center,
        map: mapInstanceRef.current,
        title: name,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 12,
          fillColor: '#7C3AED',
          fillOpacity: 1,
          strokeColor: '#EC4899',
          strokeWeight: 3,
        },
      })
    } else {
      mapInstanceRef.current.setCenter(center)
    }
  }, [loaded, lat, lng, name])

  if (error) {
    return (
      <div className="h-full rounded-2xl overflow-hidden bg-surface-700 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <div className="w-12 h-12 rounded-full bg-surface-600 flex items-center justify-center">
          <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
          </svg>
        </div>
        <div>
          <p className="text-gray-400 text-sm font-medium">Map unavailable</p>
          <p className="text-gray-600 text-xs mt-1">Add a Google Maps API key to enable maps</p>
        </div>
        {lat && lng && (
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-purple text-xs font-semibold hover:text-brand-pink transition-colors"
          >
            Open in Google Maps →
          </a>
        )}
      </div>
    )
  }

  if (!loaded) {
    return (
      <div className="h-full rounded-2xl overflow-hidden bg-surface-700 flex items-center justify-center">
        <Spinner label="Loading map…" />
      </div>
    )
  }

  return (
    <div className="h-full rounded-2xl overflow-hidden shadow-xl shadow-black/30">
      <div ref={mapRef} className="w-full h-full" />
    </div>
  )
}
