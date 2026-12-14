import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown, ExternalLink, Mail, Sparkles, Star, Zap } from 'lucide-react'
import { useRef } from 'react'
import type { HeroData } from '../data/siteData'
import { Counter, Magnetic, Tilt, WordReveal } from './motion'

interface HeroProps {
  data: HeroData
}

const EASE = [0.22, 1, 0.36, 1] as const

export default function Hero({ data }: HeroProps) {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const cardY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70])
  const decoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50])

  return (
    <section id="home" ref={sectionRef} className="relative overflow-hidden pt-20 pb-24 px-4 sm:px-6 lg:px-8">
      {/* Floating decorations */}
      <motion.div aria-hidden style={{ y: decoY }} className="pointer-events-none absolute inset-0">
        <Star className="animate-floaty absolute top-16 left-[6%] text-[#0B7A43] fill-[#0B7A43]" size={30} />
        <Zap className="animate-floaty-slow absolute top-40 right-[8%] text-[#d94826] fill-[#d94826]/30" size={26} />
        <Sparkles className="animate-floaty absolute bottom-24 left-[12%] text-[#2f54eb]" size={24} style={{ animationDelay: '-3s' }} />
        <div className="animate-spin-slow absolute top-24 right-[22%] hidden h-10 w-10 rounded-lg border-2 border-dashed border-[#111111]/30 lg:block" />
        <div className="animate-floaty-slow absolute bottom-16 right-[14%] hidden h-6 w-6 rounded-full bg-[#c4b5fd] border-2 border-[#111111] lg:block" />
      </motion.div>

      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -16, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] text-xs font-bold uppercase tracking-wide mb-6"
            >
              <span className="animate-pulse-dot w-2.5 h-2.5 rounded-full bg-[#0B7A43] border border-[#111111]" />
              {data.badge}
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6">
              <WordReveal text={data.headingLine1} delay={0.1} />
              <br />
              <motion.span
                initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
                transition={{ duration: 0.6, delay: 0.45, type: 'spring', stiffness: 220, damping: 14 }}
                whileHover={reduce ? undefined : { rotate: 1.5, scale: 1.05 }}
                className="shine inline-block px-3 py-0.5 bg-[#0B7A43] text-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] rounded-xl my-1 cursor-default"
              >
                {data.headingHighlight}
              </motion.span>
              <br />
              <WordReveal text={data.headingLine3} delay={0.55} />
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: EASE }}
              className="text-lg text-gray-600 max-w-lg mb-8 leading-relaxed"
            >
              {data.subtitle}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.95, ease: EASE }}
              className="flex flex-wrap gap-3"
            >
              <Magnetic>
                <a
                  href="#projects"
                  className="shine group inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white border-2 border-[#111111] rounded-xl font-bold shadow-[4px_4px_0px_#0B7A43] hover:shadow-[6px_6px_0px_#0B7A43] transition-shadow"
                >
                  View Projects
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="shine inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#111111] rounded-xl font-bold shadow-[4px_4px_0px_#111111] hover:bg-[#0B7A43] hover:text-white transition-colors"
                >
                  <Mail size={18} />
                  Contact Me
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="https://github.com/Dami-drayco/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shine inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#111111] rounded-xl font-bold shadow-[4px_4px_0px_#111111] hover:bg-[#0B7A43] hover:text-white transition-colors"
                >
                  <ExternalLink size={18} />
                  GitHub
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
            style={{ y: cardY }}
            className="relative"
          >
            <Tilt>
              <div className="animate-floaty-slow bg-white rounded-3xl border-2 border-[#111111] shadow-[6px_6px_0px_#111111] p-8 relative overflow-hidden">
                <div className="animate-aurora absolute top-0 right-0 w-32 h-32 bg-[#0B7A43]/30 rounded-full -translate-y-1/2 translate-x-1/2 border-2 border-[#111111]/10" />

                <div className="relative space-y-6">
                  {data.image && (
                    <div className="rounded-2xl overflow-hidden border border-black/5 h-44">
                      <img src={data.image} alt="Hero showcase" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Currently building</p>
                    <p className="text-xl font-semibold">{data.currentlyBuilding}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <motion.div
                      whileHover={reduce ? undefined : { y: -4, rotate: -1 }}
                      className="bg-[#f7f5f0] border-2 border-[#111111] rounded-2xl p-4 shadow-[3px_3px_0px_#111111]"
                    >
                      <p className="text-2xl font-black">
                        <Counter value={data.projectCountLabel} />
                      </p>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-600">Projects</p>
                    </motion.div>
                    <motion.div
                      whileHover={reduce ? undefined : { y: -4, rotate: 1 }}
                      className="bg-[#f7f5f0] border-2 border-[#111111] rounded-2xl p-4 shadow-[3px_3px_0px_#111111]"
                    >
                      <p className="text-2xl font-black">{data.stackLabel}</p>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-600">Stack</p>
                    </motion.div>
                  </div>

                  <div className="pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Tech I work with</p>
                    <div className="flex flex-wrap gap-2">
                      {data.techStack.map((tech, i) => (
                        <motion.span
                          key={tech}
                          initial={reduce ? false : { opacity: 0, scale: 0.5, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ delay: 0.9 + i * 0.08, type: 'spring', stiffness: 320, damping: 16 }}
                          whileHover={reduce ? undefined : { scale: 1.12, rotate: i % 2 ? 3 : -3, backgroundColor: '#0B7A43', color: '#ffffff' }}
                          className="px-3 py-1 bg-[#f7f5f0] border border-[#111111] rounded-full text-xs font-bold cursor-default"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.div>
        </div>

        <motion.a
          href="#projects"
          aria-label="Scroll to projects"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mt-16 hidden justify-center lg:flex"
        >
          <span className="animate-bounce-soft inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#111111] bg-white shadow-[3px_3px_0px_#111111]">
            <ChevronDown size={20} />
          </span>
        </motion.a>
      </div>
    </section>
  )
}
