import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AdminPanel from './admin/AdminPanel'
import { loadSiteData, resetSiteData, saveSiteData, type SiteData } from './data/siteData'

function isAdminRoute(): boolean {
  const hash = window.location.hash.replace(/\/+$/, '').toLowerCase()
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase()
  return hash === '#/admin' || hash === '#admin' || path === '/admin'
}

function App() {
  const [siteData, setSiteData] = useState<SiteData>(() => loadSiteData())
  const [isAdmin, setIsAdmin] = useState<boolean>(() => isAdminRoute())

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
      <AdminPanel
        data={siteData}
        onSave={handleSave}
        onReset={handleReset}
        onExit={handleExitAdmin}
      />
    )
  }

  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#111111]">
      <Navbar />
      <main>
        <Hero data={siteData.hero} />
        <Projects projects={siteData.projects} />
        <About data={siteData.about} />
        <Contact data={siteData.contact} />
      </main>
      <Footer />
    </div>
  )
}

export default App
