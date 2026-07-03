import { useState, useRef, useCallback } from 'react'
import { UploadCloud, FileText, X } from 'lucide-react'
import { cn } from '../utils/helpers'

const ACCEPTED_TYPES = ['application/pdf', 'text/plain']
const ACCEPTED_EXTENSIONS = ['.pdf', '.txt']
const MAX_SIZE = 10 * 1024 * 1024 // 10MB

export default function UploadBox({ onFileSelect, disabled = false }) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  const validateFile = useCallback((file) => {
    const ext = '.' + file.name.split('.').pop().toLowerCase()
    const isValidType =
      ACCEPTED_TYPES.includes(file.type) || ACCEPTED_EXTENSIONS.includes(ext)

    if (!isValidType) {
      return 'Please upload a PDF or TXT file.'
    }
    if (file.size > MAX_SIZE) {
      return 'File size must be less than 10MB.'
    }
    return null
  }, [])

  const handleFile = useCallback(
    (file) => {
      const err = validateFile(file)
      if (err) {
        setError(err)
        return
      }
      setError('')
      onFileSelect(file)
    },
    [onFileSelect, validateFile],
  )

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      setIsDragging(false)
      if (disabled) return
      const file = e.dataTransfer.files?.[0]
      if (file) handleFile(file)
    },
    [disabled, handleFile],
  )

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    if (!disabled) setIsDragging(true)
  }, [disabled])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleBrowse = () => {
    inputRef.current?.click()
  }

  const handleInputChange = (e) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    e.target.value = ''
  }

  return (
    <div className="w-full">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleBrowse}
        className={cn(
          'relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-16 text-center transition-all duration-300',
          isDragging
            ? 'border-brand-500 bg-brand-50 scale-[1.01]'
            : 'border-slate-200 bg-slate-50/50 hover:border-brand-300 hover:bg-brand-50/30',
          disabled && 'pointer-events-none opacity-50',
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.txt,application/pdf,text/plain"
          onChange={handleInputChange}
          className="hidden"
        />

        <div
          className={cn(
            'flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300',
            isDragging
              ? 'bg-brand-600 text-white scale-110'
              : 'bg-white text-brand-600 shadow-soft',
          )}
        >
          <UploadCloud className="h-8 w-8" />
        </div>

        <h3 className="mt-6 text-lg font-semibold text-slate-900">
          {isDragging ? 'Drop your file here' : 'Drag & drop your document'}
        </h3>
        <p className="mt-1.5 text-sm text-slate-500">
          or click to browse from your computer
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-soft">
            <FileText className="h-3.5 w-3.5 text-red-500" />
            PDF
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-soft">
            <FileText className="h-3.5 w-3.5 text-blue-500" />
            TXT
          </span>
          <span className="text-xs text-slate-400">Max 10MB</span>
        </div>
      </div>

      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 animate-fade-in">
          <X className="h-4 w-4 flex-shrink-0 text-red-500" />
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}
    </div>
  )
}
