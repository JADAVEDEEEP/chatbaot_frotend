import { FileText, MessageSquare, Plus, FileStack } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn, formatBytes, formatDate } from '../utils/helpers'

export default function Sidebar({ documents, selectedId, onSelect, loading }) {
  return (
    <aside className="flex h-full w-full flex-col border-r border-slate-100 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
        <div className="flex items-center gap-2">
          <FileStack className="h-5 w-5 text-brand-600" />
          <h2 className="text-sm font-semibold text-slate-900">Documents</h2>
        </div>
        <Link
          to="/upload"
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors hover:bg-brand-100"
          title="Upload new document"
        >
          <Plus className="h-4 w-4" />
        </Link>
      </div>

      {/* Document list */}
      <div className="flex-1 overflow-y-auto p-3">
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-16 rounded-xl bg-slate-50 animate-pulse-soft"
              />
            ))}

          </div>
        ) : documents.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-300">
              <FileText className="h-6 w-6" />
            </div>
            <p className="mt-4 text-sm font-medium text-slate-600">
              No documents yet
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Upload a file to start chatting
            </p>
            <Link
              to="/upload"
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
            >
              <Plus className="h-3.5 w-3.5" />
              Upload
            </Link>
          </div>
        ) : (
          <div className="space-y-1.5">
            {documents.map((doc) => {
              const id = doc._id || doc.id
              const isActive = id === selectedId
              const isPdf = (doc.fileName || doc.name || '')
                .toLowerCase()
                .endsWith('.pdf')

              return (
                <button
                  key={id}
                  onClick={() => onSelect(id)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all',
                    isActive
                      ? 'border-brand-200 bg-brand-50'
                      : 'border-transparent hover:bg-slate-50',
                  )}
                >
                  <div
                    className={cn(
                      'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg',
                      isPdf ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500',
                    )}
                  >
                    <FileText className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        'truncate text-sm font-medium',
                        isActive ? 'text-brand-900' : 'text-slate-700',
                      )}
                    >
                      {doc.fileName || doc.name || 'Untitled'}
                    </p>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                      {doc.fileSize && <span>{formatBytes(doc.fileSize)}</span>}
                      {doc.uploadedAt && (
                        <>
                          <span>&middot;</span>
                          <span>{formatDate(doc.uploadedAt)}</span>
                        </>
                      )}
                    </div>
                  </div>
                  {isActive && (
                    <MessageSquare className="h-4 w-4 flex-shrink-0 text-brand-500" />
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </aside>
  )
}
