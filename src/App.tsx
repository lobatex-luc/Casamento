import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, HashRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { ToastProvider } from './components/Toast'
import { Detalhes } from './pages/Detalhes'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Presentes } from './pages/Presentes'
import { Rsvp } from './pages/Rsvp'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 350)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        tabIndex={-1}
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 focus:outline-none"
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="detalhes" element={<Detalhes />} />
          <Route path="rsvp" element={<Rsvp />} />
          <Route path="presentes" element={<Presentes />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  const isPages = import.meta.env.MODE === 'pages'
  const Router = isPages ? HashRouter : BrowserRouter
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ToastProvider>
          <ScrollToTop />
          <a href="#main" onClick={isPages ? (event) => { event.preventDefault(); document.getElementById('main')?.focus() } : undefined} className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
            Ir para o conteúdo
          </a>
          <div className="flex min-h-svh flex-col">
            <Nav />
            {isPages && <p role="status" className="bg-paper px-5 py-3 text-center text-sm text-ink">Versão de visualização: confirmações de presença e pagamentos ainda não estão ativos.</p>}
            <Pages />
            <Footer />
          </div>
        </ToastProvider>
      </Router>
    </MotionConfig>
  )
}
