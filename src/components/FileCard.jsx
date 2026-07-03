import { FileText, CheckCircle2, XCircle, X } from 'lucide-react'
import { formatBytes } from '../utils/helpers'
import { cn } from '../utils/helpers'

export default function FileCard({
  file,
  status = 'success',
  message = '',
  onDismiss,
}) {
  const isPdf = file?.name?.toLowerCase().endsWith('.pdf')
  const isError = status === 'error'

  return (
    <div
      className={cn(
        'card flex items-center gap-4 p-4 animate-fade-in',
        isError && 'border-red-200',
      )}
    >
      <div
        className={cn(
          'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl',
          isError ? 'bg-red-50' : isPdf ? 'bg-red-50' : 'bg-blue-50',
        )}
      >
        <FileText
          className={cn(
            'h-6 w-6',
            isError
              ? 'text-red-500'
              : isPdf
                ? 'text-red-500'
                : 'text-blue-500',
          )}
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900">
          {file?.name || 'Unknown file'}
        </p>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
          <span>{formatBytes(file?.size)}</span>
          <span className="text-slate-300">|</span>
          <span className="uppercase">{file?.name?.split('.').pop()}</span>
        </div>
        {message && (
          <p
            className={cn(
              'mt-1 text-xs',
              isError ? 'text-red-500' : 'text-green-600',
            )}
          >
            {message}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2">
        {status === 'success' && (
          <CheckCircle2 className="h-5 w-5 text-green-500" />
        )}
        {status === 'error' && <XCircle className="h-5 w-5 text-red-500" />}
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
