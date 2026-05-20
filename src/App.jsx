import { Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect, createContext, useContext } from 'react'
import { SettingsProvider } from './context/SettingsContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import QuoteModal from './components/QuoteModal'
import Home from './pages/Home'
import Features from './pages/Features'
import About from './pages/About'
import Services from './pages/Services'
import Policies from './pages/Policies'
import Contact from './pages/Contact'
import Admin from './pages/Admin'

// ── Quote Modal Context ───────────────────────────────────────────
export const QuoteContext = createContext(null)

export function useQuote() {
  return useContext(QuoteContext)
}

// ── Scroll to top on every route change ──────────────────────────
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// ── Layout: Navbar + page content + Footer ────────────────────────
function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}

// ── Main App ──────────────────────────────────────────────────────
export default function App() {
  const [showQuote, setShowQuote] = useState(false)
  const [quoteType, setQuoteType] = useState('')

  function openQuote(type = '') {
    setQuoteType(type)
    setShowQuote(true)
  }

  function closeQuote() {
    setShowQuote(false)
    setQuoteType('')
  }

  return (
    <SettingsProvider>
      <QuoteContext.Provider value={{ openQuote, closeQuote }}>
        <ScrollToTop />

        <Routes>
          {/* ── Admin route — no Navbar/Footer ── */}
          <Route path="/admin" element={<Admin />} />

          {/* ── Public site routes — with Navbar/Footer ── */}
          <Route path="/" element={
            <SiteLayout>
              <Home />
            </SiteLayout>
          } />
          <Route path="/features" element={
            <SiteLayout>
              <Features />
            </SiteLayout>
          } />
          <Route path="/about" element={
            <SiteLayout>
              <About />
            </SiteLayout>
          } />
          <Route path="/services" element={
            <SiteLayout>
              <Services />
            </SiteLayout>
          } />
          <Route path="/policies" element={
            <SiteLayout>
              <Policies />
            </SiteLayout>
          } />
          <Route path="/contact" element={
            <SiteLayout>
              <Contact />
            </SiteLayout>
          } />

          {/* ── Catch-all → Home ── */}
          <Route path="*" element={
            <SiteLayout>
              <Home />
            </SiteLayout>
          } />
        </Routes>

        {/* Global quote modal — shown over any page */}
        {showQuote && (
          <QuoteModal
            initialType={quoteType}
            onClose={closeQuote}
          />
        )}
      </QuoteContext.Provider>
    </SettingsProvider>
  )
}
