'use client'

import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function CtaSection() {
  return (
    <section className="bg-zinc-900 px-4 py-20 sm:px-6 lg:px-8">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} className="mx-auto max-w-3xl text-center">
        <motion.h2 variants={fadeUp} className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to Land Your Next Gig?
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-4 text-lg text-zinc-300">
          Build your ATS-ready CV or cover letter today and apply with confidence.
        </motion.p>
        <motion.p variants={fadeUp} className="mt-2 text-sm text-zinc-400">
          Don&apos;t let a poorly written resume hold you back. With CV Studio, you&apos;ll have a professional, job-winning CV and cover letter ready to download in just a few clicks.
        </motion.p>
        <motion.p variants={fadeUp} className="mt-6 text-sm font-semibold text-zinc-300">
          Start for Free, Finish in Minutes
        </motion.p>
        <motion.div variants={fadeUp}>
          <a href="/dashboard" className="mt-4 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 shadow-sm transition-colors hover:bg-zinc-200">
            Start Building My Resume
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
