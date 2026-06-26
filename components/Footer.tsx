const footerSections = [
  {
    title: 'Resume',
    links: [
      'Resume Writing Service',
      '200+ Resume Skills and Abilities Examples',
      'Resume Builder Templates',
      'Resume Word Doc Templates',
      'Resume & Letter Template',
    ],
  },
  {
    title: 'CV',
    links: [
      'CV Writing Service',
      '200+ CV Skills and Abilities Examples',
      'CV Builder Templates',
      'CV Word Doc Templates',
      'CV Examples',
    ],
  },
  {
    title: 'Cover Letter',
    links: [
      'Cover Letter Writing Service',
      'Cover Letter Builder Templates',
      'Cover Letter Word Doc Templates',
      'Thank You Message for Job Opportunity With Real Example',
    ],
  },
  {
    title: 'Policies',
    links: [
      'Accessibility',
      'CCPA/GDPR',
      'Terms of Service',
      'Privacy Policy',
      'Refund Policy',
    ],
  },
  {
    title: 'Resources',
    links: [
      'Templates',
      'Invoice Templates',
      'Mortgage Calculator',
      'Loan Calculator',
      'PowerPoint Templates',
    ],
  },
  {
    title: 'Support',
    links: ['Contact Us'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Products', 'Services', 'Pricing Plan', 'Resources'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold text-zinc-900">CV Studio</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              CV Studio is a smart resume and cover letter builder that helps
              job seekers create ATS-ready applications in minutes. With
              AI-powered writing tools and professional templates, we make it
              simple to build documents that get noticed by recruiters.
            </p>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold text-zinc-900">
                {section.title}
              </h4>
              <ul className="mt-3 space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-zinc-600 transition-colors hover:text-zinc-900"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 sm:flex-row">
          <p className="text-sm text-zinc-500">
            CVStudio.io &copy; 2026 - All Rights Reserved
          </p>
          <p className="text-xs text-zinc-400">
            support@cvstudio.io
          </p>
        </div>
      </div>
    </footer>
  )
}
