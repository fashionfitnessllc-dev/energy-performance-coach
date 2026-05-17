import { useState, useEffect } from 'react'
import { fetchCheckins } from '../lib/sheets'
import { ScoreGauge } from './ScoreGauge'
import { AnalysisDisplay } from './AnalysisDisplay'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

function TrendChart({ checkins }) {
  const data = checkins.slice(0, 14).reverse().map(c => ({
    date: c['Date'] || '',
    score: Number(c['Capacity Score']) || null,
    energy: Number(c['Energy Level']) || null,
    stress: Number(c['Stress Level']) || null,
    sleep: Number(c['Sleep Quality']) || null,
  }))

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div style={{ background: '#0d1526', border: '1px solid #1e293b', borderRadius: 4, padding: '10px 14px', fontSize: 12 }}>
        <div style={{ color: '#c8a96e', marginBottom: 6, fontWeight: 700 }}>{label}</div>
        {payload.map(p => <div key={p.dataKey} style={{ color: p.color, marginBottom: 2 }}>{p.name}: {p.value}</div>)}
      </div>
    )
  }

  return (
    <div style={{ marginBottom: 40 }}>
      <div style={{ fontSize: 11, color: '#475569', letterSpacing: '0.1em', marginBottom: 16 }}>CAPACITY TREND — LAST 14 DAYS</div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="date" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis domain={[0, 100]} tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Line type="monotone" dataKey="score" name="Capacity" stroke="#c8a96e" strokeWidth={2} dot={{ fill: '#c8a96e', r: 3 }} />
          <Line type="monotone" dataKey="energy" name="Energy" stroke="#22c55e" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
          <Line type="monotone" dataKey="stress" name="Stress" stroke="#ef4444" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
          <Line type="monotone" dataKey="sleep" name="Sleep" stroke="#3b82f6" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
        </LineChart>
      </ResponsiveContainer>
      <div style={{ display: 'flex', gap: 20, marginTop: 12 }}>
        {[['#c8a96e', 'Capacity'], ['#22c55e', 'Energy'], ['#ef4444', 'Stress'], ['#3b82f6', 'Sleep']].map(([color, label]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 16, height: 2, background: color, borderRadius: 1 }} />
            <span style={{ fontSize: 11, color: '#475569' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function CheckInCard({ checkin, onClick }) {
  const score = Number(checkin['Capacity Score']) || 0
  const color = score < 40 ? '#ef4444' : score < 65 ? '#f59e0b' : '#22c55e'
  return (
    <button onClick={onClick}
      style={{
        width: '100%', textAlign: 'left', background: '#0a1220', border: '1px solid #1e293b',
        borderRadius: 6, padding: '16px 20px', marginBottom: 10, cursor: 'pointer',
        transition: 'border-color 0.15s', fontFamily: 'inherit',
      }}
      onMouseOver={e => e.currentTarget.style.borderColor = '#c8a96e'}
      onMouseOut={e => e.currentTarget.style.borderColor = '#1e293b'}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 14, color: '#e2e8f0', marginBottom: 4 }}>{checkin['Date']} &nbsp;<span style={{ color: '#334155', fontSize: 12 }}>{checkin['Timestamp']}</span></div>
          <div style={{ fontSize: 11, color: '#475569' }}>
            Energy {checkin['Energy Level'] || '—'} · Stress {checkin['Stress Level'] || '—'} · Sleep {checkin['Sleep Quality'] || '—'}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color, lineHeight: 1 }}>{score || '—'}</div>
          <div style={{ fontSize: 10, color: '#475569' }}>CAPACITY</div>
        </div>
      </div>
    </button>
  )
}

export function History() {
  const [checkins, setCheckins] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchCheckins()
      .then(setCheckins)
      .catch(e => setError('Could not load history. Check your Google Sheets credentials.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
      <div style={{ fontSize: 13, color: '#475569', letterSpacing: '0.1em' }}>LOADING HISTORY...</div>
    </div>
  )

  if (error) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
      <div style={{ fontSize: 13, color: '#ef4444', maxWidth: 400, textAlign: 'center', lineHeight: 1.7 }}>{error}</div>
    </div>
  )

  if (selected !== null) {
    const c = checkins[selected]
    const score = Number(c['Capacity Score']) || 0
    return (
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 40px' }}>
        <button onClick={() => setSelected(null)}
          style={{ background: 'none', border: '1px solid #1e293b', color: '#64748b', padding: '6px 12px', borderRadius: 4, cursor: 'pointer', fontSize: 11, fontFamily: 'inherit', marginBottom: 24 }}>
          ← HISTORY
        </button>
        <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: '#e2e8f0', marginBottom: 4 }}>{c['Date']}</div>
        <div style={{ width: 40, height: 2, background: '#c8a96e', marginBottom: 24 }} />
        <ScoreGauge score={score} />
        <div style={{ display: 'flex', gap: 16, margin: '20px 0 32px', flexWrap: 'wrap' }}>
          {[['Sleep', c['Sleep Quality']], ['Energy', c['Energy Level']], ['Clarity', c['Mental Clarity']], ['Stress', c['Stress Level']]].map(([label, val]) => (
            <div key={label} style={{ background: '#0a1220', border: '1px solid #1e293b', borderRadius: 6, padding: '12px 20px', minWidth: 100 }}>
              <div style={{ fontSize: 11, color: '#475569', letterSpacing: '0.08em', marginBottom: 4 }}>{label.toUpperCase()}</div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, color: '#e2e8f0' }}>{val || '—'}<span style={{ fontSize: 14, color: '#475569' }}>/10</span></div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, color: '#475569', letterSpacing: '0.1em', marginBottom: 12 }}>AI DIAGNOSIS</div>
        <AnalysisDisplay text={c['AI Analysis']} loading={false} />
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 40px' }}>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: '#e2e8f0', marginBottom: 4 }}>Check-In History</div>
      <div style={{ width: 40, height: 2, background: '#c8a96e', marginBottom: 32 }} />
      {checkins.length >= 3 && <TrendChart checkins={checkins} />}
      {checkins.length === 0
        ? <div style={{ textAlign: 'center', padding: '60px 0', color: '#475569', fontSize: 14 }}>No check-ins yet. Complete your first one to start tracking.</div>
        : checkins.map((c, i) => <CheckInCard key={i} checkin={c} onClick={() => setSelected(i)} />)
      }
    </div>
  )
}
