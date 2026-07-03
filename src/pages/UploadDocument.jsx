import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, AlertCircle, FileText, ArrowRight } from 'lucide-react'
import UploadBox from '../components/UploadBox'
import UploadProgress from '../components/UploadProgress'
import FileCard from '../components/FileCard'
import Button from '../components/Button'
import { uploadDocument } from '../services/documentService'

function getUploadedDocument(data, file) {
  const document = data?.document || data?.data || data || {}
  const documentId =
    document.documentId ||
    document._id ||
    document.id ||
    document.docId ||
    data?.documentId ||
    data?._id ||
    data?.id ||
    data?.docId ||
    ''

  return {
    _id: documentId || 'uploaded-document',
    id: documentId || 'uploaded-document',
    documentId,
    fileName:
      document.fileName ||
      document.originalname ||
      document.name ||
      data?.fileName ||
      file.name,
    name:
      document.fileName ||
      document.originalname ||
      document.name ||
      data?.fileName ||
      file.name,
    fileSize: document.fileSize || document.size || data?.fileSize || file.size,
    uploadedAt:
      document.uploadedAt ||
      document.createdAt ||
      data?.uploadedAt ||
      new Date().toISOString(),
    status: 'Processed',
  }
}

export default function UploadDocument() {
  const [file, setFile] = useState(null)
  const [uploadedDocument, setUploadedDocument] = useState(null)
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const navigate = useNavigate()

  const handleFileSelect = useCallback(async (selectedFile) => {
    setFile(selectedFile)
    setStatus('uploading')
    setProgress(0)
    setErrorMsg('')
    setSuccessMsg('')

    try {
      const data = await uploadDocument(selectedFile, (e) => {
        if (e.total) {
          setProgress(Math.round((e.loaded / e.total) * 100))
        }
      })
      const document = getUploadedDocument(data, selectedFile)
      setUploadedDocument(document)
      sessionStorage.setItem('uploadedDocument', JSON.stringify(document))
      setProgress(100)
      setStatus('success')
      setSuccessMsg(data.message || 'Document uploaded and processed successfully!')
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Failed to upload document. Please try again.')
    }
  }, [])

  const handleReset = () => {
    setFile(null)
    setProgress(0)
    setStatus('idle')
    setErrorMsg('')
    setSuccessMsg('')
    setUploadedDocument(null)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
          <FileText className="h-7 w-7" />
        </div>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Upload a Document
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-slate-500">
          Drop a PDF or TXT file below. We'll parse and index it so you can start
          asking questions right away.
        </p>
      </div>

      {/* Upload area */}
      <div className="mt-10">
        {status === 'idle' && (
          <UploadBox onFileSelect={handleFileSelect} />
        )}

        {status === 'uploading' && (
          <div className="space-y-4">
            <UploadProgress progress={progress} fileName={file?.name} />
            {file && <FileCard file={file} status="success" />}
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-4 animate-fade-in">
            <div className="card flex flex-col items-center p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-500">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                Upload Complete!
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
                {successMsg}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  variant="primary"
                  onClick={() =>
                    navigate('/chat', { state: { document: uploadedDocument } })
                  }
                >
                  Start Chatting
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="secondary" onClick={handleReset}>
                  Upload Another
                </Button>
              </div>
            </div>
            {file && <FileCard file={file} status="success" message={successMsg} />}
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-4 animate-fade-in">
            <div className="card flex flex-col items-center p-8 text-center border-red-100">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                <AlertCircle className="h-9 w-9" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                Upload Failed
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-red-500">
                {errorMsg}
              </p>
              <div className="mt-6">
                <Button variant="secondary" onClick={handleReset}>
                  Try Again
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Supported formats info */}
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">PDF Files</h4>
              <p className="text-xs text-slate-500">Up to 10MB</p>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">TXT Files</h4>
              <p className="text-xs text-slate-500">Up to 10MB</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
