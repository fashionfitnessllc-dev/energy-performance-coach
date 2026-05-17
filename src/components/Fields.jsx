export function SliderField({ id, label, min, max, value, onChange }) {
  const val = value ?? Math.round((min + max) / 2)
  const pct = ((val - min) / (max - min)) * 100
  const color = pct < 33 ? '#ef4444' : pct < 66 ? '#f59e0b' : '#22c55e'
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <label style={{ fontSize: 13, color: '#94a3b8', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{label}</label>
        <span style={{ fontSize: 22, fontFamily: "'DM Serif Display', serif", color }}>{val}</span>
      </div>
      <div style={{ position: 'relative', height: 6, background: '#1e293b', borderRadius: 3 }}>
        <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${pct}%`, background: color, borderRadius: 3, transition: 'width 0.1s' }} />
        <input type="range" min={min} max={max} value={val}
          onChange={e => onChange(id, Number(e.target.value))}
          style={{ position: 'absolute', inset: 0, opacity: 0, width: '100%', cursor: 'pointer', margin: 0 }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3 }}>
        <span style={{ fontSize: 11, color: '#475569' }}>{min}</span>
        <span style={{ fontSize: 11, color: '#475569' }}>{max}</span>
      </div>
    </div>
  )
}

export function SelectField({ id, label, options, value, onChange }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontSize: 13, color: '#94a3b8', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 8 }}>{label}</label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {options.map(opt => (
          <button key={opt} onClick={() => onChange(id, opt)} style={{
            padding: '7px 14px', borderRadius: 4, fontSize: 13, cursor: 'pointer', transition: 'all 0.15s',
            background: value === opt ? '#c8a96e' : 'transparent',
            color: value === opt ? '#0a0f1e' : '#64748b',
            border: value === opt ? '1px solid #c8a96e' : '1px solid #1e293b',
            fontWeight: value === opt ? 700 : 400, fontFamily: 'inherit',
          }}>{opt}</button>
        ))}
      </div>
    </div>
  )
}

export function MultiCheckField({ id, label, options, value = [], onChange }) {
  const toggle = opt => {
    const current = value || []
    onChange(id, current.includes(opt) ? current.filter(x => x !== opt) : [...current, opt])
  }
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontSize: 13, color: '#94a3b8', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 8 }}>{label}</label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {options.map(opt => {
          const checked = (value || []).includes(opt)
          return (
            <button key={opt} onClick={() => toggle(opt)} style={{
              padding: '7px 14px', borderRadius: 4, fontSize: 13, cursor: 'pointer', transition: 'all 0.15s',
              background: checked ? '#c8a96e22' : 'transparent',
              color: checked ? '#c8a96e' : '#64748b',
              border: checked ? '1px solid #c8a96e' : '1px solid #1e293b',
              fontFamily: 'inherit',
            }}>{checked ? '✓ ' : ''}{opt}</button>
          )
        })}
      </div>
    </div>
  )
}

export function TextField({ id, label, type, placeholder, value, onChange }) {
  const isTextarea = type === 'textarea'
  const base = {
    width: '100%', background: '#0d1526', border: '1px solid #1e293b', borderRadius: 4,
    color: '#e2e8f0', fontSize: 14, padding: '10px 12px', outline: 'none',
    resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box',
  }
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontSize: 13, color: '#94a3b8', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 8 }}>{label}</label>
      {isTextarea
        ? <textarea rows={3} placeholder={placeholder} value={value || ''} onChange={e => onChange(id, e.target.value)} style={base} />
        : <input type={type || 'text'} placeholder={placeholder} value={value || ''} onChange={e => onChange(id, e.target.value)} style={{ ...base, height: 40 }} />
      }
    </div>
  )
}

export function renderField(field, data, setValue) {
  const props = { id: field.id, label: field.label, value: data[field.id], onChange: setValue }
  if (field.type === 'slider') return <SliderField key={field.id} {...props} min={field.min} max={field.max} />
  if (field.type === 'select') return <SelectField key={field.id} {...props} options={field.options} />
  if (field.type === 'multicheck') return <MultiCheckField key={field.id} {...props} options={field.options} />
  return <TextField key={field.id} {...props} type={field.type} placeholder={field.placeholder} />
}
