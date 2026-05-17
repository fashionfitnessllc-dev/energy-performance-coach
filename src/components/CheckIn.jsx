import { useState } from 'react'
import { SECTIONS, computeScore, buildPrompt } from '../lib/schema'
import { renderField } from './Fields'
import { ScoreGauge } from './ScoreGauge'
import { AnalysisDisplay } from './AnalysisDisplay'
import { appendCheckin } from '../lib/sheets'

const ANTHROPIC_KEY = import.meta.env.VITE_ANTHROPIC_KEY

export function CheckIn() {
  const [data, setData] = useState({})
  const [active, setActive] = useState('sleep')
  const [analysis, setAnalysis] = useState('')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [showAnalysis, setShowAnalysis] = useState(false)

  const setValue = (id, val) => setData(prev => ({ ...prev, [id]: val }))
  const score = computeScore(data)
  const activeSection = SECTIONS.find(s => s.id === active)
  const activeIdx = SECTIONS.findIndex(s => s.id === active)

  const analyze = async () => {
    setLoading(true)
    setShowAnalysis(true)
    setAnalysis('')
    setSaved(false)
    setSaveError('')

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': ANTHROPIC_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1200,
          messages: [{ role: 'user', content: buildPrompt(data) }],
        }),
      })
      const json = await res.json()
      const text = json.content?.map(b => b.text || '').join('') || 'No response received.'
      setAnalysis(text)
      setLoading(false)

      // Save to Google Sheets
      setSaving(true)
      try {
        await appendCheckin(data, score, text)
        setSaved(true)
      } catch (e) {
        console.error('Sheets save error:', e)
        setSaveError('Analysis complete but failed to save to Sheet. Check your credentials.')
      }
      setSaving(false)

    } catch (e) {
      console.error(e)
      setAnalysis('Error reaching analysis engine. Check your connection and try again.')
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      <div style={{ width: 200, borderRight: '1px solid #1e293b', padding: '16px 0', overflowY: 'auto', flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1 }}>
          {SECTIONS.map(sec => (
            <button key={sec.id} onClick={() => { setActive(sec.id); setShowAnalysis(false) }}
              style={{
                width: '100%', textAlign: 'left', padding: '10px 16px',
                background: active === sec.id ? '#0d1526' : 'transparent',
                border: 'none', borderLeft: active === sec.id ? '2px solid #c8a96e' : '2px solid transparent',
                color: active === sec.id ? '#e2e8f0' : '#475569',
                cursor: 'pointer', fontSize: 11, letterSpacing: '0.04em',
                transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'inherit',
              }}>
              <span style={{ color: active === sec.id ? '#c8a96e' : '#334155' }}>{sec.icon}</span>
              <span style={{ lineHeight: 1.3 }}>{sec.label.replace(/^\d+ — /, '').toUpperCase()}</span>
            </button>
          ))}
        </div>
        <div style={{ padding: '16px 16px 0', borderTop: '1px solid #1e293b' }}>
          {score > 0 && (
            <div style={{ marginBottom: 12, textAlign: 'center' }}>
              <div style={{ fontSize: 10, color: '#475569', letterSpacing: '0.1em', marginBottom: 4 }}>CAPACITY</div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: score < 40 ? '#ef4444' : score < 65 ? '#f59e0b' : '#22c55e' }}>{score}</div>
            </div>
          )}
          <button onClick={analyze}
            style={{
              width: '100%', padding: '12px 0', background: '#c8a96e', color: '#070d1a',
              border: 'none', borderRadius: 4, cursor: loading ? 'wait' : 'pointer',
              fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', fontFamily: 'inherit',
            }}>
            {loading ? 'ANALYZING...' : '→ ANALYZE'}
          </button>
          {saving && <div style={{ marginTop: 8, fontSize: 10, color: '#64748b', textAlign: 'center', letterSpacing: '0.08em' }}>SAVING TO SHEET...</div>}
          {saved && <div style={{ marginTop: 8, fontSize: 10, color: '#22c55e', textAlign: 'center', letterSpacing: '0.08em' }}>✓ SAVED TO SHEET</div>}
          {saveError && <div style={{ marginTop: 8, fontSize: 10, color: '#ef4444', textAlign: 'center', lineHeight: 1.5 }}>{saveError}</div>}
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '32px 40px' }}>
        {showAnalysis ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
              <button onClick={() => setShowAnalysis(false)}
                style={{ background: 'none', border: '1px solid #1e293b', color: '#64748b', padding: '6px 12px', borderRadius: 4, cursor: 'pointer', fontSize: 11, fontFamily: 'inherit' }}>
                ← BACK
              </button>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: '#e2e8f0' }}>Today's Diagnosis</div>
            </div>
            <ScoreGauge score={score} />
            <AnalysisDisplay text={analysis} loading={loading} />
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, color: '#e2e8f0', marginBottom: 4 }}>{activeSection.label}</div>
              <div style={{ width: 40, height: 2, background: '#c8a96e' }} />
            </div>
            {activeSection.fields.map(f => renderField(f, data, setValue))}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32, paddingTop: 24, borderTop: '1px solid #1e293b' }}>
              {activeIdx > 0
                ? <button onClick={() => setActive(SECTIONS[activeIdx - 1].id)} style={{ background: 'none', border: '1px solid #1e293b', color: '#64748b', padding: '8px 16px', borderRadius: 4, cursor: 'pointer', fontSize: 11, fontFamily: 'inherit' }}>← PREV</button>
                : <div />}
              {activeIdx < SECTIONS.length - 1
                ? <button onClick={() => setActive(SECTIONS[activeIdx + 1].id)} style={{ background: '#1e293b', border: 'none', color: '#e2e8f0', padding: '8px 16px', borderRadius: 4, cursor: 'pointer', fontSize: 11, fontFamily: 'inherit' }}>NEXT →</button>
                : <button onClick={analyze} style={{ background: '#c8a96e', border: 'none', color: '#070d1a', padding: '8px 20px', borderRadius: 4, cursor: 'pointer', fontSize: 11, fontWeight: 700, fontFamily: 'inherit' }}>ANALYZE →</button>
              }
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
