import React, { useState } from 'react'
import './Contact.css'

const SOCIAL_LINKS = [
  { label: 'LINKEDIN', href: 'https://linkedin.com/in/manisinikhil', icon: 'in' },
  { label: 'GITHUB', href: 'https://github.com/manisinikhil', icon: 'gh' },
  { label: 'PORTFOLIO', href: '#', icon: 'pf' },
  { label: 'TWITTER / X', href: 'https://twitter.com/manisinikhil', icon: 'x' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    const { name, email, subject, message } = form
    const mailBody = `Name: ${name}%0AFrom: ${email}%0A%0AMessage:%0A${encodeURIComponent(message)}`
    const mailSubject = encodeURIComponent(subject || `[Portfolio Contact] Message from ${name}`)
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=manisinikhil@gmail.com&su=${mailSubject}&body=${mailBody}`
    window.open(gmailUrl, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <div className="section-label">// OPEN CHANNEL</div>
          <h2 className="section-title">ESTABLISH<br /><span className="amber">CONTACT</span></h2>
        </div>

        <div className="contact-grid">
          {/* Left — info */}
          <div className="contact-info">
            <div className="contact-tagline mono small dim">
              // TRANSMISSION ALWAYS OPEN — RESPONSE GUARANTEED WITHIN 24H
            </div>

            <div className="contact-details">
              <div className="contact-detail-row">
                <span className="amber mono small">◆ EMAIL</span>
                <a href="mailto:manisinikhil@gmail.com" className="contact-link mono small">
                  manisinikhil@gmail.com
                </a>
              </div>
              <div className="contact-detail-row">
                <span className="amber mono small">◆ PHONE</span>
                <a href="tel:+919685439989" className="contact-link mono small">
                  +91-9685439989
                </a>
              </div>
              <div className="contact-detail-row">
                <span className="amber mono small">◆ STATUS</span>
                <span className="green mono small">● AVAILABLE FOR MISSIONS</span>
              </div>
            </div>

            {/* Social links */}
            <div className="social-links">
              <div className="mono small dim" style={{ marginBottom: '16px' }}>// UPLINK CHANNELS</div>
              <div className="social-grid">
                {SOCIAL_LINKS.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noreferrer" className="social-btn">
                    <span className="social-icon mono">{s.icon.toUpperCase()}</span>
                    <span className="mono small">{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="contact-achievements">
              <div className="mono small dim" style={{ marginBottom: '16px' }}>// COMMENDATIONS</div>
              {[
                '🏆 Top 10 — Supernova Hackathon (4,600+ registrations)',
                '🎖 NDA Qualified — NDA-149, NDA-151',
                '⚡ 100xDevs Cohort 2.0 Alumni',
                '🥈 2nd Prize — Dahaad Rubaroo Competition',
              ].map((a, i) => (
                <div key={i} className="achievement-line mono small dim">
                  <span className="amber">▸</span> {a}
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="contact-form-wrap">
            <div className="form-header">
              <span className="mono small amber">● COMPOSE TRANSMISSION</span>
              <span className="mono small dim blink">SECURE CHANNEL</span>
            </div>

            {sent ? (
              <div className="form-sent">
                <div className="sent-icon">✓</div>
                <div className="mono amber">TRANSMISSION ROUTED</div>
                <div className="mono small dim">Your message is being sent via Gmail...</div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-field">
                    <label className="mono small dim">// CALLSIGN (NAME)</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="form-input mono"
                      placeholder="Your name..."
                    />
                  </div>
                  <div className="form-field">
                    <label className="mono small dim">// RETURN FREQUENCY (EMAIL)</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="form-input mono"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label className="mono small dim">// MISSION OBJECTIVE (SUBJECT)</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="form-input mono"
                    placeholder="What's the mission?"
                  />
                </div>
                <div className="form-field">
                  <label className="mono small dim">// FULL BRIEFING (MESSAGE)</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="form-input form-textarea mono"
                    placeholder="Full mission brief..."
                  />
                </div>
                <button type="submit" className="form-submit">
                  <span className="amber">▶</span>
                  <span>SEND TRANSMISSION</span>
                </button>
                <div className="form-note mono small dim">
                  ⓘ Opens Gmail — your message will be pre-filled and ready to send.
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
