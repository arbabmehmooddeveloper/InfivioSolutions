import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Logo from './Logo.jsx'
import { easeOut } from '../motion.js'
import { navLinks } from '../data/content.js'

function navHref(link) {
  return link.hash ? `/#${link.hash}` : '/'
}

export default function Navbar() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'border-b border-white/8 bg-[#080D1B]/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <motion.div
        initial={reduce ? false : { y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: easeOut }}
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"
      >
        <Logo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={navHref(link)}
              className="nav-link text-sm font-medium text-[#A6B0C3] transition-colors duration-300 hover:text-white"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link to="/#contact" className="btn-primary text-sm" onClick={() => setOpen(false)}>
            Start a Project
            <ArrowRight size={16} />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: easeOut }}
            className="overflow-hidden border-t border-white/8 bg-[#080D1B]/95 md:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5" aria-label="Mobile">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.35, ease: easeOut }}
                >
                  <Link
                    to={navHref(link)}
                    className="block rounded-xl px-3 py-3 text-base font-medium text-white/90 transition-colors duration-300 hover:bg-white/5"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link to="/#contact" className="btn-primary mt-2 text-sm" onClick={() => setOpen(false)}>
                Start a Project
                <ArrowRight size={16} />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
