import { cn } from '../utils/helpers'

export default function UploadProgress({ progress = 0, fileName = '' }) {
  const rounded = Math.round(progress)

  return (
    <div className="card p-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50">
            <svg
              className="h-5 w-5 animate-spin text-brand-600"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 1 5.373 0 12h4z"
              />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Uploading{fileName ? `: ${fileName}` : '...'}
            </p>
            <p className="text-xs text-slate-500">Please wait a moment</p>
          </div>
        </div>
        <span className="text-lg font-bold text-brand-600">{rounded}%</span>
      </div>

      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={cn(
            'h-full rounded-full bg-gradient-to-r from-brand-500 to-blue-500 transition-all duration-300 ease-out',
          )}
          style={{ width: `${rounded}%` }}
        />
      </div>
    </div>
  )
}
