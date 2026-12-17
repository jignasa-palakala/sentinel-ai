import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { user } = useAuth()

  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="SENTINEL AI home">
        <span className="brand-mark">S</span>
        <span>SENTINEL <b>AI</b></span>
      </Link>
      <button className="nav-toggle" type="button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        <a href="/#platform" onClick={() => setOpen(false)}>Platform</a>
        <a href="/#how-it-works" onClick={() => setOpen(false)}>How It Works</a>
        <a href="/#about" onClick={() => setOpen(false)}>About</a>
        {user ? (
          <Link className="button button-small" to="/dashboard">Open workspace</Link>
        ) : (
          <>
            {location.pathname !== '/login' && <Link className="nav-login" to="/login">Login</Link>}
            <Link className="button button-small" to="/register">Get Started</Link>
          </>
        )}
      </nav>
    </header>
  )
}
