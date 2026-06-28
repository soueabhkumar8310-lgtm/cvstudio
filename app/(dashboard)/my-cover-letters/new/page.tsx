'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import TemplatePreview from '@/components/TemplatePreview'

const templates = [
  { id: 'standard', name: 'Standard Professional', style: 'Professional', color: 'from-blue-500 to-cyan-600' },
  { id: 'modern', name: 'Modern Clean', style: 'Modern', color: 'from-violet-500 to-purple-600' },
  { id: 'minimal', name: 'Minimal Elegant', style: 'Minimal', color: 'from-zinc-600 to-zinc-800' },
  { id: 'creative', name: 'Creative Impact', style: 'Creative', color: 'from-amber-500 to-orange-600' },
]

const emptyForm = {
  recipientName: '',
  companyName: '',
  position: '',
  yourName: '',
  body: '',
}

export default function NewCoverLetterPage() {
  const [step, setStep] = useState<'info' | 'mode' | 'edit' | 'preview'>('info')
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [mode, setMode] = useState<'ai' | 'manual'>('ai')
  const [aiGenerating, setAiGenerating] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [aiInput, setAiInput] = useState('')
  const previewRef = useRef<HTMLDivElement>(null)

  const update = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }))

  const handleAiGenerate = async () => {
    if (!aiInput.trim()) return
    setAiGenerating(true)
    setMode('ai')
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Write a professional cover letter for ${form.yourName || 'a candidate'} applying for the ${form.position || 'position'} at ${form.companyName || 'the company'}. Recipient: ${form.recipientName || 'Hiring Manager'}. Return ONLY the letter body text with proper formatting and line breaks. No markdown, no code blocks, just plain text.`,
        }),
      })
      const data = await res.json()
      if (data.text) {
        setForm((prev) => ({ ...prev, body: data.text.replace(/^```[\s\S]*?```/g, '').trim() }))
      }
    } catch (err) {
      console.error('AI generation failed:', err)
    }
    setAiGenerating(false)
  }

  const handleDownload = async () => {
    const { default: jsPDF } = await import('jspdf')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pw = pdf.internal.pageSize.getWidth()
    let y = 25
    const ml = 25

    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(22)
    pdf.text(form.yourName || 'Your Name', ml, y)
    y += 8
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(10)
    pdf.text(`Date: ${new Date().toLocaleDateString()}`, ml, y)
    y += 6
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(10)
    pdf.text(form.recipientName || 'Hiring Manager', ml, y)
    y += 4
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(10)
    pdf.text(form.companyName || '', ml, y)
    y += 8
    pdf.text(`Dear ${form.recipientName || 'Hiring Manager'},`, ml, y)
    y += 8

    if (form.body) {
      const lines = pdf.splitTextToSize(form.body, pw - ml * 2)
      pdf.text(lines, ml, y)
      y += lines.length * 5 + 6
    }

    y = Math.max(y, pdf.internal.pageSize.getHeight() - 30)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(10)
    pdf.text('Sincerely,', ml, y)
    y += 6
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(12)
    pdf.text(form.yourName || 'Your Name', ml, y)

    const name = form.yourName.trim() || 'Cover_Letter'
    pdf.save(`${name.replace(/\s+/g, '_')}_Cover_Letter.pdf`)
  }

  const steps = [
    { key: 'info', label: 'Details' },
    { key: 'mode', label: 'Choose Method' },
    { key: 'edit', label: 'Write' },
    { key: 'preview', label: 'Preview' },
  ]
  const svals = ['info', 'mode', 'edit', 'preview']
  const sidx = svals.indexOf(step)

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center gap-4">
          <Link href="/my-cover-letters" className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-sm transition-colors hover:bg-zinc-50">←</Link>
          <div>
            <h1 className="text-xl font-bold text-zinc-900 sm:text-2xl">Create New Cover Letter</h1>
            <p className="text-sm text-zinc-500">AI generate ya khud likho</p>
          </div>
        </div>

        <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2">
          {steps.map((s, i) => {
            const si = svals.indexOf(s.key)
            const isActive = step === s.key
            const isDone = sidx > si
            return (
              <div key={s.key} className="flex items-center gap-2 shrink-0">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all ${isActive ? 'bg-blue-600 text-white shadow-md' : isDone ? 'bg-emerald-500 text-white' : 'bg-zinc-100 text-zinc-400'}`}>
                  {isDone ? '✓' : i + 1}
                </div>
                <span className={`text-sm font-medium ${isActive ? 'text-blue-700' : isDone ? 'text-emerald-600' : 'text-zinc-400'}`}>{s.label}</span>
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
                    className={`rounded-xl border-2 p-2 text-center transition-all ${selectedTemplate === t.id ? 'border-blue-500 ring-2 ring-blue-200' : 'border-zinc-200 hover:border-zinc-300'}`}
                  >
                    <TemplatePreview id={t.id} type="cover-letter" />
                    <p className="mt-1 text-[10px] font-medium text-zinc-800">{t.name}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-zinc-900">2. Your Details</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Your Name</label>
                  <input type="text" value={form.yourName} onChange={(e) => update('yourName', e.target.value)} placeholder="e.g. John Doe" className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Position</label>
                  <input type="text" value={form.position} onChange={(e) => update('position', e.target.value)} placeholder="e.g. Software Engineer" className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Company Name</label>
                  <input type="text" value={form.companyName} onChange={(e) => update('companyName', e.target.value)} placeholder="e.g. Google" className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700">Recipient Name</label>
                  <input type="text" value={form.recipientName} onChange={(e) => update('recipientName', e.target.value)} placeholder="e.g. Hiring Manager" className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button onClick={() => setStep('mode')} className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-8 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105">
                Continue →
              </button>
            </div>
          </motion.div>
        )}

        {step === 'mode' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-zinc-900">Choose How to Create</h2>
              <p className="mt-1 text-sm text-zinc-500">AI se likhwao ya khud likho</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <button onClick={() => { setMode('ai'); setStep('edit') }}
                  className="group rounded-xl border-2 border-blue-200 bg-blue-50 p-6 text-left transition-all hover:border-blue-400 hover:shadow-md"
                >
                  <span className="text-3xl">🤖</span>
                  <h3 className="mt-3 text-lg font-bold text-zinc-900 group-hover:text-blue-700">AI Generate</h3>
                  <p className="mt-1 text-sm text-zinc-600">Job description ya apni baat likho — AI cover letter likh dega</p>
                  <ul className="mt-3 space-y-1 text-sm text-zinc-500">
                    <li>✓ Describe job or background</li>
                    <li>✓ AI writes the letter</li>
                    <li>✓ Ready in seconds</li>
                  </ul>
                </button>
                <button onClick={() => { setMode('manual'); setStep('edit') }}
                  className="group rounded-xl border-2 border-zinc-200 bg-white p-6 text-left transition-all hover:border-zinc-400 hover:shadow-md"
                >
                  <span className="text-3xl">✍️</span>
                  <h3 className="mt-3 text-lg font-bold text-zinc-900 group-hover:text-zinc-700">Write Manually</h3>
                  <p className="mt-1 text-sm text-zinc-600">Khud cover letter likho — full control</p>
                  <ul className="mt-3 space-y-1 text-sm text-zinc-500">
                    <li>✓ Full editor control</li>
                    <li>✓ You write everything</li>
                    <li>✓ No AI needed</li>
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
              <h2 className="text-lg font-semibold text-zinc-900">Describe the Job / Your Background</h2>
              <p className="mt-1 text-sm text-zinc-500">Batao kis job ke liye apply kar rahe ho — AI cover letter banayega</p>
              <textarea
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                rows={6}
                placeholder="Example: I'm applying for a Senior React Developer position at Google. I have 5 years of experience in frontend development and have worked on large-scale web applications..."
                className="mt-4 w-full rounded-lg border border-zinc-200 px-4 py-3 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              <div className="mt-4 flex items-center justify-between">
                <p className="text-xs text-zinc-400">AI aapki details + description use karega</p>
                <button onClick={handleAiGenerate} disabled={aiGenerating || !aiInput.trim()}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 disabled:opacity-50"
                >
                  {aiGenerating ? '✨ Generating...' : '✨ Generate Cover Letter'}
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
              <h2 className="text-lg font-semibold text-zinc-900">Write Your Cover Letter</h2>
              <p className="mt-1 text-sm text-zinc-500">Apna cover letter khud likho</p>
              <textarea
                value={form.body}
                onChange={(e) => update('body', e.target.value)}
                rows={14}
                placeholder={`Dear ${form.recipientName || 'Hiring Manager'},

I am writing to express my interest in the ${form.position || 'position'} position at ${form.companyName || 'your company'}...

[Write your cover letter here]

Sincerely,
${form.yourName || 'Your Name'}`}
                className="mt-4 w-full rounded-lg border border-zinc-200 px-4 py-3 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div className="flex items-center justify-between">
              <button onClick={() => setStep('mode')} className="rounded-xl border border-zinc-200 bg-white px-6 py-2.5 text-sm font-medium text-zinc-600 transition-all hover:bg-zinc-50">← Back</button>
              <button onClick={() => setStep('preview')} disabled={!form.body.trim()} className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-8 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 disabled:opacity-40">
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
                <p className="text-sm text-zinc-500">{mode === 'ai' ? 'AI-generated' : 'Manual'} cover letter</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setStep(mode === 'ai' ? 'edit' : 'edit')} className="rounded-lg border border-zinc-200 px-4 py-2 text-sm text-zinc-600 hover:bg-zinc-50">← Edit</button>
                <button onClick={handleDownload} className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105">
                  ⬇ Download PDF
                </button>
              </div>
            </div>

            <div ref={previewRef} className="overflow-hidden rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="mb-4">
                <p className="text-sm text-zinc-600">Date: {new Date().toLocaleDateString()}</p>
              </div>
              <div className="mb-4">
                <p className="text-sm text-zinc-600">{form.recipientName || 'Hiring Manager'}</p>
                {form.companyName && <p className="text-sm text-zinc-600">{form.companyName}</p>}
              </div>
              <p className="mb-4 text-sm text-zinc-600">Dear {form.recipientName || 'Hiring Manager'},</p>
              <div className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-700">
                {form.body || 'Your cover letter content will appear here...'}
              </div>
              <div className="mt-8 border-t border-zinc-100 pt-4">
                <p className="text-sm text-zinc-600">Sincerely,</p>
                <p className="text-sm font-semibold text-zinc-800">{form.yourName || 'Your Name'}</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
