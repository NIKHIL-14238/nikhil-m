import React, { useEffect, useState } from 'react'
import './Hero.css'

const STATS = [
  { value: '08', label: 'YEARS DEPLOYED' },
  { value: '142', label: 'MISSIONS' },
  { value: '27', label: 'STACK ROUNDS' },
  { value: 'ACTIVE', label: 'STATUS' },
]

const FILE_ENTRIES = [
  { key: 'CODENAME', value: 'GHOST-ACTUAL' },
  { key: 'RANK', value: 'Lead Engineer / O-5' },
  { key: 'SPECIALIZATION', value: 'Full-Stack · Realtime · Edge' },
  { key: 'LANGUAGES', value: 'JS · Python · C++ · Java' },
  { key: 'LAST SEEN', value: 'Pacific Theater' },
  { key: 'CLEARANCE', value: 'ALPHA-9' },
]

function TypedText({ text, speed = 40, delay = 0 }) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    let i = 0
    const timer = setTimeout(() => {
      const id = setInterval(() => {
        setDisplayed(text.slice(0, ++i))
        if (i >= text.length) clearInterval(id)
      }, speed)
      return () => clearInterval(id)
    }, delay)
    return () => clearTimeout(timer)
  }, [text, speed, delay])

  return <span>{displayed}<span className="cursor-inline amber">_</span></span>
}

export default function Hero() {
  const [coords, setCoords] = useState({ lat: '28.6139', lon: '77.2090' })
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => setTime(new Date().toTimeString().slice(0,8))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="hero" className="hero-section">
      {/* Grid background */}
      <div className="hero-grid" />

      {/* Corner brackets */}
      <div className="hero-corner tl" />
      <div className="hero-corner tr" />
      <div className="hero-corner bl" />
      <div className="hero-corner br" />

      {/* Stats bar */}
      <div className="hero-stats">
        {STATS.map((s, i) => (
          <div key={i} className="stat-item">
            <div className={`stat-value ${i === 3 ? 'active-status' : ''}`}>{s.value}</div>
            <div className="stat-label mono small dim">{s.label}</div>
          </div>
        ))}
        <div className="crosshair-icon">
          <div className="ch-h" /><div className="ch-v" />
          <div className="ch-ring" />
        </div>
      </div>

      <div className="hero-main">
        <div className="hero-left">
          <div className="classified-tag mono small">■ CLASSIFIED // EYES ONLY // CODENAME</div>
          <h1 className="hero-title">
            <span className="hero-name-1">MANISI</span>
            <span className="hero-name-2 amber">NIKHIL</span>
          </h1>
          <p className="hero-bio">
            Senior software operator. Specializing in full-stack infiltration,
            real-time systems, and high-stakes deployments. Two years in the field.
          </p>
          <div className="hero-cta-row">
            <a href="#projects" className="btn-primary">
              <span>VIEW MISSIONS</span>
            </a>
            <a href="#contact" className="btn-secondary">
              <span>OPEN COMMS</span>
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="personnel-file">
            <div className="pf-header">
              <span className="mono small amber">● PERSONNEL FILE — 7745-A</span>
              <span className="mono small dim blink">REC ●</span>
            </div>
            {FILE_ENTRIES.map((entry, i) => (
              <div key={i} className="pf-row">
                <span className="pf-key mono small dim">{entry.key}</span>
                <span className={`pf-value mono small ${entry.key === 'CLEARANCE' || entry.key === 'CODENAME' ? 'amber' : ''}`}>
                  {entry.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom HUD bar */}
      <div className="hero-hud-bar mono small">
        <span>LAT {coords.lat}</span>
        <span>|</span>
        <span>LON {coords.lon}</span>
        <span>|</span>
        <span className="amber">{time} ZULU</span>
        <div className="spacer" />
        <span className="green">98.2%</span>
      </div>
    </section>
  )
}
