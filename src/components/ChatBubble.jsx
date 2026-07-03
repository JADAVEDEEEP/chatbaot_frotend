import { useRef, useEffect } from 'react'
import { User, Sparkles, AlertTriangle } from 'lucide-react'
import { formatTime, cn } from '../utils/helpers'

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 py-1">
      <span className="h-2 w-2 rounded-full bg-brand-400 animate-bounce-dot" style={{ animationDelay: '0ms' }} />
      <span className="h-2 w-2 rounded-full bg-brand-400 animate-bounce-dot" style={{ animationDelay: '160ms' }} />
      <span className="h-2 w-2 rounded-full bg-brand-400 animate-bounce-dot" style={{ animationDelay: '320ms' }} />
    </div>
  )
}

export default function ChatBubble({ message }) {
  const isUser = message.role === 'user'
  const contentRef = useRef(null)

  useEffect(() => {
    if (!isUser && contentRef.current && message.content && !message.typing) {
      contentRef.current.textContent = message.content
    }
  }, [message.content, message.typing, isUser])

  if (isUser) {
    return (
      <div className="flex items-start justify-end gap-3 animate-fade-in">
        <div className="flex max-w-[75%] flex-col items-end">
          <div className="rounded-2xl rounded-tr-md bg-brand-600 px-4 py-3 text-sm leading-relaxed text-white shadow-soft">
            {message.content}
          </div>
          <span className="mt-1.5 pr-1 text-xs text-slate-400">
            {formatTime(message.timestamp)}
          </span>
        </div>
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <User className="h-4.5 w-4.5" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-start gap-3 animate-fade-in">
      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
        <Sparkles className="h-4.5 w-4.5" />
      </div>
      <div className="flex max-w-[75%] flex-col items-start">
        <div
          className={cn(
            'rounded-2xl rounded-tl-md border px-4 py-3 text-sm leading-relaxed shadow-soft',
            message.isError
              ? 'border-red-200 bg-red-50 text-red-700'
              : 'border-slate-100 bg-white text-slate-700',
          )}
        >
          {message.typing ? (
            <TypingIndicator />
          ) : message.hasRelevance === false && !message.isError ? (
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" />
              <span>
                I couldn&apos;t find relevant information in the document to answer
                this question. Please try rephrasing or ask about something
                covered in the document.
              </span>
            </div>
          ) : (
            <p ref={contentRef} className="whitespace-pre-wrap">
              {message.content}
            </p>
          )}
        </div>
        <span className="mt-1.5 pl-1 text-xs text-slate-400">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  )
}
