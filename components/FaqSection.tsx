'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const faqs = [
  {
    q: 'What is CV Studio?',
    a: 'CV Studio is an online resume and cover letter builder that helps you create ATS-ready documents using professional templates and AI writing tools.',
  },
  {
    q: 'Do I need any experience to use CV Studio?',
    a: 'No experience needed. CV Studio is designed to guide you through every step, from choosing a template to adding your details.',
  },
  {
    q: 'Are the resumes really ATS-friendly?',
    a: 'Yes. Every template is built to pass applicant tracking systems and make your resume easy to read for recruiters.',
  },
  {
    q: 'Can I create a cover letter too?',
    a: 'Absolutely. CV Studio includes a cover letter generator that works alongside your resume builder.',
  },
  {
    q: 'How long does it take to build a resume?',
    a: 'Most users complete their resume in under 30 minutes, but you can go as fast or slow as you like.',
  },
  {
    q: 'Is CV Studio free to use?',
    a: 'CV Studio is completely free to use. All templates and AI features are available without any subscription.',
  },
  {
    q: 'What format can I download my resume in?',
    a: 'You can download your resume in PDF format, which is ATS-compatible.',
  },
  {
    q: 'Can I edit my resume later?',
    a: 'Yes. Your resume is saved to your account so you can come back and make changes anytime.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }} className="mx-auto max-w-3xl">
        <motion.h2 variants={fadeUp} className="text-center text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Frequently Asked Questions
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-2 text-center text-zinc-600">
          Got questions? We&apos;ve got clear answers to help you get started.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border border-zinc-200 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
              >
                {faq.q}
                <svg className={`h-5 w-5 shrink-0 text-zinc-500 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="border-t border-zinc-200 px-5 py-4 text-sm leading-relaxed text-zinc-600">{faq.a}</div>
              )}
            </div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-8 text-center">
          <p className="text-sm text-zinc-600">
            Still have questions?{' '}
            <a href="#" className="font-medium text-zinc-900 underline">Contact us</a>{' '}
            and we&apos;ll be happy to help you.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
