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

const tools = [
  {
    title: 'Resume Optimizer',
    desc: 'Get AI-powered analysis and improvement suggestions for your resume',
    icon: '📈',
    color: 'from-violet-500 to-purple-600',
    status: 'free',
  },
  {
    title: 'Cover Letter Generator',
    desc: 'Create tailored cover letters based on job descriptions in seconds',
    icon: '🤖',
    color: 'from-blue-500 to-cyan-600',
    status: 'free',
  },
  {
    title: 'Job Match Analyzer',
    desc: 'Compare your resume against job descriptions and get match scores',
    icon: '🎯',
    color: 'from-emerald-500 to-teal-600',
    status: 'free',
  },
  {
    title: 'Skills Suggester',
    desc: 'Discover relevant skills for your target role and industry',
    icon: '💡',
    color: 'from-amber-500 to-orange-600',
    status: 'soon',
  },
  {
    title: 'Summary Generator',
    desc: 'Create compelling professional summaries for your resume',
    icon: '✨',
    color: 'from-pink-500 to-rose-600',
    status: 'soon',
  },
  {
    title: 'Interview Prep',
    desc: 'Practice with AI-powered interview questions and feedback',
    icon: '🎤',
    color: 'from-indigo-500 to-violet-600',
    status: 'soon',
  },
]

export default function AiToolsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <motion.div variants={container} initial="hidden" animate="show" className="mx-auto max-w-6xl">
        <motion.div variants={item} className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
                AI-Powered Career Tools 🤖
              </h1>
              <p className="mt-1 text-sm text-zinc-500">
                Enhance your job search with cutting-edge artificial intelligence
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              <span>✓</span>
              <span>Free AI tools available</span>
            </span>
          </div>
        </motion.div>

        <motion.div variants={item} className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-700 p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="text-4xl">🤖</span>
            <div className="space-y-2">
              <h2 className="text-xl font-bold sm:text-2xl">
                All AI Tools Available for Free
              </h2>
              <p className="text-sm text-white/80">
                Use all our AI-powered tools without any subscription. Create resumes, cover letters, and more!
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={item} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <div
              key={tool.title}
              className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:shadow-md"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 transition-opacity group-hover:opacity-5`} />
              <div className="relative">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-3xl">{tool.icon}</span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-600">
                    ✓ Free
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-zinc-900">
                  {tool.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-500">{tool.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
