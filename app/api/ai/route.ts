import { NextResponse } from 'next/server'

async function fetchWithRetry(url: string, options: RequestInit, retries = 3): Promise<Response> {
  for (let i = 0; i < retries; i++) {
    const res = await fetch(url, options)
    if (res.status === 429 && i < retries - 1) {
      await new Promise((r) => setTimeout(r, (i + 1) * 2000))
      continue
    }
    return res
  }
  return fetch(url, options)
}

const sampleSkills = ['JavaScript', 'React', 'Node.js', 'Python', 'TypeScript', 'AWS', 'Docker', 'MongoDB', 'PostgreSQL', 'GraphQL']
const sampleCompanies = ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'Paytm', 'Zomato', 'Razorpay']
const sampleRoles = ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'DevOps Engineer', 'Data Scientist']
const sampleSchools = ['IIT Delhi', 'IIT Bombay', 'NIT Trichy', 'Delhi University', 'BITS Pilani']
const sampleDegrees = ['B.Tech', 'M.Tech', 'B.Sc', 'BCA', 'MCA', 'MBA']

function generateFallback(prompt: string) {
  const lower = prompt.toLowerCase()
  const hasExp = /\d+\s*years?/.exec(prompt)
  const years = hasExp ? parseInt(hasExp[0]) : 3

  const matchedSkills = sampleSkills.filter((s) => lower.includes(s.toLowerCase()))
  const matchedCompanies = sampleCompanies.filter((s) => lower.includes(s.toLowerCase()))
  const matchedRoles = sampleRoles.filter((s) => lower.includes(s.toLowerCase()))

  const skills = matchedSkills.length > 0 ? matchedSkills : sampleSkills.slice(0, 4)
  const company = matchedCompanies[0] || sampleCompanies[Math.floor(Math.random() * sampleCompanies.length)]
  const role = matchedRoles[0] || sampleRoles[Math.floor(Math.random() * sampleRoles.length)]

  return {
    summary: `${role} with ${years}+ years of experience in building scalable web applications using ${skills.slice(0, 3).join(', ')}. Passionate about solving complex problems and delivering high-quality software.`,
    experience: [
      { company, role, duration: `20${24 - years}-Present`, description: `Led development of key features serving 100K+ users. Built and maintained microservices architecture. Improved performance by 40%.` },
      { company: sampleCompanies[Math.floor(Math.random() * sampleCompanies.length)], role: 'Junior Developer', duration: `20${22 - Math.min(2, years)}-20${24 - Math.min(2, years)}`, description: `Developed and maintained web applications using ${skills.slice(0, 2).join(', ')}. Collaborated with cross-functional teams.` },
    ],
    education: [
      { school: sampleSchools[Math.floor(Math.random() * sampleSchools.length)], degree: sampleDegrees[Math.floor(Math.random() * sampleDegrees.length)], year: `${2020 - years}` },
    ],
    skills,
  }
}

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json()

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ text: JSON.stringify(generateFallback(prompt)), fallback: true })
    }

    const res = await fetchWithRetry(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
        }),
      }
    )

    const data = await res.json()

    if (!res.ok) {
      return NextResponse.json({ text: JSON.stringify(generateFallback(prompt)), fallback: true })
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || JSON.stringify(generateFallback(prompt))

    return NextResponse.json({ text, fallback: false })
  } catch (err) {
    return NextResponse.json({ text: JSON.stringify(generateFallback('')), fallback: true })
  }
}
