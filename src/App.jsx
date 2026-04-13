import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Build from './pages/Build'
import Results from './pages/Results'

export default function App() {
  return (
    <div className="min-h-screen font-sans antialiased">
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/build" element={<Build />} />
        <Route path="/results" element={<Results />} />
      </Routes>
    </div>
  )
}
