import { useState, useEffect } from 'react'
import { loadGoogleMaps } from '../services/googlePlaces'
import { GOOGLE_MAPS_API_KEY } from '../config/maps'

// Module-level state so all hook instances share the same load status
let globalLoaded = false
let globalError = null
const listeners = new Set()

function notify() {
  listeners.forEach(fn => fn())
}

export function useGoogleMaps() {
  const [loaded, setLoaded] = useState(globalLoaded)
  const [error, setError] = useState(globalError)

  useEffect(() => {
    // If already loaded/errored, nothing to do
    if (globalLoaded || globalError) return

    // No key — skip network call
    if (!GOOGLE_MAPS_API_KEY) {
      globalError = 'NO_API_KEY'
      setError(globalError)
      notify()
      return
    }

    const update = () => {
      setLoaded(globalLoaded)
      setError(globalError)
    }
    listeners.add(update)

    loadGoogleMaps()
      .then(() => {
        globalLoaded = true
        notify()
      })
      .catch(err => {
        globalError = err?.message ?? 'LOAD_ERROR'
        notify()
      })

    return () => listeners.delete(update)
  }, [])

  return { loaded, error }
}
