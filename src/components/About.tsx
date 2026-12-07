import { motion } from 'framer-motion'
import type { AboutData } from '../data/siteData'

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript"] },
  { category: "Backend", items: ["Python", "FastAPI", "Flask", "Node.js", "SQLAlchemy"] },
  { category: "Tools & Others", items: ["Chrome Extensions", "OpenCV", "Git", "Docker", "ML Basics"] },
]

interface AboutProps {
  data: AboutData
}

export default function About({ data }: AboutProps) {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-6">
              About{" "}
              <span className="inline-block px-3 py-0.5 bg-[#f5c518] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] rounded-xl">
                Me
              </span>
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              {data.image && (
                <div className="rounded-2xl overflow-hidden border border-black/5 mb-6 max-w-md">
                  <img src={data.image} alt="About" className="w-full h-56 object-cover" />
                </div>
              )}
              <p>{data.bio1}</p>
              <p>{data.bio2}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            {skills.map((skill) => (
              <div key={skill.category} className="bg-white rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] p-5">
                <h3 className="font-black mb-3">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 bg-[#f7f5f0] border border-[#111111] rounded-lg text-sm font-bold"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}