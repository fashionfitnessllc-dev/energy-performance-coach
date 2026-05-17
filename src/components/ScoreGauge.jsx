export function ScoreGauge({ score, size = 130 }) {
  const color = score < 40 ? '#ef4444' : score < 65 ? '#f59e0b' : '#22c55e'
  const label = score < 40 ? 'LOW CAPACITY' : score < 65 ? 'MODERATE' : 'HIGH CAPACITY'
  const r = 54
  const circumference = 2 * Math.PI * r
  const offset = circumference - (score / 100) * circumference
  return (
    <div style={{ textAlign: 'center', padding: '24px 0 12px' }}>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <svg width={size} height={size} viewBox="0 0 130 130">
          <circle cx={65} cy={65} r={r} fill="none" stroke="#1e293b" strokeWidth={10} />
          <circle cx={65} cy={65} r={r} fill="none" stroke={color} strokeWidth={10}
            strokeDasharray={circumference} strokeDashoffset={offset}
            strokeLinecap="round" transform="rotate(-90 65 65)"
            style={{ transition: 'stroke-dashoffset 0.8s ease, stroke 0.4s' }} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color, lineHeight: 1 }}>{score || '—'}</span>
          {score > 0 && <span style={{ fontSize: 10, color: '#475569', letterSpacing: '0.1em' }}>/ 100</span>}
        </div>
      </div>
      {score > 0 && <div style={{ marginTop: 8, fontSize: 12, letterSpacing: '0.15em', color, fontWeight: 700 }}>{label}</div>}
    </div>
  )
}
