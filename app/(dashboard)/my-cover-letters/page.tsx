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

export default function MyCoverLettersPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <motion.div variants={container} initial="hidden" animate="show" className="mx-auto max-w-6xl">
        <motion.div variants={item} className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
              My Cover Letters ✉️
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              Manage your cover letters
            </p>
          </div>
          <Link
            href="/my-cover-letters/new"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
          >
            <span>＋</span>
            <span>Create New Cover Letter</span>
          </Link>
        </motion.div>

        <motion.div variants={item} className="mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">🔍</span>
            <input
              type="text"
              placeholder="Search by cover letter name, template, or date..."
              className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm transition-all focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-600 shadow-sm transition-all hover:bg-zinc-50">
            <span>🔍</span>
            <span>Search</span>
          </button>
        </motion.div>

        <motion.div variants={item} className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-200 bg-white p-12 text-center shadow-sm">
          <div className="mb-4 text-6xl">✉️</div>
          <h3 className="text-lg font-semibold text-zinc-900">
            No Cover Letters Yet
          </h3>
          <p className="mt-1 text-sm text-zinc-500">
            Create your first professional cover letter to get started!
          </p>
          <Link
            href="/my-cover-letters/new"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
          >
            <span>＋</span>
            <span>Create Your First Cover Letter</span>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
