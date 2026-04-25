import React from 'react'
import './About.css'

const INTEL = [
  { code: 'OP-ALPHA', title: 'RECON & ARCHITECTURE', desc: 'System mapping, threat modeling, and scalable blueprints under fire. Full-stack solutions from greenfield to production.' },
  { code: 'OP-BRAVO', title: 'STRIKE IMPLEMENTATION', desc: 'Surgical code execution. TypeScript, Python, edge runtimes — zero downtime deployments with CI/CD precision.' },
  { code: 'OP-CHARLIE', title: 'SUSTAIN & EXTRACT', desc: 'Observability, hardening, and graceful handoffs. 99.9% uptime. Mission complete.' },
]

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        {/* Intel brief header */}
        <div className="intel-brief-header">
          <span className="mono small dim">// INTEL BRIEF — 0231</span>
          <h2 className="section-title">
            ENGINEERED FOR <span className="amber">HIGH-STAKES DEPLOYMENT</span>
          </h2>
        </div>

        {/* Operation cards */}
        <div className="op-cards">
          {INTEL.map((op, i) => (
            <div key={i} className="op-card">
              <div className="op-code mono small dim">{op.code}</div>
              <h3 className="op-title amber">{op.title}</h3>
              <p className="op-desc dim">{op.desc}</p>
              <div className="op-corner tl" />
              <div className="op-corner br" />
            </div>
          ))}
        </div>

        {/* Personal bio section */}
        <div className="about-bio-grid">
          <div className="bio-text">
            <div className="section-label">// FIELD PROFILE</div>
            <h2 className="section-title">WHO IS<br /><span className="amber">GHOST-ACTUAL</span></h2>
            <div className="bio-lines">
              <p>B.Tech Computer Science student at SRMIST with a CGPA of 9.77/10. Army Welfare Education Society Scholar — discipline runs in the blood.</p>
              <p>Shipped real-world production systems at Cognifyz Technologies, supporting 1,000+ users with 99.9% uptime. Top 10 finalist at Supernova Hackathon (4,600+ registrations).</p>
              <p>NDA qualified. Competed in two National Defence Academy examinations. Dual-track mindset: military precision meets engineering excellence.</p>
            </div>
          </div>
          <div className="bio-stats-grid">
            {[
              { n: '9.77', l: 'CGPA / 10.0' },
              { n: 'TOP 10', l: 'HACKATHON RANK' },
              { n: 'NDA', l: 'QUALIFIED' },
              { n: '99.9%', l: 'UPTIME DELIVERED' },
            ].map((s, i) => (
              <div key={i} className="bio-stat-box">
                <div className="bio-stat-n amber">{s.n}</div>
                <div className="mono small dim">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
