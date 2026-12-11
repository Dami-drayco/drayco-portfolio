import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, Shield, Monitor, Globe, ShoppingBag, Code, Cpu, Folder, Zap } from 'lucide-react'
import { Reveal, Tilt } from './motion'
import type { ProjectItem } from '../data/siteData'

const ICON_MAP = {
  Shield,
  Monitor,
  Globe,
  ShoppingBag,
  Code,
  Cpu,
  Zap,
}

const FOLDER_THEMES = [
  { bg: 'bg-[#2f54eb]', text: 'text-white', subtext: 'text-white/85', tab: 'bg-[#2f54eb] text-white' },
  { bg: 'bg-[#d94826]', text: 'text-white', subtext: 'text-white/85', tab: 'bg-[#d94826] text-white' },
  { bg: 'bg-[#f5c518]', text: 'text-[#111111]', subtext: 'text-[#111111]/80', tab: 'bg-[#f5c518] text-[#111111]' },
  { bg: 'bg-[#c4b5fd]', text: 'text-[#111111]', subtext: 'text-[#111111]/80', tab: 'bg-[#c4b5fd] text-[#111111]' },
]

interface ProjectsProps {
  projects: ProjectItem[]
}

export default function Projects({ projects }: ProjectsProps) {
  const reduce = useReducedMotion()
  if (!projects.length) return null

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] text-xs font-bold uppercase tracking-wider mb-4">
            <Folder size={14} className="fill-[#f5c518]" />
            01 · Selected Work
          </div>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-3">
            Selected{" "}
            <span className="inline-block px-3 py-0.5 bg-[#f5c518] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] rounded-xl">
              Projects
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Real-world applications focused on security, automation, and practical utility.
          </p>
        </Reveal>

        {/* Vertically Stacked Sticky Folder Cards */}
        <div className="space-y-8">
          {projects.map((project, index) => {
            const theme = FOLDER_THEMES[index % FOLDER_THEMES.length]
            const Icon = ICON_MAP[project.iconName] ?? Code
            const topOffset = 88 + index * 24

            return (
              <div
                key={project.id}
                className="sticky"
                style={{ top: `${topOffset}px`, zIndex: index + 1 }}
              >
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 60, rotate: index % 2 ? 1.2 : -1.2, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                {/* Folder Tab */}
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-t-2xl border-2 border-b-0 border-[#111111] text-xs font-black uppercase tracking-wider ${theme.tab}`}
                >
                  <span>0{index + 1}</span>
                  <span className="opacity-60">/</span>
                  <span>{project.title}</span>
                </div>

                {/* Folder Card Body */}
                <article
                  className={`${theme.bg} ${theme.text} rounded-3xl rounded-tl-none border-2 border-[#111111] shadow-[8px_8px_0px_#111111] p-6 sm:p-10`}
                >
                  <div className="grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-5">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#111111] border-2 border-[#111111] text-xs font-black uppercase tracking-wider">
                        {project.category || 'Featured Build'}
                      </div>

                      <h3 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                        {project.title}
                      </h3>

                      <p className={`text-base sm:text-lg leading-relaxed ${theme.subtext}`}>
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.tags.map((tag, ti) => (
                          <motion.span
                            key={tag}
                            initial={reduce ? false : { opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.25 + ti * 0.07, type: 'spring', stiffness: 320, damping: 15 }}
                            whileHover={reduce ? undefined : { scale: 1.12, rotate: ti % 2 ? 3 : -3 }}
                            className="px-3 py-1 bg-white text-[#111111] border-2 border-[#111111] rounded-full text-xs font-bold cursor-default"
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>

                      <div className="pt-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shine group inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#111111] border-2 border-[#111111] rounded-xl font-bold text-sm shadow-[3px_3px_0px_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#111111] transition-all"
                        >
                          View Project
                          <ExternalLink size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <Tilt max={5}>
                      <div className="shine bg-white text-[#111111] rounded-2xl border-2 border-[#111111] shadow-[5px_5px_0px_#111111] overflow-hidden h-64 flex items-center justify-center relative">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-3 text-black/25">
                            <span className="animate-floaty inline-block">
                              <Icon size={64} />
                            </span>
                            <span className="text-xs font-bold uppercase tracking-widest text-black/40">
                              {project.title}
                            </span>
                          </div>
                        )}
                      </div>
                      </Tilt>
                    </div>
                  </div>
                </article>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
