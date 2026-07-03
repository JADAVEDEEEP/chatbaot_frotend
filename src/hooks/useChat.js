import { useState, useCallback } from 'react'
import { chatWithDocument } from '../services/documentService'

export function useChat(fileName, enabled = Boolean(fileName)) {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const sendMessage = useCallback(
    async (question) => {
      if (!enabled || !question.trim()) return

      const userMessage = {
        id: Date.now(),
        role: 'user',
        content: question,
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, userMessage])
      setLoading(true)
      setError(null)

      const aiMessageId = Date.now() + 1
      setMessages((prev) => [
        ...prev,
        { id: aiMessageId, role: 'assistant', content: '', timestamp: new Date().toISOString(), typing: true },
      ])

      try {
        const data = await chatWithDocument(fileName, question)
        const answer = data.answer || data.response || data.message || 'No response received.'
        const hasRelevance = data.hasRelevance !== false

        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiMessageId
              ? { ...m, content: answer, typing: false, hasRelevance }
              : m,
          ),
        )
      } catch (err) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiMessageId
              ? { ...m, content: err.message, typing: false, hasRelevance: false, isError: true }
              : m,
          ),
        )
        setError(err.message)
      } finally {
        setLoading(false)
      }
    },
    [fileName, enabled],
  )

  const clearMessages = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return { messages, loading, error, sendMessage, clearMessages }
}
