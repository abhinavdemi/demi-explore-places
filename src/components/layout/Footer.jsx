import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface-800/50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ backgroundImage: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)' }}>
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
            </svg>
          </div>
          <span className="font-semibold text-white">
            Explore<span className="gradient-text">Places</span>
          </span>
        </div>
        <p className="text-gray-500 text-sm text-center">
          Discover the world's most remarkable destinations — cities, nature, history, and beaches.
        </p>
        <p className="text-gray-600 text-xs">
          Powered by Google Maps · © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
