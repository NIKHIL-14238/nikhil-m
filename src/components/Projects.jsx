import React, { useState } from 'react'
import './Projects.css'

const PROJECTS = [
  {
    id: 'OP-001',
    name: 'Saarthi AI',
    subtitle: 'Government Scheme Discovery Platform',
    status: 'DEPLOYED',
    date: 'March 2026',
    stack: ['Python', 'FastAPI', 'NLP', 'FAISS', 'RAG'],
    description: 'AI-powered platform enabling users to discover 100+ government welfare schemes through natural language queries, improving accessibility across fragmented government portals.',
    intel: [
      'Semantic search using Sentence Transformers and FAISS vector database',
      'RAG-based retrieval pipeline delivering recommendations in <2 seconds',
      'Cloud-deployed web interface serving nationwide users',
    ],
    threat: 'HIGH VALUE',
    color: '#f5a623',
  },
  {
    id: 'OP-002',
    name: 'VoltVex',
    subtitle: 'Peer-to-Peer Energy Trading Platform',
    status: 'FIELD TESTED',
    date: 'May 2025',
    stack: ['React.js', 'Tailwind CSS', 'JavaScript', 'ML'],
    description: 'Top 10 Finalist at Supernova Hackathon (4,600+ registrations). P2P energy marketplace with role-based dashboards and ML-based price forecasting.',
    intel: [
      'Top 10 Finalist at Supernova Hackathon — 100+ competing teams',
      'Role-based dashboards for producers and consumers',
      'Conceptual ML price forecasting module with decentralized architecture',
    ],
    threat: 'CRITICAL',
    color: '#39ff14',
  },
  {
    id: 'OP-003',
    name: 'Todo Application',
    subtitle: 'MERN Stack Task Management',
    status: 'ACTIVE',
    date: 'Sept – Oct 2025',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    description: 'Full-stack task management app with real-time CRUD functionality, secure JWT-based authentication, and 99.9% uptime via CI/CD pipelines.',
    intel: [
      'JWT + bcrypt authentication with secure session management',
      'MongoDB indexing improved query performance by 50%',
      'CI/CD deployed on Vercel (frontend) and Render (backend)',
    ],
    threat: 'STANDARD',
    color: '#f5a623',
  },
]

export default function Projects() {
  const [active, setActive] = useState(0)

  const proj = PROJECTS[active]

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <div className="section-label">// ACTIVE OPERATIONS</div>
          <h2 className="section-title">MISSION<br /><span className="amber">LOG</span></h2>
        </div>

        <div className="projects-layout">
          {/* Sidebar selector */}
          <div className="proj-sidebar">
            {PROJECTS.map((p, i) => (
              <button
                key={i}
                className={`proj-tab ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="mono small dim">{p.id}</span>
                <span className="proj-tab-name">{p.name}</span>
                <span className={`proj-tab-status mono small ${p.status === 'DEPLOYED' ? 'green' : p.status === 'CRITICAL' ? 'amber' : 'amber'}`}>
                  ● {p.status}
                </span>
              </button>
            ))}
          </div>

          {/* Main project detail */}
          <div className="proj-detail" key={active}>
            <div className="proj-detail-header">
              <div>
                <div className="mono small dim">{proj.id} // {proj.date}</div>
                <h3 className="proj-name">{proj.name}</h3>
                <div className="proj-subtitle amber mono small">{proj.subtitle}</div>
              </div>
              <div className="proj-threat-badge" style={{ borderColor: proj.color, color: proj.color }}>
                <span className="mono small">THREAT LEVEL</span>
                <span className="threat-value mono">{proj.threat}</span>
              </div>
            </div>

            <p className="proj-description">{proj.description}</p>

            <div className="proj-intel">
              <div className="mono small dim" style={{ marginBottom: '12px' }}>// FIELD INTELLIGENCE</div>
              {proj.intel.map((item, i) => (
                <div key={i} className="intel-item">
                  <span className="amber mono small">▸</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="proj-stack">
              <div className="mono small dim" style={{ marginBottom: '12px' }}>// TECH LOADOUT</div>
              <div className="stack-tags">
                {proj.stack.map((s, i) => (
                  <span key={i} className="stack-tag mono small">{s}</span>
                ))}
              </div>
            </div>

            {/* Corner decorations */}
            <div className="detail-corner tl" />
            <div className="detail-corner br" />
          </div>
        </div>
      </div>
    </section>
  )
}
