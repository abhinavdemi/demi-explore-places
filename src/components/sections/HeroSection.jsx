import SearchBar from '../search/SearchBar'

const STATS = [
  { value: '195+', label: 'Countries' },
  { value: '10K+', label: 'Destinations' },
  { value: '50M+', label: 'Travellers' },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-surface-900">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 80% 60% at 20% 40%, rgba(124, 58, 237, 0.35) 0%, transparent 60%),
              radial-gradient(ellipse 60% 80% at 80% 60%, rgba(236, 72, 153, 0.25) 0%, transparent 60%),
              radial-gradient(ellipse 50% 50% at 50% 80%, rgba(6, 182, 212, 0.15) 0%, transparent 60%)
            `,
          }}
        />
        {/* Floating orbs */}
        <div
          className="absolute w-72 h-72 rounded-full opacity-10 blur-3xl animate-pulse-slow"
          style={{ backgroundImage: 'linear-gradient(135deg, #7C3AED, #EC4899)', top: '15%', left: '10%' }}
        />
        <div
          className="absolute w-56 h-56 rounded-full opacity-10 blur-3xl animate-pulse-slow"
          style={{ backgroundImage: 'linear-gradient(135deg, #3B82F6, #06B6D4)', bottom: '20%', right: '15%', animationDelay: '1.5s' }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Pill badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-purple/10 border border-brand-purple/30 text-brand-purple text-sm font-medium mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
          Discover Your Next Adventure
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-none tracking-tight mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          Explore the World's
          <br />
          <span className="gradient-text">Most Beautiful</span>
          <br />
          Places
        </h1>

        {/* Sub-headline */}
        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          From iconic cities to hidden natural wonders — discover top reviews, stunning photos, and curated attraction lists.
        </p>

        {/* Search bar */}
        <div className="max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <SearchBar />
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 sm:gap-16 animate-fade-up" style={{ animationDelay: '0.4s' }}>
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold gradient-text">{value}</div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface-900 to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce opacity-40">
        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
