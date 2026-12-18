import { motion, useReducedMotion } from 'framer-motion'
import { aboutPoints } from '../data/content.js'
import { site } from '../config/site.js'
import { Reveal } from './Reveal.jsx'
import { easeOut, viewport } from '../motion.js'

export default function About() {
  const reduce = useReducedMotion()

  return (
    <section id="about" className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="section-badge mb-4">About InfivioSolutions</div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Imagine. Innovate. Infivio.
          </h2>
          <p className="mt-4 text-base leading-7 text-[#A6B0C3]">
            {site.name} is an AI and technology company focused on building intelligent digital
            products. We help ideas become useful platforms — from customer support intelligence
            to on-demand services and custom software.
          </p>
          <p className="mt-4 text-base leading-7 text-[#A6B0C3]">
            Our work sits at the intersection of product design, engineering, and applied AI.
            The goal is simple: create technology that feels modern, works reliably, and solves
            real problems for businesses and the people they serve.
          </p>
        </Reveal>

        <div className="grid gap-4">
          {aboutPoints.map((point, index) => (
            <motion.article
              key={point.title}
              initial={reduce ? false : { opacity: 0, x: 28 }}
              whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
              whileHover={reduce ? undefined : { x: 6, transition: { duration: 0.35, delay: 0, ease: easeOut } }}
              viewport={viewport}
              transition={{ duration: 0.75, ease: easeOut, delay: index * 0.1 }}
              className="glass rounded-3xl p-5"
            >
              <h3 className="text-lg font-semibold">{point.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#A6B0C3]">{point.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
