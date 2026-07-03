import { useState, useEffect, useCallback } from 'react'
import { getDocuments } from '../services/documentService'

export function useDocuments() {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchDocuments = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getDocuments()
      setDocuments(Array.isArray(data) ? data : data.documents || [])
    } catch (err) {
      setError(err.message)
      setDocuments([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchDocuments()
  }, [fetchDocuments])

  const addDocument = useCallback((doc) => {
    setDocuments((prev) => [doc, ...prev])
  }, [])

  const removeDocument = useCallback((id) => {
    setDocuments((prev) => prev.filter((d) => d._id !== id && d.id !== id))
  }, [])

  return {
    documents,
    loading,
    error,
    refetch: fetchDocuments,
    addDocument,
    removeDocument,
  }
}
