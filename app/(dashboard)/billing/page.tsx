'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const resources = [
  { title: 'Create Resume', desc: 'Build a professional resume with AI', href: '/my-resumes/new', icon: '📄', color: 'violet' },
  { title: 'Write Cover Letter', desc: 'Generate compelling cover letters', href: '/my-cover-letters/new', icon: '✉️', color: 'blue' },
  { title: 'Create Invoice', desc: 'Professional invoicing made easy', href: '/my-invoices/new', icon: '💰', color: 'emerald' },
  { title: 'AI Tools', desc: 'Leverage AI for your career', href: '/ai-tools', icon: '🤖', color: 'amber' },
]

export default function BillingPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <motion.div variants={container} initial="hidden" animate="show" className="mx-auto max-w-4xl">
        <motion.div variants={item} className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            Resources 🚀
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Everything you need to build your career
          </p>
        </motion.div>

        <div className="space-y-6">
          <motion.div variants={item} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {resources.map((r) => (
                <Link
                  key={r.title}
                  href={r.href}
                  className="group flex items-center gap-4 rounded-xl border border-zinc-200 p-4 transition-all hover:border-violet-200 hover:shadow-md"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-${r.color}-100 to-${r.color}-200 text-xl`}>
                    {r.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900 group-hover:text-violet-700">{r.title}</h3>
                    <p className="text-sm text-zinc-500">{r.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div variants={item} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900">
              Account Information
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg bg-zinc-50 p-3">
                <span className="text-sm font-medium text-zinc-700">Email</span>
                <span className="text-sm text-zinc-500">jagdishsingh4524@gmail.com</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-zinc-50 p-3">
                <span className="text-sm font-medium text-zinc-700">Name</span>
                <span className="text-sm text-zinc-500">User</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
