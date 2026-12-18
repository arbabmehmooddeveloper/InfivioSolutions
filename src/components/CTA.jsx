import { useState } from 'react'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../config/site.js'
import { Reveal } from './Reveal.jsx'
import { easeOut, viewport } from '../motion.js'

export default function CTA() {
  const reduce = useReducedMotion()
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const subject = encodeURIComponent(`Project inquiry from ${form.name || 'website visitor'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 32, scale: 0.98 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
        viewport={viewport}
        transition={{ duration: 0.85, ease: easeOut }}
        className="overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#111B35] via-[#0d1630] to-[#15103a] p-6 sm:p-10"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <Reveal>
            <div className="section-badge mb-4">Let&apos;s Build Together</div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to turn your idea into an intelligent digital product?
            </h2>
            <p className="mt-4 max-w-xl text-[#A6B0C3]">
              Tell us what you want to build. We will help you shape the product, technology, and
              next steps.
            </p>
            <a href={`mailto:${site.email}`} className="btn-primary mt-8">
              <Mail size={16} />
              {site.email}
            </a>
            <p className="mt-5 flex items-start gap-2 text-sm leading-6 text-[#A6B0C3]">
              <MapPin size={16} className="mt-0.5 shrink-0 text-cyan" />
              {site.address}
            </p>
          </Reveal>

          <motion.form
            onSubmit={handleSubmit}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.15 }}
            className="glass rounded-3xl p-5 sm:p-6"
          >
            <label className="mb-3 block text-sm">
              <span className="mb-1.5 block text-[#A6B0C3]">Name</span>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-[#080D1B]/70 px-3 py-2.5 text-white outline-none transition duration-300 focus:border-cyan/50 focus:shadow-[0_0_0_3px_rgba(0,212,255,0.12)]"
              />
            </label>
            <label className="mb-3 block text-sm">
              <span className="mb-1.5 block text-[#A6B0C3]">Email</span>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-[#080D1B]/70 px-3 py-2.5 text-white outline-none transition duration-300 focus:border-cyan/50 focus:shadow-[0_0_0_3px_rgba(0,212,255,0.12)]"
              />
            </label>
            <label className="mb-4 block text-sm">
              <span className="mb-1.5 block text-[#A6B0C3]">Project details</span>
              <textarea
                required
                name="message"
                rows="4"
                value={form.message}
                onChange={handleChange}
                className="w-full resize-y rounded-xl border border-white/10 bg-[#080D1B]/70 px-3 py-2.5 text-white outline-none transition duration-300 focus:border-cyan/50 focus:shadow-[0_0_0_3px_rgba(0,212,255,0.12)]"
              />
            </label>
            <button type="submit" className="btn-primary w-full">
              Send Message
              <ArrowRight size={16} />
            </button>
            <p className="mt-3 text-xs text-[#A6B0C3]">
              This form opens your email app. No backend is required.
            </p>
          </motion.form>
        </div>
      </motion.div>
    </section>
  )
}
