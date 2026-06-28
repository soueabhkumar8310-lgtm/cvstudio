'use client'

import { motion } from 'framer-motion'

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

export default function SettingsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <motion.div variants={container} initial="hidden" animate="show" className="mx-auto max-w-4xl">
        <motion.div variants={item} className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            Account Settings ⚙️
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Manage your account settings and preferences
          </p>
        </motion.div>

        <div className="space-y-6">
          <motion.div variants={item} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900">
              Account Overview
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-zinc-50 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Member Since
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-900">
                  June 26, 2026
                </p>
              </div>
              <div className="rounded-lg bg-zinc-50 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Current Plan
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-900">
                  Free
                </p>
              </div>
              <div className="rounded-lg bg-zinc-50 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Account Status
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-sm font-semibold text-zinc-900">Active</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={item} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900">
              Profile Settings
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 shadow-sm transition-all focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 shadow-sm transition-all focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100"
                />
                <p className="mt-1 text-xs text-amber-600">
                  ⚠️ Changing your email will require verification
                </p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                  Save Changes
                </button>
                <button className="rounded-xl border border-zinc-200 bg-white px-6 py-2.5 text-sm font-medium text-zinc-600 shadow-sm transition-all hover:bg-zinc-50">
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
