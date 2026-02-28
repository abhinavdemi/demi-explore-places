import { useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGoogleMaps } from '../../hooks/useGoogleMaps'
import { initAutocomplete } from '../../services/googlePlaces'

export default function SearchBar({ placeholder = 'Search cities, landmarks, islands…', className = '' }) {
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const { loaded } = useGoogleMaps()

  useEffect(() => {
    if (!loaded || !inputRef.current) return
    const ac = initAutocomplete(inputRef.current)
    if (!ac) return
    const listener = ac.addListener('place_changed', () => {
      const place = ac.getPlace()
      if (place?.place_id) navigate(`/place/${place.place_id}`)
    })
    return () => window.google?.maps?.event?.removeListener(listener)
  }, [loaded, navigate])

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none z-10">
        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        ref={inputRef}
        type="text"
        placeholder={placeholder}
        className="w-full bg-surface-800/90 backdrop-blur-md border border-white/20 rounded-2xl pl-12 pr-5 py-4 text-white placeholder-gray-400 outline-none text-base
                   focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/30 shadow-2xl shadow-black/40
                   transition-all duration-200"
      />
      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
        <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-500">
          ⌘K
        </kbd>
      </div>
    </div>
  )
}
