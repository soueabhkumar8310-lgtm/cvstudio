const steps = [
  {
    number: '01',
    title: 'Join in Seconds',
    desc: 'Create your free account and get instant access to our resume and cover letter tools.',
  },
  {
    number: '02',
    title: 'Pick a Template',
    desc: 'Browse our library of clean, modern templates designed to impress hiring managers.',
  },
  {
    number: '03',
    title: 'Add Your Details',
    desc: 'Enter your work history, skills, and achievements. Our AI will guide you with ready-to-use suggestions.',
  },
  {
    number: '04',
    title: 'Download Your Resume',
    desc: 'Download your ATS-ready resume in PDF format and start applying right away.',
  },
]

export default function HowItWorksSection() {
  return (
    <section className="bg-zinc-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          How CV Studio Works
        </h2>
        <p className="mt-2 text-center text-zinc-600">
          Create your resume in 4 simple steps - no learning curve.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-lg font-bold text-white">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-flex rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-700"
          >
            Start Creating Your Resume
          </a>
        </div>
      </div>
    </section>
  )
}
