import React from 'react'
import './Experience.css'

const EXPERIENCE = [
  {
    company: 'Cognifyz Technologies',
    role: 'Full Stack Development Intern',
    period: 'Dec 2025 – Jan 2026',
    type: 'Remote',
    clearance: 'ACTIVE DUTY',
    ops: [
      'Engineered scalable full-stack web applications using React.js, Node.js, Express.js, and MongoDB, supporting 1,000+ active users with 99.9% uptime',
      'Designed RESTful APIs with CRUD operations and JWT authentication, reducing API response latency by 40% through query optimization and MongoDB indexing',
      'Built responsive, mobile-first UI components with ES6+ JavaScript, achieving 95% cross-browser compatibility',
      'Collaborated in Agile/Scrum sprints with daily stand-ups, code reviews, and Git-based version control workflows',
    ]
  },
  {
    company: 'SRM Institute of Science & Technology',
    role: 'B.Tech Computer Science Engineering',
    period: 'July 2023 – Present',
    type: 'Chennai (KTR), India',
    clearance: 'IN-TRAINING',
    ops: [
      'Maintaining CGPA of 9.77/10.0 — consistently in top academic tier',
      'Army Welfare Education Society Scholar: Grade X (8.9), Grade XII (9.3), B.Tech 1st Year (9.6)',
      'Relevant Coursework: Data Structures & Algorithms, OOP, DBMS, Computer Networks, Operating Systems',
      'Core Team Member – Aarzoo Club; Hackathon Volunteer – Hack Hound 2.0, AI-THON, Hack With India',
    ]
  },
]

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header">
          <div className="section-label">// DEPLOYMENT HISTORY</div>
          <h2 className="section-title">FIELD<br /><span className="amber">EXPERIENCE</span></h2>
        </div>

        <div className="exp-timeline">
          {EXPERIENCE.map((exp, i) => (
            <div key={i} className="exp-entry">
              <div className="exp-marker">
                <div className="exp-dot" />
                {i < EXPERIENCE.length - 1 && <div className="exp-line" />}
              </div>
              <div className="exp-content">
                <div className="exp-header">
                  <div>
                    <div className="exp-company">{exp.company}</div>
                    <div className="exp-role amber">{exp.role}</div>
                  </div>
                  <div className="exp-meta">
                    <div className="mono small dim">{exp.period}</div>
                    <div className="mono small dim">{exp.type}</div>
                    <div className={`exp-clearance mono small ${exp.clearance === 'ACTIVE DUTY' ? 'green' : 'amber'}`}>
                      ● {exp.clearance}
                    </div>
                  </div>
                </div>
                <div className="exp-ops">
                  {exp.ops.map((op, j) => (
                    <div key={j} className="exp-op">
                      <span className="amber mono small">▸</span>
                      <span>{op}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
