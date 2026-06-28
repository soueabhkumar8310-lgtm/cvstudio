'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  {
    section: 'Menu',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: '📊' },
      { label: 'My Resumes', href: '/my-resumes', icon: '📄' },
      { label: 'My Cover Letters', href: '/my-cover-letters', icon: '✉️' },
      { label: 'My Invoices', href: '/my-invoices', icon: '💰' },
      { label: 'AI Tools', href: '/ai-tools', icon: '🤖' },
    ],
  },
  {
    section: 'Account',
    items: [
      { label: 'Settings', href: '/settings', icon: '⚙️' },
    ],
  },
]

export default function DashboardSidebar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-lg ring-1 ring-zinc-200 lg:hidden"
        aria-label="Toggle menu"
      >
        <div className="flex flex-col gap-1">
          <span className={`block h-0.5 w-5 bg-zinc-700 transition-transform ${mobileOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-5 bg-zinc-700 transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-5 bg-zinc-700 transition-transform ${mobileOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
        </div>
      </button>

      <AnimatePresence mode="wait">
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-zinc-200 bg-white transition-transform duration-300 lg:relative lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-2 border-b border-zinc-100 px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white shadow-sm">
            C
          </div>
          <span className="text-lg font-bold tracking-tight text-zinc-900">
            CVStudio
          </span>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          {navItems.map((section) => (
            <div key={section.section} className="mb-6">
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                {section.section}
              </p>
              <nav className="flex flex-col gap-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-gradient-to-r from-violet-50 to-indigo-50 text-violet-700'
                          : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeTab"
                          className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-50 to-indigo-50"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{item.icon}</span>
                      <span className="relative z-10">{item.label}</span>
                      {isActive && (
                        <span className="absolute right-2 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-violet-600" />
                      )}
                    </Link>
                  )
                })}
              </nav>
            </div>
          ))}
        </div>

        <div className="border-t border-zinc-100 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-lg bg-zinc-50 p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white">
              U
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-zinc-900">
                User
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <span>🚪</span>
            <span>Logout</span>
          </Link>
        </div>
      </aside>
    </>
  )
}
