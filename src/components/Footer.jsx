import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-left">
            <div className="footer-logo">
              <span className="logo-box-sm">XO</span>
              <div>
                <div className="mono small dim">TASK FORCE</div>
                <div className="footer-name">GHOST-ACTUAL</div>
              </div>
            </div>
            <p className="footer-bio mono small dim">
              Manisi Nikhil // Full-Stack Engineer // SRMIST '27<br />
              Deploying solutions at scale. Always mission-ready.
            </p>
          </div>

          <div className="footer-right mono small dim">
            <div>// UPLINK ACTIVE</div>
            <div>manisinikhil@gmail.com</div>
            <div className="amber">● AVAILABLE FOR HIRE</div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="mono small dim">© 2026 MANISI NIKHIL — ALL RIGHTS RESERVED // CLEARANCE ALPHA-9</span>
          <span className="mono small dim">BUILT WITH REACT + VITE</span>
        </div>
      </div>
    </footer>
  )
}
