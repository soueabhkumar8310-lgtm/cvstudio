'use client'

import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const testimonials = [
  {
    name: 'Priya Patel',
    handle: '@priyapatel_90',
    text: 'I used CV Studio to update my old resume, and the difference is amazing. Recruiters noticed me right away.',
  },
  {
    name: 'Fatima Sule',
    handle: '@fatima_sule',
    text: 'The AI suggestions for skills and achievements were spot on. It helped me highlight things I didn\u2019t think of.',
  },
  {
    name: 'David Okafor',
    handle: '@davidok89',
    text: 'The ATS-friendly templates really worked. I applied to three jobs and got two interview calls.',
  },
  {
    name: 'James Miller',
    handle: '@jm_resumepro',
    text: 'Quick, easy, and straight to the point. Honestly the best resume builder I have tried.',
  },
  {
    name: 'Kevin Lee',
    handle: '@kevinlee_',
    text: 'Very affordable and way better than writing from scratch. I recommend it to anyone job hunting.',
  },
  {
    name: 'Aisha Mohammed',
    handle: '@aismoha92',
    text: 'I finally landed an interview after months of silence. Thank you CV Studio',
  },
  {
    name: 'Robert Green',
    handle: '@robgreen',
    text: 'The whole process felt effortless. Signed up, filled in my details, and downloaded in minutes.',
  },
  {
    name: 'Maria Lopez',
    handle: '@maria_lpz_88',
    text: 'The cover letter generator is my favorite feature. It gave me a great starting point that I just edited slightly.',
  },
  {
    name: 'Daniel Carter',
    handle: '@danielc45',
    text: 'The resume passed the ATS systems. Before this, my old CV hardly got me any response.',
  },
  {
    name: 'Jessica Brown',
    handle: '@jessbrown88',
    text: 'I tried 3 other resume builders, but this one was the fastest and least complicated.',
  },
  {
    name: 'Chloe Williams',
    handle: '@chloew225',
    text: 'The AI tool was surprisingly good at wording my achievements in a professional way.',
  },
  {
    name: 'Hannah Wright',
    handle: '@hannahwr',
    text: 'Very smooth experience. I like that the templates are not overdesigned but still eye-catching.',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="bg-zinc-50 px-4 py-20 sm:px-6 lg:px-8">
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }} className="mx-auto max-w-7xl">
        <motion.h2 variants={fadeUp} className="text-center text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          What Job Seekers Say About CV Studio
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-2 max-w-2xl text-center text-zinc-600">
          Real stories from people who built resumes that landed them interviews
        </motion.p>
        <motion.p variants={fadeUp} className="mx-auto mt-1 max-w-2xl text-center text-sm text-zinc-500">
          Thousands of professionals around the world use CV Studio to create resumes and cover letters that get noticed. Here&apos;s what real users think about their experience.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.handle} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{t.text}</p>
              <div className="mt-4">
                <p className="text-sm font-semibold text-zinc-900">{t.name}</p>
                <p className="text-xs text-zinc-500">{t.handle}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
