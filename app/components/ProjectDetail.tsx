'use client'
import { useState, useRef } from 'react'
import type { Project } from '../data/projects'

const PLACEHOLDER = 'Coming soon — check back after our Q&A session.'

function Section({
  label, content, accent, editMode, onChange,
}: {
  label: string; content: string; accent: string; editMode: boolean; onChange?: (v: string) => void
}) {
  const isEmpty = !content.trim()
  return (
    <div style={{ padding: '24px', background: '#111', borderRadius: '12px', border: '1px solid #1a1a1a' }}>
      <h3 style={{
        fontFamily: 'monospace',
        fontSize: '12px',
        fontWeight: 500,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: accent,
        marginBottom: '12px',
      }}>
        {label}
      </h3>
      {editMode ? (
        <textarea
          value={content}
          onChange={e => onChange?.(e.target.value)}
          placeholder="Write something..."
          style={{
            width: '100%',
            minHeight: '120px',
            fontSize: '15px',
            lineHeight: 1.7,
            color: '#EDEDED',
            background: '#0a0a0a',
            border: '1px solid #333',
            borderRadius: '6px',
            padding: '12px',
            resize: 'vertical',
            fontFamily: 'inherit',
          }}
        />
      ) : (
        <p style={{
          fontSize: '15px',
          lineHeight: 1.7,
          color: isEmpty ? '#595959' : '#8C8C8C',
          fontStyle: isEmpty ? 'italic' : 'normal',
          whiteSpace: 'pre-wrap',
        }}>
          {isEmpty ? PLACEHOLDER : content}
        </p>
      )}
    </div>
  )
}

function TechPills({ tech }: { tech: string[] }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '48px' }}>
      {tech.map(t => (
        <span key={t} style={{
          fontFamily: 'monospace',
          fontSize: '12px',
          color: '#8C8C8C',
          background: '#1A1A1A',
          border: '1px solid #242424',
          borderRadius: '4px',
          padding: '4px 10px',
        }}>
          {t}
        </span>
      ))}
    </div>
  )
}

function ImageGallery({ images, editMode, onUpload }: { images: string[]; editMode: boolean; onUpload?: (path: string) => void }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleUpload = async (file: File) => {
    const form = new FormData()
    form.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', body: form })
    const { path } = await res.json()
    onUpload?.(path)
  }

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        {images.length > 0 ? (
          <img
            src={images[activeIndex]}
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div style={{
            width: '100%', height: '100%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: '#111', color: '#444', fontSize: '15px',
          }}>
            No images yet
          </div>
        )}
        {editMode && (
          <button
            onClick={() => fileRef.current?.click()}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              border: '2px dashed #A374F3',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#A374F3',
              fontSize: '16px',
              fontFamily: 'monospace',
            }}
          >
            Click to upload image
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={e => {
            const f = e.target.files?.[0]
            if (f) handleUpload(f)
          }}
        />
      </div>
      {images.length > 1 && (
        <div style={{
          display: 'flex',
          gap: '8px',
          padding: '12px',
          background: 'rgba(0,0,0,0.8)',
          justifyContent: 'center',
        }}>
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              style={{
                width: '64px',
                height: '48px',
                borderRadius: '6px',
                overflow: 'hidden',
                border: i === activeIndex ? '2px solid #fff' : '2px solid transparent',
                cursor: 'pointer',
                padding: 0,
                background: 'none',
                opacity: i === activeIndex ? 1 : 0.5,
                transition: 'opacity 150ms ease',
              }}
            >
              <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

interface Props {
  project: Project
  onBack: () => void
  editMode: boolean
  onSave: (updated: Project) => void
}

export default function ProjectDetail({ project, onBack, editMode, onSave }: Props) {
  const [draft, setDraft] = useState<Project>(project)
  const [saving, setSaving] = useState(false)

  // Sync draft when project changes (e.g. navigating between projects)
  if (draft.id !== project.id) {
    setDraft(project)
  }

  const update = (field: keyof Project, value: string | string[]) => {
    setDraft(prev => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = (path: string) => {
    setDraft(prev => ({
      ...prev,
      screenshot: prev.screenshot || path,
      screenshots: [...(prev.screenshots || []), path],
    }))
  }

  const handleSave = async () => {
    setSaving(true)
    await onSave(draft)
    setSaving(false)
  }

  const display = editMode ? draft : project

  return (
    <div>
      {/* Visual area */}
      <div style={{ height: '60vh', position: 'relative', background: '#0a0a0a' }}>
        {!editMode && display.demoUrl ? (
          <>
            <iframe
              src={display.demoUrl}
              title={`${display.name} demo`}
              style={{ width: '100%', height: '100%', border: 'none' }}
            />
            <a
              href={display.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'rgba(0,0,0,0.7)',
                color: '#EDEDED',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '13px',
                textDecoration: 'none',
                backdropFilter: 'blur(8px)',
                border: '1px solid #333',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              Open in new tab
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </>
        ) : (
          <ImageGallery
            images={display.screenshots || (display.screenshot ? [display.screenshot] : [])}
            editMode={editMode}
            onUpload={handleImageUpload}
          />
        )}
      </div>

      {/* Content */}
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '48px 24px' }}>
        {editMode ? (
          <>
            <input
              value={draft.date || ''}
              onChange={e => update('date', e.target.value)}
              placeholder="Date (e.g. 2024-06 or June 2024)"
              style={{
                fontSize: '13px',
                color: '#A374F3',
                background: 'transparent',
                border: '1px solid #333',
                borderRadius: '6px',
                padding: '6px 10px',
                marginBottom: '12px',
                fontFamily: 'monospace',
                letterSpacing: '0.04em',
                display: 'block',
              }}
            />
            <input
              value={draft.name}
              onChange={e => update('name', e.target.value)}
              style={{
                fontSize: 'clamp(32px, 5vw, 48px)',
                fontWeight: 600,
                color: '#EDEDED',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                marginBottom: '12px',
                background: 'transparent',
                border: '1px solid #333',
                borderRadius: '6px',
                padding: '4px 8px',
                width: '100%',
                fontFamily: 'inherit',
              }}
            />
            <input
              value={draft.tagline}
              onChange={e => update('tagline', e.target.value)}
              style={{
                fontSize: '18px',
                color: '#8C8C8C',
                lineHeight: 1.6,
                marginBottom: '24px',
                background: 'transparent',
                border: '1px solid #333',
                borderRadius: '6px',
                padding: '8px',
                width: '100%',
                maxWidth: '640px',
                fontFamily: 'inherit',
                display: 'block',
              }}
            />
            <textarea
              value={draft.description}
              onChange={e => update('description', e.target.value)}
              style={{
                fontSize: '15px',
                color: '#666',
                lineHeight: 1.7,
                marginBottom: '32px',
                maxWidth: '640px',
                width: '100%',
                background: 'transparent',
                border: '1px solid #333',
                borderRadius: '6px',
                padding: '8px',
                resize: 'vertical',
                minHeight: '80px',
                fontFamily: 'inherit',
                display: 'block',
              }}
            />
          </>
        ) : (
          <>
            <h1 style={{
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 600,
              color: '#EDEDED',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginBottom: '12px',
            }}>
              {display.name}
            </h1>
            <p style={{
              fontSize: '18px',
              color: '#8C8C8C',
              lineHeight: 1.6,
              marginBottom: '24px',
              maxWidth: '640px',
            }}>
              {display.tagline}
            </p>
            <p style={{
              fontSize: '15px',
              color: '#666',
              lineHeight: 1.7,
              marginBottom: '32px',
              maxWidth: '640px',
            }}>
              {display.description}
            </p>
          </>
        )}

        <TechPills tech={display.tech} />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: '24px',
        }}>
          <Section label="Why I Built It" content={display.whyIBuiltIt} accent={display.accent} editMode={editMode} onChange={v => update('whyIBuiltIt', v)} />
          <Section label="How I Built It" content={display.howIBuiltIt} accent={display.accent} editMode={editMode} onChange={v => update('howIBuiltIt', v)} />
          <Section label="What I Learned" content={display.whatILearned} accent={display.accent} editMode={editMode} onChange={v => update('whatILearned', v)} />
          <Section label="How It Could Help People" content={display.howItHelps} accent={display.accent} editMode={editMode} onChange={v => update('howItHelps', v)} />
        </div>

        {editMode && (
          <div style={{ marginTop: '32px', display: 'flex', gap: '12px' }}>
            <button
              onClick={handleSave}
              disabled={saving}
              style={{
                padding: '12px 32px',
                background: '#A374F3',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: 500,
                cursor: saving ? 'wait' : 'pointer',
                opacity: saving ? 0.6 : 1,
                fontFamily: 'inherit',
              }}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              onClick={() => setDraft(project)}
              style={{
                padding: '12px 24px',
                background: 'transparent',
                color: '#666',
                border: '1px solid #333',
                borderRadius: '8px',
                fontSize: '15px',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Discard
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
