'use client'
import { useState, useEffect, type FormEvent } from 'react'

const PASSWORD = 'backtoirl2024'
const STORAGE_KEY = 'portfolio_auth'

export default function PasswordGate({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState<boolean | null>(null)
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    setAuthed(localStorage.getItem(STORAGE_KEY) === 'true')
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (value === PASSWORD) {
      localStorage.setItem(STORAGE_KEY, 'true')
      setAuthed(true)
    } else {
      setError(true)
      setValue('')
    }
  }

  if (authed === null) return null
  if (authed) return <>{children}</>

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', zIndex: 9999 }}>
      <div style={{ background: '#121212', border: '1px solid #242424', borderRadius: '8px', padding: '48px', width: '100%', maxWidth: '400px' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: '#A374F3', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '16px' }}>Karen Singer</p>
        <h1 style={{ fontSize: '20px', fontWeight: 600, color: '#EDEDED', marginBottom: '32px' }}>Enter password to continue</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={value}
            onChange={e => { setValue(e.target.value); setError(false) }}
            placeholder="Password"
            style={{ width: '100%', background: '#1A1A1A', border: `1px solid ${error ? '#ef4444' : '#383838'}`, borderRadius: '6px', padding: '12px 16px', color: '#EDEDED', fontSize: '16px', fontFamily: 'var(--font-inter)', marginBottom: '8px', display: 'block' }}
            autoFocus
          />
          {error && <p style={{ color: '#ef4444', fontSize: '14px', marginBottom: '16px' }}>Incorrect password</p>}
          <button type="submit" style={{ width: '100%', background: '#A374F3', color: '#fff', border: 'none', borderRadius: '6px', padding: '12px', fontSize: '15px', fontWeight: 500, cursor: 'pointer', marginTop: error ? '0' : '16px', fontFamily: 'var(--font-inter)' }}>
            Continue
          </button>
        </form>
      </div>
    </div>
  )
}
