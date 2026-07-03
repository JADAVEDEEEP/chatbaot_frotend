import { Link } from 'react-router-dom'
import {
  Upload,
  MessageSquare,
  Brain,
  Shield,
  Zap,
  FileSearch,
  ArrowRight,
} from 'lucide-react'
import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'

const features = [
  {
    icon: Upload,
    title: 'Easy Document Upload',
    description:
      'Drag and drop your PDF or TXT files. We handle the rest — parsing, indexing, and preparing your document for conversation.',
  },
  {
    icon: Brain,
    title: 'AI-Powered Answers',
    description:
      'Our mini RAG system reads your document and generates intelligent answers sourced exclusively from your file content.',
  },
  {
    icon: MessageSquare,
    title: 'Natural Conversation',
    description:
      'Ask questions in plain English. Get clear, contextual responses with a ChatGPT-like conversational experience.',
  },
  {
    icon: FileSearch,
    title: 'Context-Aware Search',
    description:
      'The AI only uses information from your uploaded document, ensuring every answer is grounded in your actual data.',
  },
  {
    icon: Shield,
    title: 'Private & Secure',
    description:
      'Your documents stay yours. All processing is scoped to your session with no data shared across users.',
  },
  {
    icon: Zap,
    title: 'Fast & Responsive',
    description:
      'Built with React and optimized for speed. Get answers in seconds with a smooth, responsive interface.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Upload a Document',
    description: 'Drop a PDF or TXT file into the upload zone.',
  },
  {
    number: '02',
    title: 'Select Your File',
    description: 'Pick the document you want to chat with from your library.',
  },
  {
    number: '03',
    title: 'Ask & Receive',
    description: 'Type your question and get an AI-generated answer instantly.',
  },
]

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-600">
              Features
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to chat with your data
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-500">
              A complete mini RAG application that turns your static documents
              into interactive, intelligent conversations.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-600">
              How It Works
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Three simple steps
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.number} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="absolute top-8 left-1/2 hidden h-px w-full bg-gradient-to-r from-brand-200 to-transparent md:block" />
                )}
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-xl font-bold text-brand-600 shadow-card">
                  {step.number}
                </div>
                <h3 className="mt-6 text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-blue-600 px-6 py-16 text-center shadow-glow sm:px-16 sm:py-20">
            <div className="pointer-events-none absolute inset-0 opacity-20">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                  backgroundSize: '32px 32px',
                }}
              />
            </div>
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to chat with your documents?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-blue-100">
                Upload your first file and start asking questions in under a
                minute. No sign-up required to explore.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  to="/upload"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-brand-700 shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95"
                >
                  Upload a Document
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/documents"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-all hover:bg-white/20 active:scale-95"
                >
                  View Documents
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
