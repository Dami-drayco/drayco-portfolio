import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { Reveal } from './motion'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const reduce = useReducedMotion()
  return (
    <footer className="border-t-2 border-[#111111] bg-white/60 py-8 px-4">
      <Reveal y={16}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>
            © {YEAR}{' '}
            <span className="font-black text-[#111111]">
              Drayco<span className="text-[#0B7A43]">.</span>
            </span>{' '}
            Built with React + Tailwind.
          </p>
          <p>Full-Stack Developer &amp; CS Student</p>
          <motion.a
            href="#home"
            aria-label="Back to top"
            whileHover={reduce ? undefined : { y: -4, backgroundColor: '#0B7A43', color: '#ffffff' }}
            whileTap={reduce ? undefined : { scale: 0.92 }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#111111] bg-white text-[#111111] shadow-[3px_3px_0px_#111111]"
          >
            <ArrowUp size={18} />
          </motion.a>
        </div>
      </Reveal>
    </footer>
  )
}
