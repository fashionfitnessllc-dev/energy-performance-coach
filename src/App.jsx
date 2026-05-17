import { useState } from 'react'
import { CheckIn } from './components/CheckIn'
import { History } from './components/History'

export default function App() {
  const [page, setPage] = useState('checkin')
  return (
    <div style={{ minHeight: '100vh', background: '#070d1a', color: '#e2e8f0' }}>
      <div style={{ borderBottom: '1px solid #1e293b', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
        <div>
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: '#e2e8f0', letterSpacing: '-0.02em' }}>Energy Coach</span>
          <span style={{ fontSize: 10, color: '#334155', letterSpacing: '0.1em', marginLeft: 12 }}>PERFORMANCE SYSTEM</span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {[['checkin', 'TODAY'], ['history', 'HISTORY']].map(([key, label]) => (
            <button key={key} onClick={() => setPage(key)} style={{
              padding: '6px 14px', borderRadius: 4, fontSize: 11, cursor: 'pointer',
              background: page === key ? '#c8a96e' : 'transparent',
              color: page === key ? '#070d1a' : '#475569',
              border: 'none', fontWeight: page === key ? 700 : 400,
              letterSpacing: '0.08em', fontFamily: 'inherit', transition: 'all 0.15s',
            }}>{label}</button>
          ))}
        </div>
      </div>
      {page === 'checkin' ? <CheckIn /> : <History />}
    </div>
  )
}
