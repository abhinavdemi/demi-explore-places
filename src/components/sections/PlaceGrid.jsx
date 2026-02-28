import { useState, useMemo } from 'react'
import { featuredPlaces, CATEGORIES } from '../../data/featuredPlaces'
import PlaceCard from '../cards/PlaceCard'

export default function PlaceGrid() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? featuredPlaces
        : featuredPlaces.filter(p => p.category === activeCategory),
    [activeCategory]
  )

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
      {/* Section header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="section-title">
            Popular <span className="gradient-text">Destinations</span>
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            {filtered.length} curated destination{filtered.length !== 1 ? 's' : ''} · Updated daily
          </p>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={activeCategory === cat ? 'filter-pill-active' : 'filter-pill'}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((place, i) => (
          <PlaceCard key={place.id} place={place} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No destinations in this category yet.
        </div>
      )}
    </section>
  )
}
