import { motion, useReducedMotion } from 'framer-motion'
import { processSteps } from '../data/content.js'
import { Reveal } from './Reveal.jsx'
import { easeOut, viewport } from '../motion.js'

export default function Process() {
  const reduce = useReducedMotion()

  return (
    <section id="process" className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <Reveal className="mx-auto mb-12 max-w-2xl text-center">
        <div className="section-badge mb-4">How We Work</div>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Our Development Process</h2>
        <p className="mt-3 text-[#A6B0C3]">
          A clear path from first conversation to a product that can keep improving after launch.
        </p>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {processSteps.map((item, index) => (
          <motion.article
            key={item.step}
            initial={reduce ? false : { opacity: 0, y: 28 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            whileHover={reduce ? undefined : { y: -6, transition: { duration: 0.35, delay: 0, ease: easeOut } }}
            viewport={viewport}
            transition={{ duration: 0.7, ease: easeOut, delay: index * 0.08 }}
            className="glass rounded-3xl p-5"
          >
            <motion.p
              className="font-heading text-sm font-semibold text-cyan"
              initial={reduce ? false : { opacity: 0, scale: 0.8 }}
              whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
              viewport={viewport}
              transition={{ duration: 0.5, ease: easeOut, delay: 0.15 + index * 0.08 }}
            >
              {item.step}
            </motion.p>
            <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#A6B0C3]">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
