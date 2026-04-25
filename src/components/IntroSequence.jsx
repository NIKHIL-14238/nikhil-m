import React, { useState, useEffect, useRef, useCallback } from 'react'
import './IntroSequence.css'

const TRANSMISSION_LINES = [
  { text: '// UPLINK ESTABLISHED...', delay: 300 },
  { text: '// DECRYPTING PERSONNEL FILE 7745-A...', delay: 900 },
  { text: '// IDENTITY CONFIRMED: GHOST-ACTUAL', delay: 1600 },
  { text: '// CLEARANCE LEVEL: ALPHA-9', delay: 2300 },
  { text: '// LOADING MISSION DOSSIER...', delay: 3000 },
]

export default function IntroSequence({ onComplete }) {
  const videoRef = useRef(null)
  const fallbackTimerRef = useRef(null)

  // phases: 'boot' | 'transmission' | 'prompt' | 'video' | 'fading'
  const [phase, setPhase] = useState('boot')
  const [visibleLines, setVisibleLines] = useState([])
  const [videoError, setVideoError] = useState(false)
  const [time, setTime] = useState('')

  // Live clock
  useEffect(() => {
    const tick = () => setTime(new Date().toTimeString().slice(0, 8))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  // Boot → transmission after tiny delay
  useEffect(() => {
    const t = setTimeout(() => setPhase('transmission'), 400)
    return () => clearTimeout(t)
  }, [])

  // Transmission text lines
  useEffect(() => {
    if (phase !== 'transmission') return
    const timers = TRANSMISSION_LINES.map((line, i) =>
      setTimeout(() => {
        setVisibleLines(prev => [...prev, line.text])
      }, line.delay)
    )
    // After all lines show, move to 'prompt' (click/tap to continue)
    const promptTimer = setTimeout(() => setPhase('prompt'), 3800)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(promptTimer)
    }
  }, [phase])

  const handleComplete = useCallback(() => {
    if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current)
    setPhase('fading')
    setTimeout(() => onComplete(), 900)
  }, [onComplete])

  // User clicks → start video
  const handleBegin = useCallback(() => {
    setPhase('video')
  }, [])

  // Once phase becomes 'video', attempt to play
  useEffect(() => {
    if (phase !== 'video') return
    const vid = videoRef.current

    // Safety fallback — if video never fires onEnded (missing file, error, etc.)
    fallbackTimerRef.current = setTimeout(() => {
      handleComplete()
    }, 12000)

    if (!vid) {
      // No video element at all — just run the fallback
      return
    }

    const tryPlay = async () => {
      try {
        vid.muted = false
vid.volume = 1
await vid.play()
      } catch (err) {
        // Play failed even after user gesture — skip to complete
        console.warn('Video play failed:', err)
        handleComplete()
      }
    }

    tryPlay()

    return () => {
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current)
    }
  }, [phase, handleComplete])

  const handleVideoEnded = () => handleComplete()
  const handleVideoError = () => {
    setVideoError(true)
    // No video file found — complete after showing fallback briefly
    fallbackTimerRef.current = setTimeout(() => handleComplete(), 3000)
  }

  const isFading = phase === 'fading'

  return (
    <div className={`intro-overlay ${isFading ? 'fading' : ''}`}>
      <div className="intro-scanlines" />

      {/* Corner brackets */}
      <div className="corner tl" /><div className="corner tr" />
      <div className="corner bl" /><div className="corner br" />

      {/* Top bar */}
      <div className="intro-topbar">
        <span className="mono">TASK FORCE // GHOST-ACTUAL</span>
        <span className="mono blink">■ LIVE FEED</span>
      </div>

      {/* ── TRANSMISSION + PROMPT phases ── */}
      {(phase === 'transmission' || phase === 'prompt' || phase === 'boot') && (
        <div className="transmission-container">
          <div className="transmission-header">
            <div className="radar-container">
              <div className="radar-ring" />
              <div className="radar-sweep" />
              <div className="radar-dot" />
            </div>
            <div>
              <div className="mono small dim">INCOMING TRANSMISSION</div>
              <div className="mono large amber">TARGET ACQUIRED</div>
            </div>
          </div>

          <div className="transmission-lines">
            {visibleLines.map((line, i) => (
              <div key={i} className="transmission-line mono">
                <span className="amber">{'>'}</span> {line}
              </div>
            ))}
            {phase === 'transmission' && (
              <div className="cursor-blink mono amber">_</div>
            )}
          </div>

          {/* Click-to-begin button — appears after all lines */}
          {phase === 'prompt' && (
            <button className="begin-btn" onClick={handleBegin}>
              <span className="begin-icon amber">▶</span>
              <span className="mono">INITIATE SEQUENCE</span>
            </button>
          )}
        </div>
      )}

      {/* ── VIDEO phase ── */}
      {phase === 'video' && (
        <div className="video-container">
          {/* HUD overlays */}
          <div className="video-hud-tl mono small">LAT 28.6139 | LON 77.2090 | {time} ZULU</div>
          <div className="video-hud-tr mono small amber blink">REC ●</div>
          <div className="video-hud-bl mono small">PERSONNEL FILE — 7745-A</div>
          <div className="video-hud-br mono small amber">CODENAME: GHOST-ACTUAL</div>
          <div className="crosshair-center"><div className="crosshair" /></div>

          {/* Skip button */}
          <button className="skip-btn mono small" onClick={handleComplete}>
            SKIP ▶▶
          </button>

          {/* Fallback visual shown when video missing/errored */}
          {videoError ? (
            <div className="video-fallback">
              <div className="fallback-title">
                <div className="mono small amber" style={{ marginBottom: 16 }}>// DOSSIER LOADING...</div>
                <div className="fallback-name">GHOST</div>
                <div className="fallback-name amber">ACTUAL</div>
                <div className="mono small dim" style={{ marginTop: 16 }}>SENIOR SOFTWARE OPERATOR</div>
              </div>
            </div>
          ) : (
            <>
              {/*
                ══════════════════════════════════════════
                Place your 8-second clip at:
                  public/videos/intro-clip.mp4
                ══════════════════════════════════════════
              */}
              <video
                ref={videoRef}
                className="intro-video"
                src="/videos/intro-clip.mp4"
                playsInline
                preload="auto"
                onEnded={handleVideoEnded}
                onError={handleVideoError}
              />
              {/* Dark background behind video while it loads */}
              <div className="video-bg-fallback" />
            </>
          )}
        </div>
      )}

      {/* Bottom bar */}
      <div className="intro-bottombar">
        <span className="mono small dim">98.2% INTEGRITY</span>
        <div className="progress-bar">
          <div className={`progress-fill ${phase === 'video' ? 'filling' : ''}`} />
        </div>
        <span className="mono small dim">ALPHA-9 CLEARANCE</span>
      </div>
    </div>
  )
}