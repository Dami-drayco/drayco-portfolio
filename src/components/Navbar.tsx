import { useState } from 'react'
import { Menu, X, ExternalLink } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-[#f7f5f0]/90 backdrop-blur-md border-b border-black/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#home" className="text-xl font-bold tracking-tight">
            Drayco<span className="text-[#f5c518]">.</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://github.com/dami_drayco"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-black/5 transition-colors"
            >
              <ExternalLink size={20} />
            </a>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-black/5 bg-[#f7f5f0]">
          <div className="px-4 py-4 space-y-3">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://github.com/dami_drayco"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 pt-2"
            >
              <ExternalLink size={18} /> GitHub
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}