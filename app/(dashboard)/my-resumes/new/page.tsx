'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import TemplatePreview from '@/components/TemplatePreview'

const templates = [
  { id: 'modern-pro', name: 'Modern Professional', style: 'Modern', color: 'from-violet-500 to-purple-600' },
  { id: 'modern-min', name: 'Modern Minimalist', style: 'Modern', color: 'from-blue-500 to-cyan-600' },
  { id: 'pro-min', name: 'Professional Minimalist', style: 'Minimal', color: 'from-zinc-600 to-zinc-800' },
  { id: 'creative', name: 'Creative Expert', style: 'Creative', color: 'from-amber-500 to-orange-600' },
]

type Mode = 'ai' | 'manual'

type ExpItem = { company: string; role: string; duration: string; description: string }
type EduItem = { school: string; degree: string; year: string }

const emptyResume = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  summary: '',
  experience: [] as ExpItem[],
  education: [] as EduItem[],
  skills: [] as string[],
}

export default function NewResumePage() {
  const [step, setStep] = useState<'info' | 'mode' | 'edit' | 'preview'>('info')
  const [selectedTemplate, setSelectedTemplate] = useState<string>('modern-pro')
  const [mode, setMode] = useState<Mode>('ai')
  const [aiInput, setAiInput] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [resume, setResume] = useState(emptyResume)
  const [skillInput, setSkillInput] = useState('')
  const previewRef = useRef<HTMLDivElement>(null)

  const update = (f: string, v: string) => setResume((prev) => ({ ...prev, [f]: v }))

  const addExp = () => setResume((prev) => ({ ...prev, experience: [...prev.experience, { company: '', role: '', duration: '', description: '' }] }))

  const updateExp = (i: number, f: keyof ExpItem, v: string) => {
    setResume((prev) => {
      const e = [...prev.experience]
      e[i] = { ...e[i], [f]: v }
      return { ...prev, experience: e }
    })
  }

  const removeExp = (i: number) => setResume((prev) => ({ ...prev, experience: prev.experience.filter((_, j) => j !== i) }))

  const addEdu = () => setResume((prev) => ({ ...prev, education: [...prev.education, { school: '', degree: '', year: '' }] }))

  const updateEdu = (i: number, f: keyof EduItem, v: string) => {
    setResume((prev) => {
      const e = [...prev.education]
      e[i] = { ...e[i], [f]: v }
      return { ...prev, education: e }
    })
  }

  const removeEdu = (i: number) => setResume((prev) => ({ ...prev, education: prev.education.filter((_, j) => j !== i) }))

  const addSkill = () => {
    const s = skillInput.trim()
    if (s && !resume.skills.includes(s)) {
      setResume((prev) => ({ ...prev, skills: [...prev.skills, s] }))
      setSkillInput('')
    }
  }

  const removeSkill = (s: string) => setResume((prev) => ({ ...prev, skills: prev.skills.filter((sk) => sk !== s) }))

  const handleAiGenerate = async () => {
    if (!aiInput.trim()) return
    setAiLoading(true)
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate resume content based on this description: "${aiInput}". Return ONLY valid JSON with fields: summary (2-3 sentences), experience (array of {company, role, duration, description}), education (array of {school, degree, year}), skills (array). No markdown, no code blocks, just JSON. Do NOT include name, email, phone, or address.`,
        }),
      })
      const data = await res.json()
      if (data.text) {
        const clean = data.text.replace(/^```(?:json)?\s*|```\s*$/g, '').trim()
        const parsed = JSON.parse(clean)
        setResume((prev) => ({
          ...prev,
          summary: parsed.summary || prev.summary,
          experience: parsed.experience?.length ? parsed.experience : prev.experience,
          education: parsed.education?.length ? parsed.education : prev.education,
          skills: parsed.skills?.length ? parsed.skills : prev.skills,
        }))
        setStep('preview')
      }
    } catch (err) {
      console.error('AI error:', err)
    }
    setAiLoading(false)
  }

  const generatePdf = async () => {
    const { default: jsPDF } = await import('jspdf')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pw = pdf.internal.pageSize.getWidth()
    let y = 20
    const ml = 20
    const c = (text: string, size: number, style?: 'bold' | 'normal') => {
      pdf.setFont('helvetica', style || 'normal')
      pdf.setFontSize(size)
      return text
    }

    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(18)
    pdf.text(resume.fullName, ml, y)
    y += 6

    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(9)
    const contact = [resume.email, resume.phone, resume.address].filter(Boolean).join(' • ')
    if (contact) { pdf.text(contact, ml, y); y += 5 }

    if (resume.summary) {
      y += 3
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(10)
      pdf.text('PROFESSIONAL SUMMARY', ml, y)
      y += 4
      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(9)
      const lines = pdf.splitTextToSize(resume.summary, pw - ml * 2)
      pdf.text(lines, ml, y)
      y += lines.length * 4 + 3
    }

    const exps = resume.experience.filter(e => e.company)
    if (exps.length > 0) {
      y += 2
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(10)
      pdf.text('EXPERIENCE', ml, y)
      y += 5
      exps.forEach((exp) => {
        pdf.setFont('helvetica', 'bold')
        pdf.setFontSize(10)
        pdf.text(exp.role || '', ml, y)
        pdf.setFont('helvetica', 'normal')
        pdf.setFontSize(8)
        if (exp.duration) {
          const durW = pdf.getTextWidth(exp.duration)
          pdf.text(exp.duration, pw - ml - durW, y)
        }
        y += 4
        pdf.setFontSize(9)
        pdf.setTextColor(100, 50, 200)
        pdf.text(exp.company || '', ml, y)
        pdf.setTextColor(0, 0, 0)
        y += 4
        if (exp.description) {
          pdf.setFontSize(9)
          const descLines = pdf.splitTextToSize(exp.description, pw - ml * 2)
          pdf.text(descLines, ml, y)
          y += descLines.length * 4 + 3
        }
      })
    }

    const edus = resume.education.filter(e => e.school)
    if (edus.length > 0) {
      y += 2
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(10)
      pdf.text('EDUCATION', ml, y)
      y += 5
      edus.forEach((edu) => {
        pdf.setFont('helvetica', 'bold')
        pdf.setFontSize(10)
        pdf.text(edu.degree || '', ml, y)
        pdf.setFont('helvetica', 'normal')
        pdf.setFontSize(8)
        if (edu.year) {
          const yrW = pdf.getTextWidth(edu.year)
          pdf.text(edu.year, pw - ml - yrW, y)
        }
        y += 4
        pdf.setFontSize(9)
        pdf.setTextColor(100, 50, 200)
        pdf.text(edu.school || '', ml, y)
        pdf.setTextColor(0, 0, 0)
        y += 5
      })
    }

    if (resume.skills.filter(s => s).length > 0) {
      y += 2
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(10)
      pdf.text('SKILLS', ml, y)
      y += 5
      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(9)
      const skillText = resume.skills.filter(s => s).join(', ')
      const skillLines = pdf.splitTextToSize(skillText, pw - ml * 2)
      pdf.text(skillLines, ml, y)
    }

    const name = resume.fullName.trim() || 'Resume'
    pdf.save(`${name.replace(/\s+/g, '_')}_Resume.pdf`)
  }

  const handleDownload = async () => {
    await generatePdf()
  }

  const steps = [
    { key: 'info', label: 'Your Info' },
    { key: 'mode', label: 'Choose Method' },
    { key: 'edit', label: 'Edit Content' },
    { key: 'preview', label: 'Preview' },
  ]
  const svals = ['info', 'mode', 'edit', 'preview']
  const sidx = svals.indexOf(step)

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center gap-4">
          <Link href="/my-resumes" className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-sm transition-colors hover:bg-zinc-50">←</Link>
          <div>
            <h1 className="text-xl font-bold text-zinc-900 sm:text-2xl">Create New Resume</h1>
            <p className="text-sm text-zinc-500">AI generate ya khud likho — jo marzi</p>
          </div>
        </div>

        <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2">
          {steps.map((s, i) => {
            const si = svals.indexOf(s.key)
            const isActive = step === s.key
            const isDone = sidx > si
            return (
              <div key={s.key} className="flex items-center gap-2 shrink-0">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all ${isActive ? 'bg-violet-600 text-white shadow-md' : isDone ? 'bg-emerald-500 text-white' : 'bg-zinc-100 text-zinc-400'}`}>
                  {isDone ? '✓' : i + 1}
                </div>
                <span className={`text-sm font-medium ${isActive ? 'text-violet-700' : isDone ? 'text-emerald-600' : 'text-zinc-400'}`}>{s.label}</span>
                {i < steps.length - 1 && <span className="mx-1 h-px w-6 bg-zinc-200 sm:w-10" />}
              </div>
            )
          })}
        </div>

        {step === 'info' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-zinc-900">1. Choose Template</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {templates.map((t) => (
                  <button key={t.id} onClick={() => setSelectedTemplate(t.id)}
                    className={`rounded-xl border-2 p-2 text-center transition-all ${selectedTemplate === t.id ? 'border-violet-500 ring-2 ring-violet-200' : 'border-zinc-200 hover:border-zinc-300'}`}
                  >
                    <TemplatePreview id={t.id} />
                    <p className="mt-1 text-[10px] font-medium text-zinc-800">{t.name}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-zinc-900">2. Your Details</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Full Name</label>
                  <input type="text" value={resume.fullName} onChange={(e) => update('fullName', e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Email</label>
                  <input type="email" value={resume.email} onChange={(e) => update('email', e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Phone</label>
                  <input type="text" value={resume.phone} onChange={(e) => update('phone', e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Location</label>
                  <input type="text" value={resume.address} onChange={(e) => update('address', e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100" />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button onClick={() => setStep('mode')} className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105">
                Continue →
              </button>
            </div>
          </motion.div>
        )}

        {step === 'mode' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-zinc-900">Choose How to Create</h2>
              <p className="mt-1 text-sm text-zinc-500">Apne aap AI se banwao ya khud likho</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <button onClick={() => { setMode('ai'); setStep('edit') }}
                  className="group rounded-xl border-2 border-violet-200 bg-violet-50 p-6 text-left transition-all hover:border-violet-400 hover:shadow-md"
                >
                  <span className="text-3xl">🤖</span>
                  <h3 className="mt-3 text-lg font-bold text-zinc-900 group-hover:text-violet-700">AI Generate</h3>
                  <p className="mt-1 text-sm text-zinc-600">Apna experience describe karo aur AI ko resume banane do. Fastest option!</p>
                  <ul className="mt-3 space-y-1 text-sm text-zinc-500">
                    <li>✓ Describe your background</li>
                    <li>✓ AI writes everything</li>
                    <li>✓ Ready in seconds</li>
                  </ul>
                </button>
                <button onClick={() => { setMode('manual'); setStep('edit') }}
                  className="group rounded-xl border-2 border-zinc-200 bg-white p-6 text-left transition-all hover:border-zinc-400 hover:shadow-md"
                >
                  <span className="text-3xl">✍️</span>
                  <h3 className="mt-3 text-lg font-bold text-zinc-900 group-hover:text-zinc-700">Write Manually</h3>
                  <p className="mt-1 text-sm text-zinc-600">Khud sab kuch likho — experience, education, skills. Full control!</p>
                  <ul className="mt-3 space-y-1 text-sm text-zinc-500">
                    <li>✓ Add experience entries</li>
                    <li>✓ Add education details</li>
                    <li>✓ Add skills manually</li>
                  </ul>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <button onClick={() => setStep('info')} className="rounded-xl border border-zinc-200 bg-white px-6 py-2.5 text-sm font-medium text-zinc-600 transition-all hover:bg-zinc-50">← Back</button>
            </div>
          </motion.div>
        )}

        {step === 'edit' && mode === 'ai' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-zinc-900">Describe Your Experience</h2>
              <p className="mt-1 text-sm text-zinc-500">Apne baare mein batao — AI professional resume banayega</p>
              <textarea
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                rows={6}
                placeholder="Example: I'm a software developer with 5 years of experience in React and Node.js. I worked at Google on their cloud platform team from 2020-2023. I have a B.Tech from IIT Delhi..."
                className="mt-4 w-full rounded-lg border border-zinc-200 px-4 py-3 text-sm shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100"
              />
              <div className="mt-4 flex items-center justify-between">
                <p className="text-xs text-zinc-400">AI aapki details + description use karega</p>
                <button onClick={handleAiGenerate} disabled={aiLoading || !aiInput.trim()}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 disabled:opacity-50"
                >
                  {aiLoading ? '✨ Generating...' : '✨ Generate Resume'}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <button onClick={() => setStep('mode')} className="rounded-xl border border-zinc-200 bg-white px-6 py-2.5 text-sm font-medium text-zinc-600 transition-all hover:bg-zinc-50">← Back</button>
            </div>
          </motion.div>
        )}

        {step === 'edit' && mode === 'manual' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-zinc-900">Professional Summary</h2>
              <textarea value={resume.summary} onChange={(e) => update('summary', e.target.value)} rows={3} placeholder="Write a brief professional summary..." className="w-full rounded-lg border border-zinc-200 px-4 py-3 text-sm shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100" />
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-zinc-900">Experience</h2>
                <button onClick={addExp} className="text-sm font-medium text-violet-600 hover:text-violet-700">+ Add Experience</button>
              </div>
              <div className="mt-4 space-y-4">
                {resume.experience.length === 0 && <p className="text-sm text-zinc-400">No experience added yet. Click "+ Add Experience"</p>}
                {resume.experience.map((exp, i) => (
                  <div key={i} className="rounded-lg border border-zinc-100 bg-zinc-50 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-zinc-400 uppercase">#{i + 1}</span>
                      <button onClick={() => removeExp(i)} className="text-xs text-red-500 hover:text-red-600">Remove</button>
                    </div>
                    <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input type="text" value={exp.company} onChange={(e) => updateExp(i, 'company', e.target.value)} placeholder="Company" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-violet-400 focus:outline-none" />
                      <input type="text" value={exp.role} onChange={(e) => updateExp(i, 'role', e.target.value)} placeholder="Role" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-violet-400 focus:outline-none" />
                      <input type="text" value={exp.duration} onChange={(e) => updateExp(i, 'duration', e.target.value)} placeholder="Duration (e.g., 2020-2023)" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-violet-400 focus:outline-none" />
                      <input type="text" value={exp.description} onChange={(e) => updateExp(i, 'description', e.target.value)} placeholder="Description" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-violet-400 focus:outline-none sm:col-span-2" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-zinc-900">Education</h2>
                <button onClick={addEdu} className="text-sm font-medium text-violet-600 hover:text-violet-700">+ Add Education</button>
              </div>
              <div className="mt-4 space-y-4">
                {resume.education.length === 0 && <p className="text-sm text-zinc-400">No education added yet. Click "+ Add Education"</p>}
                {resume.education.map((edu, i) => (
                  <div key={i} className="rounded-lg border border-zinc-100 bg-zinc-50 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-zinc-400 uppercase">#{i + 1}</span>
                      <button onClick={() => removeEdu(i)} className="text-xs text-red-500 hover:text-red-600">Remove</button>
                    </div>
                    <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <input type="text" value={edu.school} onChange={(e) => updateEdu(i, 'school', e.target.value)} placeholder="School / University" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-violet-400 focus:outline-none" />
                      <input type="text" value={edu.degree} onChange={(e) => updateEdu(i, 'degree', e.target.value)} placeholder="Degree" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-violet-400 focus:outline-none" />
                      <input type="text" value={edu.year} onChange={(e) => updateEdu(i, 'year', e.target.value)} placeholder="Year" className="rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-violet-400 focus:outline-none" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-zinc-900">Skills</h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {resume.skills.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700">
                    {s}
                    <button onClick={() => removeSkill(s)} className="text-zinc-400 hover:text-red-500">×</button>
                  </span>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <input type="text" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addSkill()} placeholder="Type skill and press Enter" className="flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm focus:border-violet-400 focus:outline-none" />
                <button onClick={addSkill} className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700">Add</button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button onClick={() => setStep('mode')} className="rounded-xl border border-zinc-200 bg-white px-6 py-2.5 text-sm font-medium text-zinc-600 transition-all hover:bg-zinc-50">← Back</button>
              <button onClick={() => setStep('preview')} className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105">
                Preview →
              </button>
            </div>
          </motion.div>
        )}

        {step === 'preview' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
              <div>
                <h2 className="text-lg font-semibold text-zinc-900">Preview & Download</h2>
                <p className="text-sm text-zinc-500">{mode === 'ai' ? 'AI-generated' : 'Manual'} resume ready!</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setStep(mode === 'ai' ? 'edit' : 'edit')} className="rounded-lg border border-zinc-200 px-4 py-2 text-sm text-zinc-600 hover:bg-zinc-50">← Edit</button>
                <button onClick={handleDownload} className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105">
                  ⬇ Download PDF
                </button>
              </div>
            </div>

            <div ref={previewRef} className="overflow-hidden rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="border-b border-zinc-200 pb-4">
                <h1 className="text-2xl font-bold text-zinc-900">{resume.fullName || 'Your Name'}</h1>
                <p className="mt-1 text-sm text-zinc-500">
                  {resume.email || 'email@example.com'} {resume.phone && `• ${resume.phone}`} {resume.address && `• ${resume.address}`}
                </p>
              </div>
              {resume.summary && (
                <div className="mt-4">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Professional Summary</h2>
                  <p className="mt-1 text-sm text-zinc-700">{resume.summary}</p>
                </div>
              )}
              {resume.experience.filter(e => e.company).length > 0 && (
                <div className="mt-4">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Experience</h2>
                  <div className="mt-2 space-y-3">
                    {resume.experience.filter(e => e.company).map((exp, i) => (
                      <div key={i}>
                        <div className="flex items-baseline justify-between">
                          <h3 className="font-medium text-zinc-900">{exp.role}</h3>
                          <span className="text-xs text-zinc-400">{exp.duration}</span>
                        </div>
                        <p className="text-sm text-violet-600">{exp.company}</p>
                        {exp.description && <p className="text-sm text-zinc-600">{exp.description}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {resume.education.filter(e => e.school).length > 0 && (
                <div className="mt-4">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Education</h2>
                  <div className="mt-2 space-y-2">
                    {resume.education.filter(e => e.school).map((edu, i) => (
                      <div key={i} className="flex items-baseline justify-between">
                        <div>
                          <h3 className="font-medium text-zinc-900">{edu.degree}</h3>
                          <p className="text-sm text-violet-600">{edu.school}</p>
                        </div>
                        <span className="text-xs text-zinc-400">{edu.year}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {resume.skills.filter(s => s).length > 0 && (
                <div className="mt-4">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Skills</h2>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {resume.skills.filter(s => s).map((skill, i) => (
                      <span key={i} className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">{skill}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
