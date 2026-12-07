import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Mail } from 'lucide-react'
import type { HeroData } from '../data/siteData'

interface HeroProps {
  data: HeroData
}

export default function Hero({ data }: HeroProps) {
  return (
    <section id="home" className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] text-xs font-bold uppercase tracking-wide mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f5c518] border border-[#111111]"></span>
              {data.badge}
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6">
              {data.headingLine1}
              <br />
              <span className="inline-block px-3 py-0.5 bg-[#f5c518] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] rounded-xl my-1">
                {data.headingHighlight}
              </span>
              <br />
              {data.headingLine3}
            </h1>

            <p className="text-lg text-gray-600 max-w-lg mb-8 leading-relaxed">
              {data.subtitle}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white border-2 border-[#111111] rounded-xl font-bold shadow-[4px_4px_0px_#f5c518] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#f5c518] transition-all"
              >
                View Projects
                <ArrowRight size={18} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#111111] rounded-xl font-bold shadow-[4px_4px_0px_#111111] hover:bg-[#f5c518] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#111111] transition-all"
              >
                <Mail size={18} />
                Contact Me
              </a>
              <a
                href="https://github.com/dami_drayco"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#111111] rounded-xl font-bold shadow-[4px_4px_0px_#111111] hover:bg-[#f5c518] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#111111] transition-all"
              >
                <ExternalLink size={18} />
                GitHub
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-3xl border-2 border-[#111111] shadow-[6px_6px_0px_#111111] p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#f5c518]/30 rounded-full -translate-y-1/2 translate-x-1/2 border-2 border-[#111111]/10"></div>
              
              <div className="relative space-y-6">
                {data.image && (
                  <div className="rounded-2xl overflow-hidden border border-black/5 h-44">
                    <img
                      src={data.image}
                      alt="Hero showcase"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-500 mb-1">Currently building</p>
                  <p className="text-xl font-semibold">{data.currentlyBuilding}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#f7f5f0] border-2 border-[#111111] rounded-2xl p-4">
                    <p className="text-2xl font-black">{data.projectCountLabel}</p>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-600">Projects</p>
                  </div>
                  <div className="bg-[#f7f5f0] border-2 border-[#111111] rounded-2xl p-4">
                    <p className="text-2xl font-black">{data.stackLabel}</p>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-600">Stack</p>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Tech I work with</p>
                  <div className="flex flex-wrap gap-2">
                    {data.techStack.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-[#f7f5f0] border border-[#111111] rounded-full text-xs font-bold">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}