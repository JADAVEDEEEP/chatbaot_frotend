import { useState, useRef, useEffect } from 'react'
import { Send, Square } from 'lucide-react'
import { cn } from '../utils/helpers'

export default function ChatInput({ onSend, disabled = false, loading = false }) {
  const [text, setText] = useState('')
  const textareaRef = useRef(null)

  const handleSubmit = (e) => {
    e?.preventDefault()
    const trimmed = text.trim()
    if (!trimmed || disabled || loading) return
    onSend(trimmed)
    setText('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  useEffect(() => {
    const el = textareaRef.current
    if (el) {
      el.style.height = 'auto'
      el.style.height = `${Math.min(el.scrollHeight, 160)}px`
    }
  }, [text])

  return (
    <div className="border-t border-slate-100 bg-white px-4 py-4 sm:px-6">
      <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
        <div
          className={cn(
            'flex items-end gap-2 rounded-2xl border bg-slate-50 p-2 transition-all',
            text ? 'border-brand-300 bg-white shadow-soft' : 'border-slate-200',
          )}
        >
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question about your document..."
            rows={1}
            disabled={disabled}
            className="max-h-40 flex-1 resize-none bg-transparent px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!text.trim() || disabled || loading}
            className={cn(
              'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-40',
              text.trim() && !disabled
                ? 'bg-brand-600 text-white shadow-soft hover:bg-brand-700'
                : 'bg-slate-200 text-slate-400',
            )}
            aria-label="Send message"
          >
            {loading ? (
              <Square className="h-4 w-4" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </div>
        <p className="mt-2 text-center text-xs text-slate-400">
          Press Enter to send, Shift + Enter for a new line
        </p>
      </form>
    </div>
  )
}
