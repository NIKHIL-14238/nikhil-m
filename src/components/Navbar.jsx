import React, { useState, useEffect } from 'react'
import './Navbar.css'

const NAV_ITEMS = [
  { label: '01 DOSSIER', href: '#hero' },
  { label: '02 LOADOUT', href: '#skills' },
  { label: '03 MISSIONS', href: '#projects' },
  { label: '04 COMMS', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const tick = () => setTime(new Date().toTimeString().slice(0,8))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#hero" className="nav-logo">
          <span className="logo-box">XO</span>
          <div>
            <div className="mono small dim">TASK FORCE</div>
            <div className="logo-name">GHOST-ACTUAL</div>
          </div>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.map(item => (
            <li key={item.label}>
              <a href={item.href} className="nav-link mono">{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-status">
          <span className="status-dot" />
          <span className="mono small">UPLINK · {time}</span>
        </div>

        <button className="mobile-toggle mono" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? '✕' : '≡'}
        </button>
      </div>

      {mobileOpen && (
        <div className="mobile-menu">
          {NAV_ITEMS.map(item => (
            <a key={item.label} href={item.href} className="mobile-link mono" onClick={() => setMobileOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
