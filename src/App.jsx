import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import UploadDocument from './pages/UploadDocument'
import Documents from './pages/Documents'
import AIChat from './pages/AIChat'

function Layout({ children, showFooter = true }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      {showFooter && <Footer />}
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/upload"
          element={
            <Layout>
              <UploadDocument />
            </Layout>
          }
        />
        <Route
          path="/documents"
          element={
            <Layout>
              <Documents />
            </Layout>
          }
        />
        <Route
          path="/chat"
          element={
            <Layout showFooter={false}>
              <AIChat />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
