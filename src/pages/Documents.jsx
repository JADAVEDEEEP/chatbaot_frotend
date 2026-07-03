import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Upload } from 'lucide-react'
import { useDocuments } from '../hooks/useDocuments'
import { deleteDocument } from '../services/documentService'
import DocumentCard from '../components/DocumentCard'
import SearchBar from '../components/SearchBar'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'

export default function Documents() {
  const { documents, loading, error, refetch, removeDocument } = useDocuments()
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    if (!search) return documents
    const q = search.toLowerCase()
    return documents.filter(
      (d) =>
        (d.fileName || d.name || '').toLowerCase().includes(q) ||
        (d.summary || '').toLowerCase().includes(q),
    )
  }, [documents, search])

  const handleDelete = async (id) => {
    try {
      await deleteDocument(id)
      removeDocument(id)
    } catch (err) {
      console.error('Delete failed:', err.message)
    }
  }

  const handleSelect = (id) => {
    navigate(`/chat?doc=${id}`)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Your Documents
          </h1>
          <p className="mt-2 text-base text-slate-500">
            {documents.length > 0
              ? `${documents.length} document${documents.length !== 1 ? 's' : ''} in your library`
              : 'Manage and chat with your uploaded files'}
          </p>
        </div>
        {documents.length > 0 && (
          <button
            onClick={() => navigate('/upload')}
            className="btn-primary self-start sm:self-auto"
          >
            <Upload className="h-4 w-4" />
            Upload New
          </button>
        )}
      </div>

      {/* Search */}
      {documents.length > 0 && (
        <div className="mt-8 max-w-md">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search documents by name..."
          />
        </div>
      )}

      {/* Content */}
      <div className="mt-8">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader size="lg" label="Loading your documents..." />
          </div>
        ) : error ? (
          <div className="card flex flex-col items-center p-12 text-center">
            <p className="text-sm text-red-500">{error}</p>
            <button
              onClick={refetch}
              className="btn-secondary mt-4"
            >
              Retry
            </button>
          </div>
        ) : documents.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No documents yet"
            description="Upload your first PDF or TXT file to start chatting with your data. It only takes a few seconds."
            actionLabel="Upload a Document"
            onAction={() => navigate('/upload')}
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No matching documents"
            description={`No documents found for "${search}". Try a different search term.`}
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doc) => (
              <DocumentCard
                key={doc._id || doc.id}
                document={doc}
                onSelect={handleSelect}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
