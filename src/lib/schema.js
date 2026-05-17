export const SECTIONS = [
  {
    id: 'sleep', label: '01 — Sleep', icon: '◑',
    fields: [
      { id: 'sleepHours', label: 'Hours slept', type: 'number', placeholder: '7.5' },
      { id: 'sleepQuality', label: 'Sleep quality', type: 'slider', min: 1, max: 10 },
      { id: 'wakeFeeling', label: 'Wake-up feeling', type: 'select', options: ['Restored', 'Heavy', 'Wired', 'Anxious', 'Exhausted'] },
      { id: 'wakeTime', label: 'Wake-up time', type: 'time' },
    ],
  },
  {
    id: 'physical', label: '02 — Physical Readiness', icon: '⚡',
    fields: [
      { id: 'energyLevel', label: 'Energy level', type: 'slider', min: 1, max: 10 },
      { id: 'motivationTrain', label: 'Motivation to train', type: 'slider', min: 1, max: 10 },
      { id: 'sorenessLevel', label: 'Soreness level', type: 'slider', min: 1, max: 10 },
      { id: 'physicalReadiness', label: 'Physical readiness', type: 'select', options: ['Push hard', 'Maintain', 'Go light', 'Recover'] },
      { id: 'physicalNotes', label: 'Pain, tightness, illness, or unusual fatigue?', type: 'textarea', placeholder: 'Describe anything relevant...' },
    ],
  },
  {
    id: 'mental', label: '03 — Mental & Emotional', icon: '◎',
    fields: [
      { id: 'mentalClarity', label: 'Mental clarity', type: 'slider', min: 1, max: 10 },
      { id: 'stressLevel', label: 'Stress level', type: 'slider', min: 1, max: 10 },
      { id: 'anxietyLevel', label: 'Anxiety level', type: 'slider', min: 1, max: 10 },
      { id: 'emotionalState', label: 'Current emotional state', type: 'select', options: ['Calm', 'Focused', 'Overwhelmed', 'Irritable', 'Discouraged', 'Scattered', 'Avoidant'] },
    ],
  },
  {
    id: 'nervous', label: '04 — Nervous System Load', icon: '〜',
    fields: [
      { id: 'nsState', label: 'Nervous system state', type: 'select', options: ['Regulated', 'Stimulated', 'Flat', 'Tense', 'Fried'] },
      { id: 'stressSources', label: 'Stress sources (check all that apply)', type: 'multicheck', options: ['Business', 'Marriage', 'Family', 'Finances', 'Lack of recovery'] },
      { id: 'performanceState', label: 'Current performance state', type: 'select', options: ['Ready to perform', 'Forcing it', 'Surviving', 'Shutting down'] },
    ],
  },
  {
    id: 'nutrition', label: '05 — Nutrition & Recovery', icon: '◈',
    fields: [
      { id: 'proteinCompliance', label: 'Protein / nutrition compliance yesterday', type: 'select', options: ['Dialed in', 'Mostly good', 'Inconsistent', 'Poor'] },
      { id: 'hydration', label: 'Hydration', type: 'select', options: ['Well hydrated', 'Moderate', 'Dehydrated'] },
      { id: 'caffeineIntake', label: 'Caffeine intake (cups or mg)', type: 'text', placeholder: 'e.g. 2 cups coffee' },
      { id: 'recoveryMistakes', label: 'Recovery mistakes yesterday?', type: 'textarea', placeholder: 'Overeating, alcohol, bad sleep habits...' },
      { id: 'recoveryWins', label: 'What supported recovery well?', type: 'textarea', placeholder: 'Stretching, early sleep, nutrition...' },
    ],
  },
  {
    id: 'training', label: '06 — Training', icon: '▲',
    fields: [
      { id: 'plannedWorkout', label: "Today's planned workout", type: 'textarea', placeholder: 'Describe the planned session...' },
      { id: 'planMakesSense', label: 'Does that plan still make sense?', type: 'select', options: ['Yes — execute as planned', 'Modify it', 'Go lighter', 'Skip and recover'] },
      { id: 'trainingMotivation', label: 'Why am I training today?', type: 'select', options: ['Truly ready and want to push', 'Maintaining momentum', 'Afraid of losing progress', 'Obligation / habit'] },
    ],
  },
  {
    id: 'business', label: '07 — Business Load', icon: '◻',
    fields: [
      { id: 'topBusinessDemands', label: 'Top business demands today', type: 'textarea', placeholder: 'List your main tasks...' },
      { id: 'highLeverageTasks', label: 'Revenue-producing / high leverage tasks', type: 'textarea', placeholder: 'What actually moves the needle...' },
      { id: 'lowValueTasks', label: 'Low value / reactive tasks', type: 'textarea', placeholder: 'What can wait or be delegated...' },
      { id: 'avoiding', label: 'What am I avoiding that actually matters?', type: 'textarea', placeholder: 'Be honest here...' },
    ],
  },
  {
    id: 'family', label: '08 — Marriage & Family', icon: '♡',
    fields: [
      { id: 'familyNeeds', label: 'What does my wife / family need from me today?', type: 'textarea', placeholder: 'Be specific...' },
      { id: 'presenceOpportunity', label: 'Where do I need to show up better?', type: 'select', options: ['More present', 'Calmer', 'More patient', 'More engaged', 'All of the above'] },
      { id: 'absenceRisk', label: 'Am I at risk of becoming...', type: 'multicheck', options: ['Unavailable', 'Distracted', 'Short-tempered', 'Emotionally absent'] },
    ],
  },
  {
    id: 'pressure', label: '09 — Pressure Points', icon: '◉',
    fields: [
      { id: 'heaviest', label: 'What feels heaviest right now?', type: 'textarea', placeholder: "Don't filter this. Say it plainly." },
      { id: 'mostThoughtAbout', label: 'What am I thinking about most?', type: 'textarea', placeholder: '' },
      { id: 'biggestDrain', label: 'What is draining me the most?', type: 'textarea', placeholder: '' },
      { id: 'badTemptation', label: 'What am I tempted to do that may be a bad decision?', type: 'textarea', placeholder: 'Be honest.' },
    ],
  },
  {
    id: 'intention', label: "10 — Today's Intention", icon: '→',
    fields: [
      { id: 'biggestWins', label: "If today goes well, the 1–3 biggest wins are...", type: 'textarea', placeholder: 'Be specific and ambitious.' },
      { id: 'mustGetDone', label: 'What absolutely must get done?', type: 'textarea', placeholder: '' },
      { id: 'cutOrDelay', label: 'What can be cut, postponed, or delegated?', type: 'textarea', placeholder: '' },
    ],
  },
]

export function computeScore(data) {
  let points = 0, total = 0
  const add = (val, max, weight = 1) => {
    if (val !== undefined && val !== null && val !== '') {
      points += (val / max) * 10 * weight; total += 10 * weight
    }
  }
  const addInverse = (val, max, weight = 1) => {
    if (val !== undefined && val !== null && val !== '') {
      points += ((max - val + 1) / max) * 10 * weight; total += 10 * weight
    }
  }
  add(data.sleepHours ? Math.min(data.sleepHours, 9) / 9 * 10 : undefined, 10, 2)
  add(data.sleepQuality, 10, 2)
  add(data.energyLevel, 10, 2)
  add(data.motivationTrain, 10, 1)
  addInverse(data.sorenessLevel, 10, 1)
  add(data.mentalClarity, 10, 2)
  addInverse(data.stressLevel, 10, 2)
  addInverse(data.anxietyLevel, 10, 1)
  if (total === 0) return 0
  return Math.round((points / total) * 100)
}

export function buildPrompt(data) {
  const lines = []
  SECTIONS.forEach(sec => {
    lines.push(`\n### ${sec.label}`)
    sec.fields.forEach(f => {
      const val = data[f.id]
      if (val !== undefined && val !== null && val !== '')
        lines.push(`${f.label}: ${Array.isArray(val) ? val.join(', ') : val}`)
    })
  })
  return `You are an elite AI Energy Coach — direct, honest, and data-driven. You do not motivate generically. You diagnose accurately and prescribe intelligently.

Here is my daily check-in data:
${lines.join('\n')}

Analyze everything and respond EXACTLY in this structure:

**WHAT'S REALLY GOING ON**
Give me the real diagnosis. Name what is actually happening — fatigue, under-recovery, overload, anxiety, avoidance, emotional spillover, or something else. Do not soften it.

**WHAT MATTERS MOST TODAY**
Tell me the single most important thing I need to protect or solve today.

**WHAT TO DO NOW**
Give clear, specific direction across each of these (use sub-bullets):
- Training
- Work output
- Recovery
- Nutrition
- Marriage / Family presence

**WHAT TO AVOID**
Call out the 3–5 biggest traps, poor decisions, or forms of self-sabotage for today. Be blunt.

**NON-NEGOTIABLE WIN**
One sentence. The single thing that makes today successful no matter what else happens.

**SET UP TOMORROW**
Exactly what I should do tonight to improve tomorrow's energy, clarity, and performance.

Rules: Be direct. Do not coddle. Do not let me hide behind excuses. Do not let me act tough when I need recovery. Protect long-term performance, marriage, and family leadership above all.`
}
