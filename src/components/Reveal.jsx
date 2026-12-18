import { motion, useReducedMotion } from 'framer-motion'
import { easeOut, viewport } from '../motion.js'

export function Reveal({ children, className = '', delay = 0, y = 28, x = 0, as = 'div' }) {
  const reduce = useReducedMotion()
  const Tag = motion[as] ?? motion.div

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y, x }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, x: 0 }}
      viewport={viewport}
      transition={{ duration: 0.8, ease: easeOut, delay }}
    >
      {children}
    </Tag>
  )
}
