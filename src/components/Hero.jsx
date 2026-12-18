import { Link } from 'react-router-dom'
import { ArrowRight, Code2, Sparkles, Users } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import HeroVisual from './HeroVisual.jsx'
import { easeOut } from '../motion.js'
import { stats } from '../data/content.js'

const statIcons = {
  products: Sparkles,
  experts: Code2,
  users: Users,
}

const fade = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: easeOut, delay },
})

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="home" className="relative mx-auto max-w-7xl px-5 pb-16 pt-10 lg:px-8 lg:pb-24 lg:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div {...(reduce ? {} : fade(0))} className="section-badge mb-5">
            AI & Technology Company
          </motion.div>

          <motion.h1
            {...(reduce ? {} : fade(0.1))}
            className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Building Intelligent Digital Products for{' '}
            <span className="gradient-text">a Smarter Future.</span>
          </motion.h1>

          <motion.p
            {...(reduce ? {} : fade(0.22))}
            className="mt-5 max-w-xl text-base leading-7 text-[#A6B0C3] sm:text-lg"
          >
            InfivioSolutions transforms ideas into powerful digital products. From AI-powered
            customer support to on-demand service platforms, we build technology that makes
            businesses smarter and life easier.
          </motion.p>

          <motion.div {...(reduce ? {} : fade(0.34))} className="mt-8 flex flex-wrap gap-3">
            <Link to="/#products" className="btn-primary">
              Explore Our Products
              <ArrowRight size={16} />
            </Link>
            <Link to="/#contact" className="btn-ghost">
              Let&apos;s Build Together
            </Link>
          </motion.div>

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
            {stats.map((stat, index) => {
              const Icon = statIcons[stat.id]
              return (
                <motion.div
                  key={stat.id}
                  {...(reduce ? {} : fade(0.46 + index * 0.08))}
                  className="flex items-start gap-2.5"
                >
                  <motion.span
                    animate={reduce ? undefined : { y: [0, -3, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
                    className="mt-1 text-cyan"
                  >
                    <Icon size={18} />
                  </motion.span>
                  <div>
                    <p className="font-heading text-xl font-semibold text-white" title={stat.hint}>
                      {stat.value}
                    </p>
                    <p className="text-xs text-[#A6B0C3]">{stat.label}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}
