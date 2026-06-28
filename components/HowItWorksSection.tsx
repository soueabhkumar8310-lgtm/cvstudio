'use client'

import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const steps = [
  {
    number: '01',
    title: 'Join in Seconds',
    desc: 'Create your free account and get instant access to our resume and cover letter tools.',
  },
  {
    number: '02',
    title: 'Pick a Template',
    desc: 'Browse our library of clean, modern templates designed to impress hiring managers.',
  },
  {
    number: '03',
    title: 'Add Your Details',
    desc: 'Enter your work history, skills, and achievements. Our AI will guide you with ready-to-use suggestions.',
  },
  {
    number: '04',
    title: 'Download Your Resume',
    desc: 'Download your ATS-ready resume in PDF format and start applying right away.',
  },
]

export default function HowItWorksSection() {
  return (
    <section className="bg-zinc-50 px-4 py-20 sm:px-6 lg:px-8">
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }} className="mx-auto max-w-7xl">
        <motion.h2 variants={fadeUp} className="text-center text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          How CV Studio Works
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-2 text-center text-zinc-600">
          Create your resume in 4 simple steps - no learning curve.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-lg font-bold text-white">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{step.desc}</p>
            </div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-12 text-center">
          <a href="/dashboard" className="inline-flex rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-700">
            Start Creating Your Resume
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
