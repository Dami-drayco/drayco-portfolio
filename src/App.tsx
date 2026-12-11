import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { BackgroundFX, CursorGlow, Marquee, ScrollProgress } from './components/Effects'
import { loadSiteData, resetSiteData, saveSiteData, type SiteData } from './data/siteData'

const AdminPanel = lazy(() => import('./admin/AdminPanel'))

function isAdminRoute(): boolean {
  const hash = window.location.hash.replace(/\/+$/, '').toLowerCase()
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase()
  return hash === '#/admin' || hash === '#admin' || path === '/admin'
}

function IntroLoader({ done }: { done: () => void }) {
  const reduce = useReducedMotion()
  useEffect(() => {
    const t = setTimeout(done, reduce ? 150 : 1050)
    return () => clearTimeout(t)
  }, [done, reduce])

  return (
    <motion.div
      exit={reduce ? undefined : { y: '-100%' }}
      transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#111111]"
      aria-hidden
    >
      <div className="text-center">
        <div className="overflow-hidden">
          <motion.p
            initial={reduce ? false : { y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl font-black tracking-tight text-[#f7f5f0]"
          >
            Drayco<span className="text-[#f5c518]">.</span>
          </motion.p>
        </div>
        <motion.div
          initial={reduce ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeInOut' }}
          className="mx-auto mt-4 h-1.5 w-40 origin-left rounded-full bg-[#f5c518]"
        />
      </div>
    </motion.div>
  )
}

function App() {
  const [siteData, setSiteData] = useState<SiteData>(() => loadSiteData())
  const [isAdmin, setIsAdmin] = useState<boolean>(() => isAdminRoute())
  const [introDone, setIntroDone] = useState(false)

  useEffect(() => {
    const onRouteChange = () => setIsAdmin(isAdminRoute())
    window.addEventListener('hashchange', onRouteChange)
    window.addEventListener('popstate', onRouteChange)
    return () => {
      window.removeEventListener('hashchange', onRouteChange)
      window.removeEventListener('popstate', onRouteChange)
    }
  }, [])

  const handleSave = (next: SiteData) => {
    saveSiteData(next)
    setSiteData(next)
  }

  const handleReset = () => {
    const defaults = resetSiteData()
    setSiteData(defaults)
  }

  const handleExitAdmin = () => {
    if (window.location.pathname.toLowerCase().endsWith('/admin')) {
      window.history.pushState({}, '', '/')
    }
    window.location.hash = ''
    setIsAdmin(false)
  }

  if (isAdmin) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#f7f5f0]" />}>
        <AdminPanel data={siteData} onSave={handleSave} onReset={handleReset} onExit={handleExitAdmin} />
      </Suspense>
    )
  }

  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#111111]">
      <AnimatePresence>{!introDone && <IntroLoader done={() => setIntroDone(true)} />}</AnimatePresence>
      <ScrollProgress />
      <BackgroundFX />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero data={siteData.hero} />
        <Marquee
          items={[
            'Full-Stack Developer',
            'React',
            'TypeScript',
            'Python',
            'FastAPI',
            'Automation',
            'Web Apps',
            'Open to work',
          ]}
        />
        <Projects projects={siteData.projects} />
        <About data={siteData.about} />
        <Contact data={siteData.contact} />
      </main>
      <Footer />
    </div>
  )
}

export default App
