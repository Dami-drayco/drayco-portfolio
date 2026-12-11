import { motion, useReducedMotion } from 'framer-motion'
import { Mail, ExternalLink, MapPin, Sparkles } from 'lucide-react'
import type { ContactData } from '../data/siteData'
import { Magnetic, Reveal } from './motion'

interface ContactProps {
  data: ContactData
}

export default function Contact({ data }: ContactProps) {
  const reduce = useReducedMotion()
  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Sparkles className="animate-floaty absolute top-14 left-[10%] text-[#0B7A43] fill-[#0B7A43]/40" size={28} />
        <Sparkles className="animate-floaty-slow absolute bottom-16 right-[12%] text-[#2f54eb]" size={24} />
        <div className="animate-aurora absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0B7A43]/20 blur-3xl" />
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        <Reveal>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            Let&apos;s{' '}
            <motion.span
              initial={reduce ? false : { rotate: 4, scale: 0.8 }}
              whileInView={{ rotate: -1.5, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 240, damping: 13 }}
              whileHover={reduce ? undefined : { rotate: 1.5, scale: 1.06 }}
              className="shine inline-block px-3 py-0.5 bg-[#0B7A43] text-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] rounded-xl cursor-default"
            >
              work together
            </motion.span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto">{data.subtitle}</p>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Magnetic>
              <a
                href={`mailto:${data.email}`}
                className="shine group inline-flex items-center gap-2 px-8 py-4 bg-[#111111] text-white border-2 border-[#111111] rounded-2xl font-bold shadow-[4px_4px_0px_#0B7A43] hover:shadow-[7px_7px_0px_#0B7A43] transition-shadow w-full sm:w-auto justify-center"
              >
                <Mail size={20} className="transition-transform group-hover:-rotate-12 group-hover:scale-110" />
                Send me an email
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="shine group inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-[#111111] rounded-2xl font-bold shadow-[4px_4px_0px_#111111] hover:bg-[#0B7A43] hover:text-white transition-colors w-full sm:w-auto justify-center"
              >
                <ExternalLink size={20} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                GitHub
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <Reveal delay={0.32} y={14}>
          <p className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 text-sm text-gray-500">
            <MapPin size={15} className="animate-bounce-soft text-[#d94826]" />
            {data.location} • {data.email}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
