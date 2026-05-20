import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useQuote } from '../App'
import { useNavbarScroll } from '../hooks/useScrollAnimation'
import { useSettings } from '../context/SettingsContext'
import { Icon } from './Icons'
import { NAV_ITEMS } from '../data/constants'

export default function Navbar() {
  const { openQuote }  = useQuote()
  const scrolled       = useNavbarScroll(20)
  const [menuOpen, setMenuOpen] = useState(false)
  const location       = useLocation()
  const { settings }   = useSettings()

  const phone     = settings?.raw?.contact_phone1 || '+254 700 000 000'
  const brandName = settings?.brandName           || 'SAMCY'
  const whatsapp  = settings?.whatsappNumber      || '254789668042'

  useEffect(() => { setMenuOpen(false) }, [location.pathname])
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <header>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">

          {/* ── Logo ── */}
          <NavLink to="/" className="nav-logo">
            <div className="nav-logo-icon">
              {brandName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 17, color: '#0D2B1A', lineHeight: 1.1 }}>
                {brandName.split(' ')[0].toUpperCase()}
              </div>
              <div style={{ fontSize: 10, color: '#2E7D52', fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase' }}>
                Insurance
              </div>
            </div>
          </NavLink>

          {/* ── Desktop nav links ── */}
          <div className="nav-links">
            {NAV_ITEMS.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* ── Desktop right ── */}
          <div className="nav-right">
            <a
              href={`tel:${phone.replace(/\s/g, '')}`}
              className="nav-phone"
              style={{ alignItems: 'center', gap: 7 }}
            >
              <Icon name="phone" size={15} color="#2E7D52" strokeWidth={2} />
              {phone}
            </a>
            <button className="btn btn-primary btn-sm" onClick={() => openQuote()}>
              Get a Quote
            </button>
          </div>

          {/* ── Hamburger ── */}
          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className="ham-line" />
            <span className="ham-line" />
            <span className="ham-line" />
          </button>
        </div>

        {/* ── Mobile menu ── */}
        <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
          <div className="mobile-menu-inner">
            {NAV_ITEMS.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <div className="mobile-menu-footer">
              <a href={`tel:${phone.replace(/\s/g, '')}`} className="mobile-phone">
                <Icon name="phone" size={17} color="#1B5E3B" strokeWidth={2} />
                {phone}
              </a>
              <button className="btn btn-primary btn-full" onClick={() => { openQuote(); setMenuOpen(false) }}>
                Get a Free Quote
              </button>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '13px 16px', background: '#25D366', borderRadius: 8, color: '#fff', fontWeight: 600, fontSize: 15, textDecoration: 'none', minHeight: 48 }}
              >
                <Icon name="whatsapp" size={18} color="#fff" strokeWidth={2} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div onClick={() => setMenuOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(13,61,37,0.4)', backdropFilter: 'blur(2px)', animation: 'fadeIn .2s ease' }} />
      )}
    </header>
  )
}
