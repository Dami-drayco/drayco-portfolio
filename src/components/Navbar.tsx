import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X, ExternalLink } from 'lucide-react'

const LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={reduce ? false : { y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'bg-[#f7f5f0]/95 shadow-[0_2px_0px_#111111] border-b-2 border-[#111111]'
          : 'bg-[#f7f5f0]/90 border-b border-black/5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-14' : 'h-16'}`}>
          <a href="#home" className="group text-xl font-bold tracking-tight" aria-label="Drayco — home">
            Drayco
            <span className="inline-block text-[#0B7A43] transition-transform duration-300 group-hover:rotate-[360deg] group-hover:scale-150">
              .
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {LINKS.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={reduce ? false : { opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}
                className="nav-link text-sm font-medium text-gray-700 hover:text-black transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href="https://github.com/Dami-drayco/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              initial={reduce ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 300, damping: 15 }}
              whileHover={reduce ? undefined : { rotate: 8, scale: 1.15, backgroundColor: '#0B7A43', color: '#ffffff' }}
              className="p-2 rounded-lg border-2 border-transparent hover:border-[#111111] transition-colors"
            >
              <ExternalLink size={20} />
            </motion.a>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            <motion.span
              key={isOpen ? 'x' : 'menu'}
              initial={reduce ? false : { rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="block"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-black/5 bg-[#f7f5f0]"
          >
            <div className="px-4 py-4 space-y-3">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={reduce ? false : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="block text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              <a
                href="https://github.com/Dami-drayco/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 pt-2"
              >
                <ExternalLink size={18} /> GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
