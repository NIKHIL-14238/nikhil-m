import React, { useState, useRef } from 'react'
import './Cinematic.css'

export default function Cinematic() {
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const videoRef = useRef(null)

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play()
      setPlaying(true)
    }
  }

  const handleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted
      setMuted(!muted)
    }
  }

  const handleEnded = () => setPlaying(false)

  return (
    <section id="cinematic" className="cinematic-section">
      <div className="container">
        <div className="cinematic-header">
          <div className="section-label">// CLASSIFIED TRANSMISSION</div>
          <h2 className="section-title">
            🎥 FULL <span className="amber">CINEMATIC</span>
          </h2>
          <p className="cinematic-desc mono small dim">
            EYES ONLY // CLEARANCE ALPHA-9 REQUIRED // 40-SECOND DOSSIER BRIEF
          </p>
        </div>

        <div className="cinematic-player">
          {/* HUD corners */}
          <div className="cin-corner tl" />
          <div className="cin-corner tr" />
          <div className="cin-corner bl" />
          <div className="cin-corner br" />

          {/* 
            ══════════════════════════════════════════════
            FULL VIDEO PLACEMENT:
            Place your 40-second cinematic at:
              public/videos/full-cinematic.mp4
            ══════════════════════════════════════════════
          */}
          <video
            ref={videoRef}
            className="cin-video"
            src="/videos/full-cinematic.mp4"
            onEnded={handleEnded}
            playsInline
          />

          {/* Overlay when not playing */}
          {!playing && (
            <div className="cin-overlay">
              <div className="cin-overlay-content">
                <div className="cin-label mono small dim">// INCOMING TRANSMISSION</div>
                <div className="cin-title">GHOST-ACTUAL</div>
                <div className="cin-subtitle mono small amber">FULL 40-SEC DOSSIER</div>
                <button className="play-btn" onClick={handlePlay}>
                  <span className="play-icon">▶</span>
                  <span>INITIATE PLAYBACK</span>
                </button>
                <div className="cin-warning mono small dim">⚠ CLASSIFIED MATERIAL — AUTHORIZED PERSONNEL ONLY</div>
              </div>

              {/* Decorative scan line on overlay */}
              <div className="cin-scan" />
            </div>
          )}

          {/* Controls when playing */}
          {playing && (
            <div className="cin-controls">
              <span className="mono small amber blink">● REC</span>
              <button className="ctrl-btn mono small" onClick={handleMute}>
                {muted ? '🔇 UNMUTE' : '🔊 MUTE'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
