export function AnalysisDisplay({ text, loading }) {
  if (loading) return (
    <div style={{ textAlign: 'center', padding: '60px 0' }}>
      <div style={{ fontSize: 13, color: '#475569', letterSpacing: '0.1em' }}>READING YOUR DATA...</div>
      <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center', gap: 6 }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#c8a96e', animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
        ))}
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:0.3} 50%{opacity:1} }`}</style>
    </div>
  )
  if (!text) return null
  const sections = text.split(/\*\*([^*]+)\*\*/g)
  const result = []
  for (let i = 0; i < sections.length; i++) {
    if (i % 2 === 1) {
      result.push(<div key={i} style={{ color: '#c8a96e', fontWeight: 700, fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 28, marginBottom: 10, borderLeft: '2px solid #c8a96e', paddingLeft: 12 }}>{sections[i]}</div>)
    } else if (sections[i].trim()) {
      sections[i].trim().split('\n').forEach((line, j) => {
        if (line.trim().startsWith('- ')) {
          result.push(<div key={`${i}-${j}`} style={{ display: 'flex', gap: 10, marginBottom: 6 }}><span style={{ color: '#c8a96e', flexShrink: 0 }}>—</span><span style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.8 }}>{line.replace(/^- /, '')}</span></div>)
        } else if (line.trim()) {
          result.push(<p key={`${i}-${j}`} style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.9, margin: '0 0 6px' }}>{line}</p>)
        }
      })
    }
  }
  return <div style={{ background: '#0a1220', border: '1px solid #1e293b', borderRadius: 6, padding: '28px 32px', marginTop: 8 }}>{result}</div>
}
