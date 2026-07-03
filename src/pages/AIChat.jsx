import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, X, Sparkles } from 'lucide-react'
import { useChat } from '../hooks/useChat'
import Sidebar from '../components/Sidebar'
import ChatWindow from '../components/ChatWindow'
import EmptyState from '../components/EmptyState'

export default function AIChat() {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const selectedDocument =
    location.state?.document ||
    JSON.parse(sessionStorage.getItem('uploadedDocument') || 'null')

  const documents = useMemo(
    () => (selectedDocument ? [selectedDocument] : []),
    [selectedDocument],
  )

  const { messages, loading: chatLoading, sendMessage } = useChat(
    selectedDocument?.fileName || selectedDocument?.name || '',
    Boolean(selectedDocument),
  )

  const handleSelect = () => {
    setSidebarOpen(false)
  }

  const handleSend = (question) => {
    sendMessage(question)
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white pt-16">
      {selectedDocument && (
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed left-4 top-20 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-soft md:hidden"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      )}

      {selectedDocument && (
        <div className="hidden w-72 flex-shrink-0 md:block">
          <Sidebar
            documents={documents}
            selectedId={selectedDocument?._id || selectedDocument?.id}
            onSelect={handleSelect}
            loading={false}
          />
        </div>
      )}

      {sidebarOpen && selectedDocument && (
        <div className="fixed inset-0 z-30 md:hidden">
          <div
            className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm animate-fade-in-fast"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute bottom-0 left-0 top-16 w-72 max-w-[80vw] animate-slide-up">
            <Sidebar
              documents={documents}
              selectedId={selectedDocument?._id || selectedDocument?.id}
              onSelect={handleSelect}
              loading={false}
            />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        {!selectedDocument ? (
          <div className="flex flex-1 items-center justify-center p-6">
            <EmptyState
              icon={Sparkles}
              title="No document uploaded yet."
              description="Upload a PDF or TXT file first, then ask questions from that document."
              actionLabel="Upload Document"
              onAction={() => (window.location.href = '/upload')}
            />
          </div>
        ) : (
          <ChatWindow
            messages={messages}
            loading={chatLoading}
            onSend={handleSend}
            selectedDocument={selectedDocument}
            documentLoading={false}
          />
        )}
      </div>
    </div>
  )
}
