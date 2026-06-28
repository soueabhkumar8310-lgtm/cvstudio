'use client'

import { motion } from 'framer-motion'
import TemplatePreview from './TemplatePreview'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const templates = [
  { id: 'modern-pro', name: 'Modern Professional', style: 'Professional', color: 'bg-violet-100 text-violet-700' },
  { id: 'modern-min', name: 'Modern Minimalist', style: 'Modern', color: 'bg-indigo-100 text-indigo-700' },
  { id: 'pro-min', name: 'Professional Minimalist', style: 'Minimal', color: 'bg-zinc-100 text-zinc-700' },
  { id: 'creative', name: 'Creative Expert', style: 'Creative', color: 'bg-amber-100 text-amber-700' },
  { id: 'modern-pro', name: 'Classic Elegant', style: 'Classic', color: 'bg-blue-100 text-blue-700' },
  { id: 'pro-min', name: 'Business Consultant', style: 'Corporate', color: 'bg-emerald-100 text-emerald-700' },
  { id: 'modern-min', name: 'Professional Corporate', style: 'Corporate', color: 'bg-slate-100 text-slate-700' },
  { id: 'creative', name: 'Creative Expert', style: 'Creative', color: 'bg-amber-100 text-amber-700' },
]

export default function TemplatesSection() {
  return (
    <section id="templates" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }} className="mx-auto max-w-7xl text-center">
        <motion.h2 variants={fadeUp} className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Professional Templates for Every Career
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-2 text-zinc-500">
          Choose from our library of professionally designed templates
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {templates.map((t, i) => (
            <div
              key={i}
              className="group cursor-pointer overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <TemplatePreview id={t.id} />
              <div className="border-t border-zinc-100 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-zinc-800">{t.name}</p>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${t.color}`}>{t.style}</span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
