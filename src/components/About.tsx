import { motion, useReducedMotion } from 'framer-motion'
import type { AboutData } from '../data/siteData'
import { Reveal } from './motion'

interface AboutProps {
  data: AboutData
}

export default function About({ data }: AboutProps) {
  const reduce = useReducedMotion()
  const paragraphs = data.paragraphs?.length ? data.paragraphs : [data.bio1, data.bio2]

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white/50 overflow-hidden">
      <div aria-hidden className="animate-floaty-slow pointer-events-none absolute -right-10 top-16 h-28 w-28 rounded-full border-2 border-dashed border-[#111111]/20" />
      <div aria-hidden className="animate-spin-slow pointer-events-none absolute left-[4%] bottom-14 hidden h-12 w-12 rounded-xl bg-[#0B7A43]/40 border-2 border-[#111111]/20 lg:block" />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-6">
              About{' '}
              <motion.span
                initial={reduce ? false : { rotate: 4, scale: 0.8 }}
                whileInView={{ rotate: -1.5, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 240, damping: 13 }}
                whileHover={reduce ? undefined : { rotate: 1.5, scale: 1.06 }}
                className="shine inline-block px-3 py-0.5 bg-[#0B7A43] text-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] rounded-xl cursor-default"
              >
                Me
              </motion.span>
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              {data.image && (
                <motion.div
                  whileHover={reduce ? undefined : { rotate: -1, scale: 1.02 }}
                  className="rounded-2xl overflow-hidden border-2 border-[#111111] shadow-[5px_5px_0px_#111111] mb-6 max-w-md"
                >
                  <img src={data.image} alt="Portrait of Damilare Olugbemi" className="w-full h-56 object-cover" />
                </motion.div>
              )}
              {paragraphs.map((para, i) => (
                <Reveal key={i} delay={0.1 + i * 0.12} y={16}>
                  <p>{para}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <div className="space-y-6">
            {data.skillGroups.map((skill, gi) => (
              <motion.div
                key={skill.id ?? skill.category}
                initial={reduce ? false : { opacity: 0, x: 50, rotate: gi % 2 ? 1 : -1 }}
                whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: gi * 0.14, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduce ? undefined : { y: -5, rotate: gi % 2 ? 0.6 : -0.6, boxShadow: '7px 7px 0px #111111' }}
                className="bg-white rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] p-5"
              >
                <h3 className="font-black mb-3">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, ii) => (
                    <motion.span
                      key={item}
                      initial={reduce ? false : { opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + gi * 0.14 + ii * 0.06, type: 'spring', stiffness: 340, damping: 15 }}
                      whileHover={reduce ? undefined : { scale: 1.1, rotate: ii % 2 ? 3 : -3, backgroundColor: '#0B7A43', color: '#ffffff' }}
                      className="px-3 py-1.5 bg-[#f7f5f0] border border-[#111111] rounded-lg text-sm font-bold cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
