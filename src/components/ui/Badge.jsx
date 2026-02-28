const CATEGORY_COLORS = {
  Cities:     'bg-brand-blue/20 text-blue-300 border-brand-blue/30',
  Nature:     'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  Historical: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  Beaches:    'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  Landmark:   'bg-brand-purple/20 text-purple-300 border-brand-purple/30',
  Museum:     'bg-pink-500/20 text-pink-300 border-pink-500/30',
}

export default function Badge({ label, className = '' }) {
  const color = CATEGORY_COLORS[label] ?? 'bg-white/10 text-gray-300 border-white/20'
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${color} ${className}`}
    >
      {label}
    </span>
  )
}
