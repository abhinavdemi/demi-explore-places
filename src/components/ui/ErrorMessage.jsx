import { Link } from 'react-router-dom'

export default function ErrorMessage({ message = 'Something went wrong.', showHome = true }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4 gap-5">
      <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
        <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
      </div>
      <div>
        <h3 className="text-white font-semibold text-lg mb-1">Oops!</h3>
        <p className="text-gray-400 text-sm max-w-sm">{message}</p>
      </div>
      {showHome && (
        <Link to="/" className="btn-secondary text-sm">
          ← Back to Explore
        </Link>
      )}
    </div>
  )
}
