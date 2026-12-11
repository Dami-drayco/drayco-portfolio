import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from 'framer-motion'

/** Fixed ambient background: drifting aurora orbs in the existing palette + dot grid. */
export function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="dot-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]" />
      <div className="animate-aurora absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#0B7A43]/35 blur-3xl" />
      <div
        className="animate-aurora absolute top-1/3 -right-40 h-[26rem] w-[26rem] rounded-full bg-[#c4b5fd]/40 blur-3xl"
        style={{ animationDelay: '-6s' }}
      />
      <div
        className="animate-aurora absolute -bottom-40 left-1/4 h-[24rem] w-[24rem] rounded-full bg-[#2f54eb]/15 blur-3xl"
        style={{ animationDelay: '-12s' }}
      />
    </div>
  )
}

/** Soft glow that follows the cursor (fine pointers only). */
export function CursorGlow() {
  const reduce = useReducedMotion()
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const sx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 120, damping: 20, mass: 0.6 })

  useEffect(() => {
    if (reduce || window.matchMedia('(pointer: coarse)').matches) return
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX - 180)
      y.set(e.clientY - 180)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, x, y])

  if (reduce) return null
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-40 hidden h-[360px] w-[360px] rounded-full bg-[#0B7A43]/15 blur-3xl md:block"
    />
  )
}

/** Scroll progress bar pinned to the very top. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.4 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-[#0B7A43]"
    />
  )
}

/** Infinite marquee strip. */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items]
  return (
    <div
      aria-hidden
      className="marquee-mask relative overflow-hidden border-y-2 border-[#111111] bg-[#111111] py-3 text-[#f7f5f0] -rotate-1 scale-[1.02]"
    >
      <div className="animate-marquee flex w-max items-center gap-8 pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8 text-sm font-black uppercase tracking-widest whitespace-nowrap">
                {item}
                <span className="text-[#0B7A43]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
