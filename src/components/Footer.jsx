import { Link } from 'react-router-dom'
import { FileText, GitBranch, Send, Share2 } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  const sections = [
    {
      title: 'Product',
      links: [
        { name: 'Home', path: '/' },
        { name: 'Upload', path: '/upload' },
        { name: 'Documents', path: '/documents' },
        { name: 'Chat', path: '/chat' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', path: '/' },
        { name: 'API Reference', path: '/' },
        { name: 'Guides', path: '/' },
        { name: 'Support', path: '/' },
      ],
    },
  ]

  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 shadow-soft">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <span className="text-base font-bold text-slate-900">
                Chat with Your Data
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              Upload your PDF or TXT documents and have intelligent conversations
              with an AI that answers based only on your file's content.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-all hover:border-brand-300 hover:text-brand-600"
                aria-label="GitHub"
              >
                <GitBranch className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-all hover:border-brand-300 hover:text-brand-600"
                aria-label="Twitter"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-all hover:border-brand-300 hover:text-brand-600"
                aria-label="LinkedIn"
              >
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-slate-900">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-slate-500 transition-colors hover:text-brand-600"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-slate-200 pt-6">
          <p className="text-center text-sm text-slate-400">
            &copy; {year} Chat with Your Data. Built with React, Tailwind CSS &amp; AI.
          </p>
        </div>
      </div>
    </footer>
  )
}
