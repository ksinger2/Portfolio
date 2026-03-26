'use client'
import type { Project } from '../data/projects'

interface Props {
  projects: Project[]
  onSelect: (id: string) => void
}

export default function ProjectTimeline({ projects, onSelect }: Props) {
  const sorted = [...projects].sort((a, b) => {
    if (!a.date && !b.date) return 0
    if (!a.date) return 1
    if (!b.date) return -1
    return a.date.localeCompare(b.date)
  })

  return (
    <>
      <style>{`
        .timeline {
          position: relative;
          max-width: 900px;
          margin: 0 auto;
          padding: 32px 0;
        }
        .timeline::before {
          content: '';
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          background: #242424;
          transform: translateX(-1px);
        }
        .tl-item {
          position: relative;
          width: 50%;
          padding: 0 40px 48px;
        }
        .tl-item:nth-child(odd) {
          left: 0;
          text-align: right;
        }
        .tl-item:nth-child(even) {
          left: 50%;
          text-align: left;
        }
        .tl-dot {
          position: absolute;
          top: 8px;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 2px solid;
          background: #080808;
          z-index: 1;
        }
        .tl-item:nth-child(odd) .tl-dot {
          right: -7px;
        }
        .tl-item:nth-child(even) .tl-dot {
          left: -7px;
        }
        .tl-card {
          background: #111;
          border: 1px solid #1a1a1a;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          transition: border-color 200ms ease;
        }
        .tl-card:hover {
          border-color: #333;
        }
        .tl-thumb {
          width: 100%;
          height: 160px;
          object-fit: cover;
          display: block;
        }
        .tl-body {
          padding: 16px;
          text-align: left;
        }
        @media (max-width: 768px) {
          .timeline::before {
            left: 20px;
          }
          .tl-item,
          .tl-item:nth-child(odd),
          .tl-item:nth-child(even) {
            width: 100%;
            left: 0;
            padding: 0 0 32px 52px;
            text-align: left;
          }
          .tl-item:nth-child(odd) .tl-dot,
          .tl-item:nth-child(even) .tl-dot {
            left: 13px;
            right: auto;
          }
        }
      `}</style>
      <div className="timeline">
        {sorted.map((project, i) => (
          <div key={project.id} className="tl-item">
            <div
              className="tl-dot"
              style={{ borderColor: project.accent }}
            />
            <div className="tl-card" onClick={() => onSelect(project.id)}>
              {project.screenshot ? (
                <img
                  src={project.screenshot}
                  alt={project.name}
                  className="tl-thumb"
                />
              ) : (
                <div
                  className="tl-thumb"
                  style={{
                    background: `linear-gradient(135deg, ${project.accent}30 0%, #111 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    color: `${project.accent}20`,
                    userSelect: 'none',
                  }}>
                    {project.name}
                  </span>
                </div>
              )}
              <div className="tl-body">
                <p style={{
                  fontFamily: 'monospace',
                  fontSize: '11px',
                  color: project.accent,
                  letterSpacing: '0.06em',
                  marginBottom: '6px',
                  textTransform: 'uppercase',
                }}>
                  {project.date || 'Date TBD'}
                </p>
                <h3 style={{
                  fontSize: '17px',
                  fontWeight: 600,
                  color: '#EDEDED',
                  marginBottom: '4px',
                }}>
                  {project.name}
                </h3>
                <p style={{
                  fontSize: '13px',
                  color: '#8C8C8C',
                  lineHeight: 1.5,
                  marginBottom: '10px',
                }}>
                  {project.tagline}
                </p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '10px',
                        padding: '2px 7px',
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
          </div>
        ))}
      </div>
    </>
  )
}
