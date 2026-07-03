import { useEffect, useRef } from 'react'
import { Sparkles, FileText } from 'lucide-react'
import ChatBubble from './ChatBubble'
import ChatInput from './ChatInput'
import Loader from './Loader'

const SUGGESTED_QUESTIONS = [
  'What is this document about?',
  'Can you summarize the key points?',
  'What are the main topics covered?',
  'Give me a brief overview of the content.',
]

export default function ChatWindow({
  messages,
  loading,
  onSend,
  selectedDocument,
  documentLoading,
}) {
  const scrollRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const hasMessages = messages.length > 0

  return (
    <div className="flex h-full flex-col">
      {/* Chat header */}
      <div className="flex items-center gap-3 border-b border-slate-100 bg-white px-4 py-3.5 sm:px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
          <FileText className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold text-slate-900">
            {selectedDocument
              ? selectedDocument.fileName || selectedDocument.name || 'Document'
              : 'Select a document'}
          </h2>
          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
            AI Assistant &middot; Context-aware
          </p>
        </div>
      </div>

      {/* Messages area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto bg-slate-50/50 px-4 py-6 sm:px-6"
      >
        {documentLoading ? (
          <div className="flex h-full items-center justify-center">
            <Loader size="lg" label="Loading document..." />
          </div>
        ) : !hasMessages ? (
          <div className="flex h-full flex-col items-center justify-center px-4 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
              <Sparkles className="h-8 w-8" />
            </div>
            <h3 className="mt-6 text-lg font-semibold text-slate-900">
              Start a conversation
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
              Ask me anything about your document. I'll answer based only on the
              content within the file.
            </p>
            <div className="mt-8 grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => onSend(q)}
                  disabled={loading}
                  className="card p-4 text-left text-sm text-slate-600 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-700 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-6">
            {messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg} />
            ))}
            {loading && messages[messages.length - 1]?.role === 'user' && (
              <ChatBubble
                message={{
                  id: 'typing-placeholder',
                  role: 'assistant',
                  typing: true,
                  timestamp: new Date().toISOString(),
                }}
              />
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <ChatInput onSend={onSend} disabled={!selectedDocument} loading={loading} />
    </div>
  )
}
