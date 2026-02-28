import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import PlaceDetailPage from './pages/PlaceDetailPage'

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold gradient-text mb-4">404</h1>
      <p className="text-gray-400 text-lg mb-8">This destination doesn't exist yet.</p>
      <a href="/" className="btn-primary">Back to Explore</a>
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-900">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/place/:placeId" element={<PlaceDetailPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
