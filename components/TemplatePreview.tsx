type TemplatePreviewProps = {
  id: string
  type?: 'resume' | 'cover-letter' | 'invoice'
}

export default function TemplatePreview({ id, type = 'resume' }: TemplatePreviewProps) {
  if (type === 'cover-letter') return <CoverLetterPreview id={id} />
  if (type === 'invoice') return <InvoicePreview id={id} />
  return <ResumePreview id={id} />
}

const styles: Record<string, { bg: string; accent: string; text: string; name: string; title: string }> = {
  'modern-pro': { bg: 'from-violet-50 to-white', accent: 'bg-violet-600', text: 'text-violet-700', name: 'John Michael Doe', title: 'Senior Software Engineer' },
  'modern-min': { bg: 'from-indigo-50 to-white', accent: 'bg-indigo-600', text: 'text-indigo-700', name: 'Timothy Samson', title: 'Product Designer' },
  'pro-min': { bg: 'from-zinc-50 to-white', accent: 'bg-zinc-700', text: 'text-zinc-700', name: 'John Doe', title: 'Software Engineer' },
  'creative': { bg: 'from-amber-50 to-white', accent: 'bg-amber-600', text: 'text-amber-700', name: 'Dr. Apdu Kalem', title: 'Data Scientist' },
  'standard': { bg: 'from-blue-50 to-white', accent: 'bg-blue-600', text: 'text-blue-700', name: 'Sarah Johnson', title: 'Marketing Director' },
}

function ResumePreview({ id }: { id: string }) {
  const s = styles[id] || styles['modern-pro']
  return (
    <div className={`aspect-[3/4] w-full rounded-lg bg-gradient-to-br ${s.bg} p-3 flex flex-col gap-1`}>
      <div className={`${s.accent} h-1 w-12 rounded-full`} />
      <p className={`text-[10px] font-bold ${s.text} leading-tight`}>{s.name}</p>
      <p className="text-[7px] text-zinc-500 leading-tight">{s.title}</p>
      <div className="mt-1 space-y-1">
        <div className={`${s.accent} h-3 w-full rounded opacity-10`} />
        <div className={`${s.accent} h-3 w-3/4 rounded opacity-10`} />
        <div className={`${s.accent} h-3 w-5/6 rounded opacity-10`} />
      </div>
      <div className="mt-1 space-y-1">
        <div className="h-[6px] w-full rounded bg-zinc-200" />
        <div className="flex gap-2">
          <div className="h-[6px] w-1/3 rounded bg-zinc-200" />
          <div className="h-[6px] w-1/4 rounded bg-zinc-200" />
        </div>
        <div className="h-[6px] w-5/6 rounded bg-zinc-200" />
        <div className="h-[6px] w-2/3 rounded bg-zinc-200" />
      </div>
      <div className="mt-1 flex gap-1">
        <span className={`${s.accent} rounded-full px-2 py-[2px] text-[6px] text-white opacity-80`}>React</span>
        <span className={`${s.accent} rounded-full px-2 py-[2px] text-[6px] text-white opacity-60`}>Python</span>
      </div>
      <div className="mt-auto flex items-center justify-center">
        <div className={`${s.accent} h-1.5 w-16 rounded-full opacity-20`} />
      </div>
    </div>
  )
}

function CoverLetterPreview({ id }: { id: string }) {
  const s = styles[id] || styles['standard']
  return (
    <div className={`aspect-[3/4] w-full rounded-lg bg-gradient-to-br ${s.bg} p-3 flex flex-col gap-1`}>
      <p className={`text-[9px] font-bold ${s.text} leading-tight`}>{s.name}</p>
      <p className="text-[6px] text-zinc-400 leading-tight">{s.title}</p>
      <div className="mt-1 border-t border-zinc-200 pt-1">
        <p className="text-[6px] text-zinc-500">Dear Hiring Manager,</p>
        <div className="mt-1 space-y-[3px]">
          <div className="h-[5px] w-full rounded bg-zinc-200" />
          <div className="h-[5px] w-11/12 rounded bg-zinc-200" />
          <div className="h-[5px] w-5/6 rounded bg-zinc-200" />
          <div className="h-[5px] w-full rounded bg-zinc-200" />
          <div className="h-[5px] w-4/5 rounded bg-zinc-200" />
        </div>
      </div>
      <div className="mt-auto flex items-center justify-end">
        <p className={`text-[6px] font-medium ${s.text}`}>Sincerely, {s.name}</p>
      </div>
    </div>
  )
}

function InvoicePreview({ id }: { id: string }) {
  const s = styles[id] || styles['standard']
  const colors: Record<string, string> = {
    'standard': 'text-emerald-700',
    'modern': 'text-blue-700',
    'minimal': 'text-zinc-700',
  }
  const txt = colors[id] || 'text-emerald-700'
  return (
    <div className={`aspect-[3/4] w-full rounded-lg bg-gradient-to-br ${s.bg} p-3 flex flex-col gap-1`}>
      <div className="flex items-center justify-between">
        <p className={`text-[10px] font-bold ${txt}`}>INVOICE</p>
        <p className="text-[6px] text-zinc-400">INV-001</p>
      </div>
      <div className="border-t border-zinc-200 pt-1">
        <p className="text-[6px] font-medium text-zinc-600">Bill To: {s.name}</p>
        <div className="mt-1 space-y-[3px]">
          <div className="flex items-center justify-between">
            <div className="h-[5px] w-1/2 rounded bg-zinc-200" />
            <div className="h-[5px] w-1/6 rounded bg-zinc-200" />
            <div className="h-[5px] w-1/6 rounded bg-zinc-200" />
          </div>
          <div className="flex items-center justify-between">
            <div className="h-[5px] w-1/2 rounded bg-zinc-200" />
            <div className="h-[5px] w-1/6 rounded bg-zinc-200" />
            <div className="h-[5px] w-1/6 rounded bg-zinc-200" />
          </div>
        </div>
      </div>
      <div className="mt-auto border-t border-zinc-200 pt-1 flex items-center justify-between">
        <p className={`text-[6px] font-bold ${txt}`}>TOTAL:</p>
        <p className={`text-[7px] font-bold ${txt}`}>$3,630</p>
      </div>
    </div>
  )
}
