import { useState } from 'react'
import styles from './Work.module.css'
import aurellePreviewJpg from '../projects/aurelle/assets/hero-retreat.jpg'
import aurellePreviewWebp from '../projects/aurelle/assets/hero-retreat.webp'
import aurellePreviewSmWebp from '../projects/aurelle/assets/hero-retreat-sm.webp'

/* ── Portfolio projects ─────────────────────────────────────────────────── */
const projects = [
  {
    id: 1,
    title: 'AURELLE',
    category: 'Hospitality · Studio Experiment / Concept Project',
    type: 'experiment',
    tags: ['Luxury Hospitality', 'Editorial Design', 'React'],
    desc: 'A premium hospitality website concept exploring immersive visual storytelling, refined digital experiences, and conversion-focused design.',
    year: '2024',
    color: '#D6B77A',
    featured: true,
    image: aurellePreviewJpg,
    imageWebp: aurellePreviewWebp,
    imageSmWebp: aurellePreviewSmWebp,
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt: 'AURELLE luxury boutique retreat pavilion beside a reflecting pool in misty woodland',
    href: '#/work/aurelle',
    actionLabel: 'View Concept',
  },
  {
    id: 2,
    title: 'SYNORA',
    category: 'SaaS · Studio Experiment · Concept Project',
    type: 'experiment',
    tags: ['Customer Intelligence', 'Interactive UI', 'React'],
    desc: 'An AI-powered customer intelligence SaaS concept turning scattered product feedback into sentiment trends, recurring themes, and roadmap priorities.',
    year: '2024',
    color: '#7C5CFF',
    featured: false,
    visualType: 'synora',
    href: '#/work/synora',
    actionLabel: 'View Concept',
  },
  {
    id: 3,
    title: 'Recursive Gateway',
    category: 'Studio Experiment · Concept',
    type: 'experiment',
    tags: ['Three.js', 'React Three Fiber', 'Creative Technology'],
    desc: 'A self-initiated 3D kinetic sculpture — seven concentric precision arches in champagne gold, receding into depth. Built as the signature visual identity of ORQIVON.',
    year: '2024',
    color: '#C4A052',
    featured: false,
  },
  {
    id: 4,
    title: 'ORQIVON Brand System',
    category: 'Studio Experiment · Concept',
    type: 'experiment',
    tags: ['Brand Identity', 'Design System', 'Typography'],
    desc: 'The self-initiated visual identity system for ORQIVON — colour palette, typography, motion language, and component architecture.',
    year: '2024',
    color: '#B99A5E',
    featured: false,
  },
]

/* ── Project visual (photo preview, SYNORA workspace SVG, or wireframe) ─── */
function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <div className={styles.visual} style={{ '--project-color': project.color }}>
        <picture>
          {project.imageWebp && (
            <source
              type="image/webp"
              srcSet={`${project.imageSmWebp} 720w, ${project.imageWebp} 1376w`}
              sizes="(max-width: 900px) 100vw, 55vw"
            />
          )}
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            width={project.imageWidth}
            height={project.imageHeight}
            className={styles.mockup}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className={styles.visualOverlay} />
        <div className={styles.visualGlow} />
      </div>
    )
  }

  if (project.visualType === 'synora') {
    return (
      <div className={styles.visual} style={{ '--project-color': project.color }}>
        <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.mockup} aria-label="SYNORA customer intelligence workspace preview">
          <rect width="400" height="240" rx="6" fill="#090C14"/>
          {/* Top workspace header */}
          <rect width="400" height="30" rx="6" fill="#0F1420"/>
          <rect y="22" width="400" height="8" fill="#0F1420"/>
          <circle cx="18" cy="15" r="4" fill="#34D399"/>
          <rect x="30" y="11" width="96" height="8" rx="2" fill="#F1F5F9" opacity="0.7"/>
          <rect x="296" y="9" width="84" height="12" rx="6" fill="#7C5CFF" opacity="0.24" stroke="#7C5CFF" strokeWidth="0.6"/>
          {/* KPI strip */}
          {[
            { x: 16, w: 86, val: '1,840', c: '#7C5CFF' },
            { x: 110, w: 86, val: '61% +', c: '#34D399' },
            { x: 204, w: 86, val: '18', c: '#38BDF8' },
            { x: 298, w: 86, val: '94', c: '#7C5CFF' },
          ].map((k) => (
            <g key={k.x}>
              <rect x={k.x} y="40" width={k.w} height="34" rx="4" fill="#0F1420" stroke="#94A3B8" strokeOpacity="0.16" strokeWidth="0.7"/>
              <rect x={k.x + 8} y="47" width="38" height="4" rx="2" fill="#94A3B8" opacity="0.4"/>
              <rect x={k.x + 8} y="57" width="28" height="8" rx="2" fill={k.c} opacity="0.9"/>
            </g>
          ))}
          {/* Left panel: Trend bars + sentiment bar */}
          <rect x="16" y="84" width="212" height="140" rx="6" fill="#0F1420" stroke="#94A3B8" strokeOpacity="0.16" strokeWidth="0.7"/>
          <rect x="28" y="96" width="92" height="5" rx="2" fill="#F1F5F9" opacity="0.65"/>
          {/* Sentiment distribution bar */}
          <rect x="28" y="108" width="112" height="5" rx="2" fill="#34D399"/>
          <rect x="142" y="108" width="44" height="5" rx="2" fill="#94A3B8"/>
          <rect x="188" y="108" width="28" height="5" rx="2" fill="#FB7185"/>
          {/* 7 vertical trend bars */}
          {[36, 44, 52, 48, 62, 68, 76].map((h, i) => (
            <rect key={i} x={32 + i * 26} y={208 - h} width="14" height={h} rx="2" fill={i > 4 ? '#38BDF8' : '#7C5CFF'} opacity={0.45 + i * 0.08}/>
          ))}
          {/* Right panel: Priority recommendations */}
          <rect x="238" y="84" width="146" height="140" rx="6" fill="#0F1420" stroke="#94A3B8" strokeOpacity="0.16" strokeWidth="0.7"/>
          <rect x="250" y="96" width="84" height="5" rx="2" fill="#F1F5F9" opacity="0.65"/>
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <rect x="250" y={114 + row * 34} width="122" height="26" rx="4" fill="#141B2B"/>
              <rect x="256" y={120 + row * 34} width="14" height="14" rx="3" fill="#7C5CFF" opacity="0.32"/>
              <rect x="276" y={121 + row * 34} width="76" height="4" rx="2" fill="#F1F5F9" opacity="0.7"/>
              <rect x="276" y={129 + row * 34} width="52" height="3" rx="1.5" fill="#38BDF8" opacity="0.55"/>
            </g>
          ))}
        </svg>
        <div className={styles.visualOverlay} />
        <div className={styles.visualGlow} />
      </div>
    )
  }

  return (
    <div className={styles.visual} style={{ '--project-color': project.color }}>
      <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.mockup} aria-hidden="true">
        {/* Frame */}
        <rect width="400" height="240" rx="6" fill="#060400"/>
        <rect width="400" height="30" rx="6" fill="#0f0b00"/>
        <rect y="22" width="400" height="8" fill="#0f0b00"/>
        {/* Traffic dots */}
        <circle cx="18" cy="15" r="4" fill={project.color} opacity="0.3"/>
        <circle cx="32" cy="15" r="4" fill={project.color} opacity="0.2"/>
        <circle cx="46" cy="15" r="4" fill={project.color} opacity="0.15"/>
        {/* URL bar */}
        <rect x="72" y="9" width="200" height="12" rx="4" fill="#0a0800" opacity="0.9"/>
        {/* Content lines */}
        <rect x="20" y="50" width="90" height="6" rx="3" fill={project.color} opacity="0.75"/>
        <rect x="20" y="66" width="220" height="3" rx="1.5" fill="white" opacity="0.12"/>
        <rect x="20" y="75" width="180" height="3" rx="1.5" fill="white" opacity="0.08"/>
        <rect x="20" y="84" width="200" height="3" rx="1.5" fill="white" opacity="0.06"/>
        {/* Card blocks */}
        {[0,1,2].map(col =>
          [0,1].map(row => (
            <rect key={`${col}-${row}`}
              x={20 + col * 124} y={105 + row * 60}
              width="114" height="52" rx="3"
              fill={project.color} opacity={0.03 + col * 0.025}
              stroke={project.color} strokeWidth="0.5" strokeOpacity={0.18}
            />
          ))
        )}
        {/* Accent glow */}
        <ellipse cx="310" cy="150" rx="80" ry="55" fill={project.color} opacity="0.05"/>
      </svg>
      <div className={styles.visualOverlay} />
      <div className={styles.visualGlow} />
    </div>
  )
}

export default function Work() {
  const [filter, setFilter] = useState('all')
  const filters = [
    { key: 'all',        label: 'All' },
    { key: 'experiment', label: 'Studio Experiments' },
    { key: 'client',     label: 'Client Projects' },
  ]

  const visible = filter === 'all' ? projects : projects.filter(p => p.type === filter)

  return (
    <section id="work" className={styles.section} aria-label="Selected Work">
      <div className={styles.rule} aria-hidden="true" />
      <div className="section-inner">

        {/* Header */}
        <div className={styles.header}>
          <div className="reveal">
            <span className="section-label">Selected Work</span>
          </div>
          <h2 className={`${styles.title} reveal reveal-delay-1`}>
            Selected Experiments.{' '}
            <span className="gradient-text">Real Possibilities.</span>
          </h2>
          <p className={`${styles.subtitle} reveal reveal-delay-2`}>
            A preview of how we think and what we build. Studio experiments are self-initiated
            creative projects. Client work is shared where permitted.
          </p>
        </div>

        {/* Filters */}
        <div className={`${styles.filters} reveal reveal-delay-2`} role="group" aria-label="Filter projects">
          {filters.map(f => (
            <button
              key={f.key}
              className={`${styles.filter} ${filter === f.key ? styles.filterActive : ''}`}
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {visible.length > 0 ? (
          <div className={styles.grid}>
            {visible.map((project, i) => (
              <article
                key={project.id}
                className={`${styles.card} ${project.featured ? styles.cardFeatured : ''} reveal reveal-delay-${(i % 3) + 1}`}
                style={{ '--project-color': project.color }}
              >
                <ProjectVisual project={project} />
                <div className={styles.cardBody}>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardCat}>{project.category}</span>
                    <span className={styles.cardYear}>{project.year}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardDesc}>{project.desc}</p>
                  <div className={styles.cardTags}>
                    {project.tags.map(t => (
                      <span key={t} className={styles.tag}>{t}</span>
                    ))}
                  </div>
                  {project.href ? (
                    <a
                      href={project.href}
                      className={styles.cardLink}
                      style={{ opacity: 1, transform: 'none' }}
                      aria-label={`View ${project.title} concept`}
                    >
                      {project.actionLabel || 'View Concept'}
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className={styles.cardLink}
                      aria-label={`Discuss ${project.title} concept`}
                      onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                    >
                      Discuss this concept
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState} role="status">
            <p className={styles.emptyTitle}>No client case studies published yet.</p>
            <p className={styles.emptyDesc}>
              Client engagements will be shared here as projects conclude and are cleared for
              public release.
            </p>
          </div>
        )}

        {/* CTA */}
        <div className={`${styles.cta} reveal`}>
          <p className={styles.ctaText}>Working on something worth building?</p>
          <a
            href="#contact"
            className="btn-primary"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
          >
            Start a Project
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
              <path d="M1 12L12 1M12 1H4M12 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

      </div>
    </section>
  )
}
