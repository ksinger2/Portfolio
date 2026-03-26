'use client'
import { useState, useEffect, useCallback } from 'react'
import PasswordGate from './components/PasswordGate'
import ProjectGrid from './components/ProjectGrid'
import ProjectTimeline from './components/ProjectTimeline'
import ProjectDetail from './components/ProjectDetail'
import type { Project } from './data/projects'

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [view, setView] = useState<'grid' | 'timeline'>('grid')
  const [editMode, setEditMode] = useState(false)
  const activeProject = projects.find(p => p.id === activeId) ?? null

  const fetchProjects = useCallback(async () => {
    const res = await fetch('/api/projects')
    const data = await res.json()
    setProjects(data)
  }, [])

  useEffect(() => { fetchProjects() }, [fetchProjects])

  const handleSave = async (updated: Project) => {
    const next = projects.map(p => p.id === updated.id ? updated : p)
    setProjects(next)
    await fetch('/api/projects', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(next),
    })
  }

  return (
    <PasswordGate>
      <div style={{ minHeight: '100vh', background: '#080808', color: '#EDEDED' }}>

        {/* Top bar */}
        <div style={{
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          borderBottom: '1px solid #181818',
          position: 'sticky',
          top: 0,
          background: 'rgba(8,8,8,0.9)',
          backdropFilter: 'blur(12px)',
          zIndex: 10,
        }}>
          <button
            onClick={() => setActiveId(null)}
            style={{
              fontFamily: 'monospace',
              fontSize: '13px',
              color: activeId ? '#8C8C8C' : '#EDEDED',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              letterSpacing: '0.02em',
              padding: 0,
            }}
          >
            Karen Singer
          </button>
          {activeId && activeProject && (
            <>
              <span style={{ color: '#333', margin: '0 8px' }}>/</span>
              <span style={{ fontFamily: 'monospace', fontSize: '13px', color: '#EDEDED' }}>
                {activeProject.name}
              </span>
            </>
          )}

          {/* View toggle */}
          {!activeId && (
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '4px', marginRight: '12px' }}>
              {(['grid', 'timeline'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  style={{
                    fontFamily: 'monospace',
                    fontSize: '12px',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    border: view === v ? '1px solid #555' : '1px solid transparent',
                    background: view === v ? '#1a1a1a' : 'transparent',
                    color: view === v ? '#EDEDED' : '#555',
                    cursor: 'pointer',
                    transition: 'all 150ms ease',
                    textTransform: 'capitalize',
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          )}

          {/* Edit toggle */}
          <button
            onClick={() => setEditMode(!editMode)}
            style={{
              marginLeft: activeId ? 'auto' : undefined,
              fontFamily: 'monospace',
              fontSize: '12px',
              padding: '4px 12px',
              borderRadius: '4px',
              border: editMode ? '1px solid #A374F3' : '1px solid #333',
              background: editMode ? '#A374F320' : 'transparent',
              color: editMode ? '#A374F3' : '#666',
              cursor: 'pointer',
              transition: 'all 150ms ease',
            }}
          >
            {editMode ? 'Editing' : 'Edit'}
          </button>
        </div>

        {/* Content */}
        {activeId && activeProject ? (
          <ProjectDetail
            project={activeProject}
            onBack={() => setActiveId(null)}
            editMode={editMode}
            onSave={handleSave}
          />
        ) : (
          <div style={{ padding: '32px 24px', maxWidth: '1200px', margin: '0 auto' }}>
            {view === 'timeline' ? (
              <ProjectTimeline projects={projects} onSelect={setActiveId} />
            ) : (
              <ProjectGrid projects={projects} onSelect={setActiveId} />
            )}
          </div>
        )}

      </div>
    </PasswordGate>
  )
}
