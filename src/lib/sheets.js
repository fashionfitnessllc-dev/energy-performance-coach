const SHEET_ID = import.meta.env.VITE_SHEET_ID
const CLIENT_EMAIL = import.meta.env.VITE_GOOGLE_CLIENT_EMAIL
const PRIVATE_KEY = import.meta.env.VITE_GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n')
const SHEET_NAME = 'Log'

// Convert a string to base64url
function toBase64Url(str) {
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function toBase64UrlUint8(bytes) {
  let binary = ''
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i])
  return toBase64Url(binary)
}

// Generate a signed JWT for Google API auth
async function getJWT() {
  const now = Math.floor(Date.now() / 1000)
  const header = toBase64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const payload = toBase64Url(JSON.stringify({
    iss: CLIENT_EMAIL,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now,
  }))

  const signingInput = `${header}.${payload}`

  // Import the private key
  const pemBody = PRIVATE_KEY
    .replace('-----BEGIN PRIVATE KEY-----', '')
    .replace('-----END PRIVATE KEY-----', '')
    .replace(/\s/g, '')
  const derBuffer = Uint8Array.from(atob(pemBody), c => c.charCodeAt(0))

  const cryptoKey = await crypto.subtle.importKey(
    'pkcs8',
    derBuffer,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  )

  const encoder = new TextEncoder()
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', cryptoKey, encoder.encode(signingInput))
  const sig = toBase64UrlUint8(new Uint8Array(signature))

  return `${signingInput}.${sig}`
}

// Exchange JWT for an access token
async function getAccessToken() {
  const jwt = await getJWT()
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${jwt}`,
  })
  const json = await res.json()
  if (!json.access_token) throw new Error('Failed to get access token: ' + JSON.stringify(json))
  return json.access_token
}

// Ensure the Log sheet exists with headers
async function ensureSheet(token) {
  // Get spreadsheet metadata
  const metaRes = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  const meta = await metaRes.json()
  const sheets = meta.sheets || []
  const exists = sheets.some(s => s.properties.title === SHEET_NAME)

  if (!exists) {
    // Create the Log sheet
    await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}:batchUpdate`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ requests: [{ addSheet: { properties: { title: SHEET_NAME } } }] }),
    })

    // Add headers
    const headers = [
      'Date', 'Timestamp', 'Capacity Score',
      'Sleep Hours', 'Sleep Quality', 'Wake Feeling',
      'Energy Level', 'Motivation to Train', 'Soreness Level', 'Physical Readiness',
      'Mental Clarity', 'Stress Level', 'Anxiety Level', 'Emotional State',
      'NS State', 'Stress Sources', 'Performance State',
      'Protein Compliance', 'Hydration', 'Caffeine',
      'Planned Workout', 'Plan Makes Sense', 'Training Motivation',
      'Top Business Demands', 'High Leverage Tasks', 'Low Value Tasks', 'Avoiding',
      'Family Needs', 'Presence Opportunity', 'Absence Risk',
      'Heaviest', 'Most Thought About', 'Biggest Drain', 'Bad Temptation',
      'Biggest Wins', 'Must Get Done', 'Cut or Delay',
      'AI Analysis',
    ]

    await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${SHEET_NAME}!A1:append?valueInputOption=RAW`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ values: [headers] }),
    })
  }
}

export async function appendCheckin(data, score, analysis) {
  const token = await getAccessToken()
  await ensureSheet(token)

  const now = new Date()
  const row = [
    now.toLocaleDateString('en-US'),
    now.toLocaleTimeString('en-US'),
    score,
    data.sleepHours || '',
    data.sleepQuality || '',
    data.wakeFeeling || '',
    data.energyLevel || '',
    data.motivationTrain || '',
    data.sorenessLevel || '',
    data.physicalReadiness || '',
    data.mentalClarity || '',
    data.stressLevel || '',
    data.anxietyLevel || '',
    data.emotionalState || '',
    data.nsState || '',
    Array.isArray(data.stressSources) ? data.stressSources.join(', ') : '',
    data.performanceState || '',
    data.proteinCompliance || '',
    data.hydration || '',
    data.caffeineIntake || '',
    data.plannedWorkout || '',
    data.planMakesSense || '',
    data.trainingMotivation || '',
    data.topBusinessDemands || '',
    data.highLeverageTasks || '',
    data.lowValueTasks || '',
    data.avoiding || '',
    data.familyNeeds || '',
    data.presenceOpportunity || '',
    Array.isArray(data.absenceRisk) ? data.absenceRisk.join(', ') : '',
    data.heaviest || '',
    data.mostThoughtAbout || '',
    data.biggestDrain || '',
    data.badTemptation || '',
    data.biggestWins || '',
    data.mustGetDone || '',
    data.cutOrDelay || '',
    analysis || '',
  ]

  await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${SHEET_NAME}!A1:append?valueInputOption=RAW`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ values: [row] }),
  })
}

export async function fetchCheckins() {
  const token = await getAccessToken()
  await ensureSheet(token)

  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${SHEET_NAME}!A1:ZZ`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  const json = await res.json()
  const rows = json.values || []
  if (rows.length < 2) return []

  const headers = rows[0]
  return rows.slice(1).reverse().map((row, i) => {
    const obj = {}
    headers.forEach((h, j) => { obj[h] = row[j] || '' })
    obj._id = i
    return obj
  })
}
