'use client'
import type { Project } from '../data/projects'

function GradientPlaceholder({ accent, name }: { accent: string; name: string }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: `linear-gradient(135deg, ${accent}30 0%, #111 100%)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <span
        style={{
          fontSize: '48px',
          fontWeight: 700,
          color: `${accent}15`,
          userSelect: 'none',
          textAlign: 'center',
          padding: '16px',
          lineHeight: 1.1,
        }}
      >
        {name}
      </span>
    </div>
  )
}

interface Props {
  projects: Project[]
  onSelect: (id: string) => void
}

export default function ProjectGrid({ projects, onSelect }: Props) {
  return (
    <>
      <style>{`
        .project-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        .project-card {
          aspect-ratio: 16 / 10;
        }
        .project-card:hover .card-overlay {
          opacity: 1 !important;
        }
        @media (max-width: 1024px) {
          .project-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .project-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
      <div className="project-grid">
        {projects.map(project => (
          <div
            key={project.id}
            className="project-card"
            onClick={() => onSelect(project.id)}
            style={{
              position: 'relative',
              borderRadius: '12px',
              overflow: 'hidden',
              cursor: 'pointer',
              background: '#111',
              border: '1px solid #1a1a1a',
            }}
          >
            {project.screenshot ? (
              <img
                src={project.screenshot}
                alt={project.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <GradientPlaceholder accent={project.accent} name={project.name} />
            )}

            <div
              className="card-overlay"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
                opacity: 0,
                transition: 'opacity 200ms ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '20px',
              }}
            >
              <h3 style={{ color: '#fff', fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>
                {project.name}
              </h3>
              <p style={{ color: '#aaa', fontSize: '13px' }}>
                {project.tagline}
              </p>
              <div style={{ display: 'flex', gap: '6px', marginTop: '10px', flexWrap: 'wrap' }}>
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '11px',
                      padding: '2px 8px',
                      background: project.accent + '20',
                      color: project.accent,
                      border: `1px solid ${project.accent}40`,
                      borderRadius: '999px',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
