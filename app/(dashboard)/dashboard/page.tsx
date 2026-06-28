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

const stats = [
  { label: 'Resumes Created', value: '0', icon: '📄', color: 'from-violet-500 to-purple-600' },
  { label: 'Cover Letters', value: '0', icon: '✉️', color: 'from-blue-500 to-cyan-600' },
  { label: 'Invoices', value: '0', icon: '💰', color: 'from-emerald-500 to-teal-600' },
  { label: 'Portfolio', value: 'Soon', icon: '🖥️', color: 'from-amber-500 to-orange-600' },
]

const quickActions = [
  { label: 'Create Resume', desc: 'Build a new professional resume', href: '/my-resumes', icon: '📝', color: 'violet' },
  { label: 'Write Cover Letter', desc: 'Craft a compelling cover letter', href: '/my-cover-letters', icon: '✍️', color: 'blue' },
  { label: 'My Documents', desc: 'View and edit your documents', href: '/my-resumes', icon: '📂', color: 'emerald' },
]

export default function DashboardPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <motion.div variants={container} initial="hidden" animate="show" className="mx-auto max-w-6xl">
        <motion.div variants={item} className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                Welcome back! 👋
              </h1>
              <p className="mt-1 text-sm text-zinc-500">
                Here&apos;s what&apos;s happening with your career documents
              </p>
            </div>
            <div className="text-sm text-zinc-500">
              user@example.com
            </div>
          </div>
        </motion.div>

        <motion.div variants={item} className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-700 p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-xl font-bold sm:text-2xl">
                Build Your Career with AI 🚀
              </h2>
              <p className="text-sm text-white/80">
                Create professional resumes, cover letters, and invoices in minutes with our AI-powered tools.
              </p>
            </div>
            <Link
              href="/my-resumes"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-violet-700 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              Create Resume
            </Link>
          </div>
        </motion.div>

        <motion.div variants={item} className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:shadow-md"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 transition-opacity group-hover:opacity-5`} />
              <div className="relative">
                <span className="text-2xl">{stat.icon}</span>
                <p className="mt-2 text-2xl font-bold text-zinc-900">{stat.value}</p>
                <p className="text-xs text-zinc-500">{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div variants={item}>
          <div className="mb-8">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br from-${action.color}-500 to-${action.color}-600 opacity-0 transition-opacity group-hover:opacity-5`} />
                  <div className="relative">
                    <span className="text-2xl">{action.icon}</span>
                    <h3 className="mt-2 font-semibold text-zinc-900 group-hover:text-violet-700">
                      {action.label}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">{action.desc}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-xs font-medium text-violet-600 opacity-0 transition-opacity group-hover:opacity-100">
                    <span>Get started</span>
                    <span>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div variants={item} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-zinc-900">
            More features coming soon
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            Follow us to know when they go live!
          </p>
          <div className="mt-4 flex gap-3">
            {['Twitter', 'LinkedIn', 'GitHub'].map((platform) => (
              <span
                key={platform}
                className="rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-200"
              >
                {platform}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
