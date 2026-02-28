import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useGoogleMaps } from '../../hooks/useGoogleMaps'
import { initAutocomplete } from '../../services/googlePlaces'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const { loaded } = useGoogleMaps()

  // Solid background once user scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Attach autocomplete to mobile menu search input
  useEffect(() => {
    if (!loaded || !menuOpen || !inputRef.current) return
    const ac = initAutocomplete(inputRef.current)
    if (!ac) return
    const listener = ac.addListener('place_changed', () => {
      const place = ac.getPlace()
      if (place?.place_id) {
        setMenuOpen(false)
        navigate(`/place/${place.place_id}`)
      }
    })
    return () => window.google?.maps?.event?.removeListener(listener)
  }, [loaded, menuOpen, navigate])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'bg-surface-800/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/30'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundImage: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)' }}>
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
              </svg>
            </div>
            <span className="font-bold text-lg tracking-tight">
              Explore<span className="gradient-text">Places</span>
            </span>
          </Link>

          {/* Desktop search — shown md+ */}
          <div className="hidden md:flex flex-1 max-w-md">
            <NavSearchInput />
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <Link to="/" className="hidden md:block text-gray-400 hover:text-white transition-colors text-sm font-medium px-3 py-1.5">
              Explore
            </Link>
            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(v => !v)}
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Toggle menu"
            >
              {menuOpen
                ? <XIcon />
                : <MenuIcon />
              }
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/10 bg-surface-800/98 px-4 py-4 flex flex-col gap-3">
            <input
              ref={inputRef}
              type="text"
              placeholder="Search cities or landmarks…"
              className="input-dark"
            />
            <Link
              to="/"
              className="text-gray-300 hover:text-white py-2 text-sm font-medium transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          </div>
        )}
      </header>

      {/* Spacer so content doesn't hide behind fixed navbar */}
      <div className="h-16" />
    </>
  )
}

// Desktop search bar (inline, in nav)
function NavSearchInput() {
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
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
        <SearchIcon className="w-4 h-4 text-gray-400" />
      </div>
      <input
        ref={inputRef}
        type="text"
        placeholder="Search cities or landmarks…"
        className="w-full bg-surface-700/80 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-400 outline-none focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20 transition-all duration-200"
      />
    </div>
  )
}

function SearchIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}
