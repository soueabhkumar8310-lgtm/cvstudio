'use client'

import { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Resources', href: '#' },
  { label: 'Resume Writing Service', href: '#' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="/" className="text-xl font-bold tracking-tight text-zinc-900">
          CV Studio
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/dashboard"
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900"
          >
            Sign in
          </a>
          <a
            href="/dashboard"
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Get Started
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex flex-col gap-1 md:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-5 bg-zinc-700 transition-transform ${open ? 'translate-y-1.5 rotate-45' : ''}`}
          />
          <span
            className={`block h-0.5 w-5 bg-zinc-700 transition-opacity ${open ? 'opacity-0' : ''}`}
          />
          <span
            className={`block h-0.5 w-5 bg-zinc-700 transition-transform ${open ? '-translate-y-1.5 -rotate-45' : ''}`}
          />
        </button>
      </div>

      {open && (
        <div className="border-t border-zinc-200 bg-white px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-zinc-600"
              >
                {link.label}
              </a>
            ))}
            <hr className="border-zinc-200" />
            <a href="/dashboard" className="text-sm font-medium text-zinc-700">
              Sign in
            </a>
            <a
              href="/dashboard"
              className="inline-flex w-fit rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white"
            >
              Get Started
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
