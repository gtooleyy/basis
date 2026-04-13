import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isLanding = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(13,14,16,0.90)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : undefined,
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shadow-sm transition-opacity group-hover:opacity-75" style={{ background: '#8B7CF6' }}>
            <div className="w-3 h-3 rounded-full bg-white opacity-90" />
          </div>
          <span className="font-semibold text-zinc-100 tracking-tight text-[17px]">Basis</span>
        </Link>

        {isLanding && (
          <div className="hidden md:flex items-center gap-7 text-sm text-zinc-500 font-medium">
            <a href="#how-it-works" className="hover:text-zinc-200 transition-colors">How it works</a>
            <a href="#goals" className="hover:text-zinc-200 transition-colors">Goals</a>
            <a href="#preview" className="hover:text-zinc-200 transition-colors">Preview</a>
          </div>
        )}

        {isLanding ? (
          <Link
            to="/build"
            className="hidden sm:inline-flex items-center gap-1.5 text-zinc-900 bg-zinc-100 hover:bg-white text-sm font-semibold px-4 py-2 rounded-full transition-colors duration-150"
          >
            Get Early Access
          </Link>
        ) : (
          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-200 text-sm font-medium transition-colors"
          >
            ← Home
          </Link>
        )}
      </div>
    </nav>
  )
}
