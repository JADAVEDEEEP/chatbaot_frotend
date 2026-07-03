import { Link } from 'react-router-dom'
import { FileText, MessageSquare, Trash2, Calendar } from 'lucide-react'
import { formatBytes, formatDate, cn } from '../utils/helpers'

export default function DocumentCard({ document, onSelect, onDelete, selected = false }) {
  const docId = document._id || document.id
  const isPdf = document.fileName?.toLowerCase().endsWith('.pdf') || document.name?.toLowerCase().endsWith('.pdf')

  return (
    <div
      onClick={() => onSelect?.(docId)}
      className={cn(
        'card group cursor-pointer p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow animate-fade-in',
        selected && 'border-brand-300 ring-2 ring-brand-100',
      )}
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl transition-colors',
            isPdf ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500',
          )}
        >
          <FileText className="h-6 w-6" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-slate-900">
            {document.fileName || document.name || 'Untitled Document'}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium uppercase">
              {(document.fileName || document.name || '').split('.').pop()}
            </span>
            {document.fileSize && <span>{formatBytes(document.fileSize)}</span>}
            {document.uploadedAt && (
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {formatDate(document.uploadedAt)}
              </span>
            )}
          </div>
        </div>
      </div>

      {document.summary && (
        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {document.summary}
        </p>
      )}

      <div className="mt-4 flex items-center gap-2 border-t border-slate-50 pt-4">
        <Link
          to={`/chat?doc=${docId}`}
          onClick={(e) => e.stopPropagation()}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Chat
        </Link>
        {onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete(docId)
            }}
            className="flex items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  )
}
