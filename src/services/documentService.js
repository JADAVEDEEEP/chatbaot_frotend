import api from './api'

export async function uploadDocument(file, onUploadProgress) {
  const formData = new FormData()
  formData.append('file', file)

  return api.post('/documentapi/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress,
  })
}

export async function chatWithDocument(fileName, question) {
  const payload = {
    question,
    message: question,
    query: question,
  }

  if (fileName) {
    payload.fileName = fileName
  }

  return api.post('/documentapi/chat', payload)
}

export async function getDocuments() {
  return []
}

export async function getDocumentById() {
  return null
}

export async function deleteDocument() {
  return { success: true }
}
