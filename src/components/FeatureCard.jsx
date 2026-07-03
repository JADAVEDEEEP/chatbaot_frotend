export default function FeatureCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <div
      className="card group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow animate-fade-in"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">{description}</p>
    </div>
  )
}
