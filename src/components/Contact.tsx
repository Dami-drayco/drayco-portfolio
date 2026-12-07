import { motion } from 'framer-motion'
import { Mail, ExternalLink } from 'lucide-react'
import type { ContactData } from '../data/siteData'

interface ContactProps {
  data: ContactData
}

export default function Contact({ data }: ContactProps) {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            Let's{" "}
            <span className="inline-block px-3 py-0.5 bg-[#f5c518] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] rounded-xl">
              work together
            </span>
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto">
            {data.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#111111] text-white border-2 border-[#111111] rounded-2xl font-bold shadow-[4px_4px_0px_#f5c518] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#f5c518] transition-all w-full sm:w-auto justify-center"
            >
              <Mail size={20} />
              Send me an email
            </a>
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-[#111111] rounded-2xl font-bold shadow-[4px_4px_0px_#111111] hover:bg-[#f5c518] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#111111] transition-all w-full sm:w-auto justify-center"
            >
              <ExternalLink size={20} />
              GitHub
            </a>
          </div>

          <p className="mt-8 text-sm text-gray-500">
            {data.location} • {data.email}
          </p>
        </motion.div>
      </div>
    </section>
  )
}