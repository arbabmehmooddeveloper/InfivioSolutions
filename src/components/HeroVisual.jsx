import { motion, useReducedMotion } from 'framer-motion'
import { Bot, Layers, Wrench } from 'lucide-react'
import { easeOut } from '../motion.js'

const tiles = [
  {
    name: 'Dukoon Dost AI',
    icon: Bot,
    className: 'bg-gradient-to-br from-[#8758FF] to-[#5b3ad6] shadow-[0_10px_30px_rgba(135,88,255,0.35)]',
  },
  {
    name: 'FixWalay',
    icon: Wrench,
    className: 'bg-gradient-to-br from-[#1d4ed8] to-[#00D4FF] shadow-[0_10px_30px_rgba(0,212,255,0.28)]',
  },
  {
    name: 'More Products',
    icon: Layers,
    className: 'border border-white/10 bg-white/5',
    iconClass: 'text-cyan',
  },
]

export default function HeroVisual() {
  const reduce = useReducedMotion()

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="orb left-6 top-8 h-40 w-40 bg-[#00D4FF]/30" />
      <div className="orb orb-delay right-0 top-0 h-52 w-52 bg-[#8758FF]/35" />
      <div className="orb orb-delay-2 bottom-4 left-16 h-36 w-36 bg-[#4361EE]/35" />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 36, rotateX: 10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, ease: easeOut, delay: 0.15 }}
        className="relative"
        style={{ perspective: 1400 }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div
            className="relative overflow-hidden rounded-[28px] border border-cyan/30 bg-[#0B1328]/80 p-4 shadow-[0_0_80px_rgba(67,97,238,0.35)] backdrop-blur-xl"
            style={{ transform: 'rotateY(-16deg) rotateX(8deg)' }}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-xs font-medium text-white/80">InfivioSolutions</span>
              </div>
              <div className="glow-pulse h-2 w-16 rounded-full bg-white/10" />
            </div>

            <div className="grid grid-cols-[72px_1fr] gap-3">
              <div className="space-y-2 rounded-2xl bg-white/4 p-2">
                {['Home', 'Products', 'Services', 'About'].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.08, duration: 0.5, ease: easeOut }}
                    className={`rounded-lg px-2 py-1.5 text-[10px] ${
                      index === 1 ? 'bg-electric/30 text-white' : 'text-white/45'
                    }`}
                  >
                    {item}
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {tiles.map((tile, index) => {
                  const Icon = tile.icon
                  return (
                    <motion.div
                      key={tile.name}
                      initial={reduce ? false : { opacity: 0, y: 16, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.55 + index * 0.12, duration: 0.65, ease: easeOut }}
                      className={`rounded-2xl p-3 ${tile.className}`}
                    >
                      <Icon className={`mb-6 ${tile.iconClass ?? 'text-white'}`} size={22} />
                      <p className="text-[11px] font-semibold leading-tight text-white">{tile.name}</p>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            <motion.div
              className="mt-3 h-16 rounded-2xl bg-gradient-to-r from-electric/20 via-cyan/10 to-purple/20"
              animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <div className="glow-pulse mx-auto mt-3 h-3 w-[78%] rounded-full bg-gradient-to-r from-transparent via-cyan/70 to-transparent blur-[2px]" />
        </motion.div>
      </motion.div>
    </div>
  )
}
