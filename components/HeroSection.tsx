'use client'

import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-zinc-50 to-white px-4 py-20 sm:px-6 lg:px-8">
      <motion.div variants={container} initial="hidden" animate="show" className="mx-auto max-w-5xl text-center">
        <motion.h1 variants={fadeUp} className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
          Build Your Resume in Minutes
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-4 text-lg text-zinc-600 sm:text-xl">
          CV Studio - Create Job-Winning CVs & Cover Letters, Fast
        </motion.p>

        <motion.div variants={fadeUp} className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-zinc-700">
          <span className="flex items-center gap-1"><CheckIcon /> Stand Out With Clean Templates</span>
          <span className="flex items-center gap-1"><CheckIcon /> Pass ATS With Ease</span>
          <span className="flex items-center gap-1"><CheckIcon /> Create A CV In Minutes</span>
          <span className="flex items-center gap-1"><CheckIcon /> Apply With Confidence Every Time</span>
        </motion.div>

        <motion.p variants={fadeUp} className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-zinc-600">
          CV Studio makes it easy to build professional resumes and cover letters using simple templates and smart AI tools. Whether you&apos;re starting from scratch or updating your old CV, we guide you every step of the way
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="/dashboard" className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-700">
            Start Building for Free
          </a>
          <a href="/my-resumes" className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-100">
            See Templates
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-emerald-500"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}
