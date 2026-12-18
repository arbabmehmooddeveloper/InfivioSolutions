import { motion, useReducedMotion } from 'framer-motion'
import { Bot, MapPin, Rocket, Wrench } from 'lucide-react'

export default function ProductVisual({ slug }) {
  const reduce = useReducedMotion()

  if (slug === 'dukoon-dost-ai') {
    return (
      <div className="relative mt-6 h-40 overflow-hidden rounded-2xl bg-gradient-to-br from-[#2a1658] to-[#120b28]">
        <div className="orb -right-6 -top-8 h-28 w-28 bg-[#8758FF]/40" />
        <motion.div
          className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-[#1a1033]/90 p-3 shadow-xl"
          animate={reduce ? undefined : { y: [8, 0, 8] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8758FF]/30">
              <Bot size={16} className="text-white" />
            </div>
            <div className="rounded-full bg-white/8 px-3 py-1 text-[11px] text-white/80">
              How can I help you today?
            </div>
          </div>
          <div className="flex gap-1.5 pl-10">
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                className="h-1.5 w-1.5 rounded-full bg-white/50"
                animate={reduce ? undefined : { opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: dot * 0.18, ease: 'easeInOut' }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    )
  }

  if (slug === 'fixwalay') {
    return (
      <div className="relative mt-6 h-40 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b2a4a] to-[#071525]">
        <motion.div
          className="absolute left-6 top-8 text-cyan"
          animate={reduce ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <MapPin size={22} />
        </motion.div>
        <motion.div
          className="absolute bottom-0 right-6 h-[118px] w-[92px] rounded-t-[22px] border border-cyan/30 bg-[#0d1b33] p-2 shadow-[0_0_30px_rgba(0,212,255,0.25)]"
          animate={reduce ? undefined : { y: [16, 0] }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/20" />
          <div className="grid grid-cols-2 gap-1.5">
            {['Home', 'Cleaning', 'AC', 'More'].map((item) => (
              <div key={item} className="rounded-lg bg-white/8 px-1 py-2 text-center text-[9px] text-white/75">
                {item}
              </div>
            ))}
          </div>
        </motion.div>
        <div className="absolute bottom-8 left-5 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/15">
          <Wrench size={18} className="text-cyan" />
        </div>
      </div>
    )
  }

  return (
    <div className="relative mt-6 h-40 overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1440] to-[#0b1730]">
      <div className="absolute inset-x-8 bottom-0 h-24 rounded-t-3xl border border-white/10 bg-white/5" />
      <div className="absolute inset-x-14 bottom-0 h-28 rounded-t-3xl border border-cyan/20 bg-gradient-to-b from-[#4361EE]/30 to-transparent" />
      <motion.div
        className="absolute bottom-10 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-2xl bg-white/10"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Rocket className="text-cyan" size={22} />
      </motion.div>
    </div>
  )
}
