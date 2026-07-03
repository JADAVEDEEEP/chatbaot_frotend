import axios from 'axios'

const API_BASE_URL = import.meta.env.DEV
  ? 'http://localhost:3000'
  : import.meta.env.VITE_API_URL || 'https://user-chatboat.onrender.com'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error),
)

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const data = error.response?.data
    const apiError = data?.error

    const rawMessage =
      data?.message ||
      apiError?.message ||
      (typeof apiError === 'string' ? apiError : '') ||
      error.message ||
      'Something went wrong. Please try again.'

    const message =
      error.response?.status === 503 || apiError?.status === 'UNAVAILABLE'
        ? 'The AI model is currently busy. Please try again in a moment.'
        : rawMessage

    return Promise.reject(new Error(message))
  },
)

export default api