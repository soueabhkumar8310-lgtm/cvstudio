'use client'

import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const posts = [
  {
    tag: 'Resume Experts',
    title:
      '300+ Strong Resume Action Verbs That Actually Get You Hired (2026 Guide With Real Examples)',
    desc: 'If you want your resume to stop blending into the pile, swapping weak, overused phrases for sharp action verbs in your resume is one of...',
  },
  {
    tag: 'Resume Experts',
    title:
      'Teacher Resume Examples That Actually Get You Hired in 2026 (With Proven Teaching Resume Objective Examples)',
    desc: 'The best teacher resume examples share three things in common: a clear, metrics-backed experience section, a resume objective or summary tailored to the specific school...',
  },
  {
    tag: 'Resume Experts',
    title:
      'Warehouse Worker Resume That Gets Callbacks: A No-Fluff Guide With Real Examples (2026)',
    desc: 'A strong resume for warehouse jobs does one thing above everything else: it proves to a hiring manager, in under ten seconds, that you show...',
  },
  {
    tag: 'Career Prep',
    title:
      'How to Land $200K+ CIO & CISO Jobs, Remote Role in 2026 \u2013 Healthcare, Fintech, and Energy',
    desc: 'If you are targeting high paying CISO jobs, CIO jobs in healthcare, remote CISO roles, or a VP of Cybersecurity position in fintech or energy,...',
  },
  {
    tag: 'Resume Experts',
    title:
      'Public Relations Resume Examples That Actually Get You Hired in 2026 (With Samples for Every Level)',
    desc: 'A strong public relations resume must do in six seconds what you spend years doing in the field: communicate clearly, build credibility, and tell a...',
  },
  {
    tag: 'Career Prep',
    title:
      '10 Books That Quietly Changed How I Show Up \u2014 In Life, Love, Career, and Everything In Between',
    desc: 'There\u2019s a version of me from two years ago that I barely recognize. She was brilliant in bursts, scattered by default, and had a CV...',
  },
]

export default function BlogSection() {
  return (
    <section className="bg-zinc-50 px-4 py-20 sm:px-6 lg:px-8">
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }} className="mx-auto max-w-7xl">
        <motion.p variants={fadeUp} className="text-center text-sm font-semibold uppercase tracking-widest text-zinc-500">
          from our blog
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <a key={i} href="#" className="group flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">{post.tag}</span>
              <h3 className="mt-2 text-base font-semibold leading-snug text-zinc-900 group-hover:underline">{post.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{post.desc}</p>
              <span className="mt-4 text-sm font-medium text-zinc-900 group-hover:underline">Read More</span>
            </a>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10 text-center">
          <a href="#" className="inline-flex rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-100">
            Read More Posts
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
