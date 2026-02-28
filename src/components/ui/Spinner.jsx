export default function Spinner({ label = 'Loading…', fullPage = false }) {
  const wrapper = fullPage
    ? 'min-h-screen flex flex-col items-center justify-center gap-4'
    : 'flex flex-col items-center justify-center gap-4 py-20'

  return (
    <div className={wrapper} role="status" aria-label={label}>
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-white/10" />
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent animate-spin"
          style={{ borderTopColor: '#7C3AED', borderRightColor: '#EC4899' }}
        />
      </div>
      <p className="text-gray-400 text-sm animate-pulse">{label}</p>
    </div>
  )
}
