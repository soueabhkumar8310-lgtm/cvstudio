const templates = [
  'Classic Elegant CV Template',
  'Creative Expert CV Template',
  'Business Consultant CV Template',
  'Modern Minimalist CV Template',
  'Modern Professional CV Template',
  'Professional Corporate CV Template',
  'Professional Minimalist CV Template',
  'Classic Elegant CV Template',
  'Creative Expert CV Template',
  'Business Consultant CV Template',
  'Modern Minimalist CV Template',
  'Modern Professional CV Template',
  'Professional Corporate CV Template',
  'Professional Minimalist CV Template',
]

export default function TemplatesSection() {
  return (
    <section id="templates" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Professional Templates for Every Career
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {templates.map((name, i) => (
            <div
              key={i}
              className="group cursor-pointer overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-[3/4] bg-zinc-100" />
              <div className="p-3">
                <p className="text-sm font-medium text-zinc-800">{name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
