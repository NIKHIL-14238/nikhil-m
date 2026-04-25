import React from 'react'
import './Skills.css'

const SKILL_GROUPS = [
  {
    code: 'ARSENAL-01',
    title: 'LANGUAGES',
    skills: ['C++', 'Python', 'JavaScript ES6+', 'Java', 'C#', 'SQL'],
    icon: '⌨'
  },
  {
    code: 'ARSENAL-02',
    title: 'FRONTEND',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'jQuery'],
    icon: '◈'
  },
  {
    code: 'ARSENAL-03',
    title: 'BACKEND',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'JWT Auth', 'bcrypt'],
    icon: '⚙'
  },
  {
    code: 'ARSENAL-04',
    title: 'AI / ML & DATA',
    skills: ['NLP', 'FAISS', 'Sentence Transformers', 'RAG', 'Retrieval-Augmented Generation'],
    icon: '◉'
  },
  {
    code: 'ARSENAL-05',
    title: 'DATABASES',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
    icon: '▦'
  },
  {
    code: 'ARSENAL-06',
    title: 'TOOLS & PLATFORMS',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Render', 'CI/CD'],
    icon: '⚡'
  },
]

const CORE_COMPS = [
  'Data Structures & Algorithms',
  'System Design',
  'Full-Stack Development',
  'Agile / Scrum',
  'SDLC',
]

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <div className="section-label">// ARSENAL — TECH LOADOUT</div>
          <h2 className="section-title">WEAPONS OF<br /><span className="amber">CHOICE</span></h2>
        </div>

        <div className="skill-grid">
          {SKILL_GROUPS.map((group, i) => (
            <div key={i} className="skill-card">
              <div className="skill-card-header">
                <span className="skill-icon">{group.icon}</span>
                <div>
                  <div className="mono small dim">{group.code}</div>
                  <div className="skill-title">{group.title}</div>
                </div>
              </div>
              <div className="skill-tags">
                {group.skills.map((s, j) => (
                  <span key={j} className="skill-tag mono">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core competencies bar */}
        <div className="core-comps">
          <div className="section-label" style={{marginBottom: '20px'}}>// CORE COMPETENCIES</div>
          <div className="comp-row">
            {CORE_COMPS.map((c, i) => (
              <div key={i} className="comp-item">
                <span className="amber mono small">◆</span>
                <span className="mono small">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
