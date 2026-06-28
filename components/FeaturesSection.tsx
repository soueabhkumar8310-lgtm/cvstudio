'use client'

import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const features = [
  {
    title: 'ATS-Friendly Resumes',
    subtitle: 'Pass the Bots, Impress the Boss',
    desc: 'Every template is built to pass applicant tracking systems and make your resume easy to read for recruiters.',
  },
  {
    title: 'AI-Powered Writing',
    subtitle: 'Let AI Do the Heavy Lifting',
    desc: 'Get smart, tailored suggestions for skills, experience, and achievements, so you never feel stuck.',
  },
  {
    title: 'Professional Templates',
    subtitle: 'Designed to Get Noticed',
    desc: 'Choose from clean, modern, and recruiter-approved layouts that work for any job or industry.',
  },
  {
    title: 'Fast and Simple',
    subtitle: 'From Sign-Up to Download in Minutes',
    desc: 'Build your CV or cover letter quickly, even if it\u2019s your first time.',
  },
]

export default function FeaturesSection() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }} className="mx-auto max-w-7xl">
        <motion.h2 variants={fadeUp} className="text-center text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          What Makes CV Studio Different
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-2 max-w-2xl text-center text-zinc-600">
          More than just a resume builder, we give you the tools to stand out. Take the headache out of writing the resume by yourself.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-12 grid gap-8 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-zinc-900">{f.title}</h3>
              <p className="mt-1 text-sm font-medium text-emerald-600">{f.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{f.desc}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
