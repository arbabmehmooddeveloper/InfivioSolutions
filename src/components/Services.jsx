import {
  Brain,
  Cloud,
  Code2,
  Layers,
  Settings,
  Smartphone,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { services } from '../data/content.js'
import { Reveal } from './Reveal.jsx'
import { easeOut, viewport } from '../motion.js'

const icons = {
  brain: Brain,
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  settings: Settings,
  cloud: Cloud,
}

export default function Services() {
  const reduce = useReducedMotion()

  return (
    <section id="services" className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <Reveal className="mx-auto mb-12 max-w-2xl text-center">
        <div className="section-badge mb-4">What We Do</div>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Our Technology Expertise</h2>
        <p className="mt-3 text-[#A6B0C3]">
          From idea to launch, we build reliable, scalable, and impactful digital solutions.
        </p>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {services.map((service, index) => {
          const Icon = icons[service.icon]
          return (
            <motion.article
              key={service.id}
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
              whileHover={reduce ? undefined : { y: -6, transition: { duration: 0.35, delay: 0, ease: easeOut } }}
              viewport={viewport}
              transition={{ duration: 0.7, ease: easeOut, delay: index * 0.06 }}
              className="glass rounded-3xl p-5 text-center"
            >
              <motion.div
                className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-electric/15 text-cyan"
                whileHover={reduce ? undefined : { scale: 1.08, rotate: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 16 }}
              >
                <Icon size={22} />
              </motion.div>
              <h3 className="text-sm font-semibold leading-5">{service.title}</h3>
              <p className="mt-2 text-xs leading-5 text-[#A6B0C3] xl:hidden">{service.description}</p>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
