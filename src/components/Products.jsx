import { Link } from 'react-router-dom'
import { ArrowRight, Bot, Layers, Wrench } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { products } from '../data/content.js'
import ProductVisual from './ProductVisual.jsx'
import { Reveal } from './Reveal.jsx'
import { easeOut, viewport } from '../motion.js'

const icons = {
  'dukoon-dost-ai': Bot,
  fixwalay: Wrench,
  'more-products': Layers,
}

const cardStyles = {
  purple: 'from-[#1a1238] to-[#10182f] border-[#8758FF]/25',
  cyan: 'from-[#0d2238] to-[#0d1730] border-cyan/20',
  blue: 'from-[#14183a] to-[#10182f] border-electric/25',
}

function ProductCardBody({ product, Icon, reduce }) {
  return (
    <>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={reduce ? undefined : { rotate: 8, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/8"
          >
            <Icon size={20} className="text-white" />
          </motion.div>
          <h3 className="text-lg font-semibold">{product.name}</h3>
        </div>
        <span className="rounded-full bg-white/8 px-2.5 py-1 text-[11px] font-medium text-white/80">
          {product.badge}
        </span>
      </div>
      <p className="min-h-[72px] text-sm leading-6 text-[#A6B0C3]">{product.summary}</p>
      <span className="link-arrow mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan">
        {product.cta}
        <ArrowRight size={15} />
      </span>
      <ProductVisual slug={product.slug} />
    </>
  )
}

export default function Products() {
  const reduce = useReducedMotion()

  return (
    <section id="products" className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <Reveal className="mx-auto mb-12 max-w-2xl text-center">
        <div className="section-badge mb-4">Our Products</div>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Technology Products That Make a Difference.
        </h2>
        <p className="mt-3 text-[#A6B0C3]">
          A growing ecosystem of digital products, built by InfivioSolutions.
        </p>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-3">
        {products.map((product, index) => {
          const Icon = icons[product.slug]
          return (
            <motion.article
              key={product.slug}
              initial={reduce ? false : { opacity: 0, y: 36 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              whileHover={reduce ? undefined : { y: -8, transition: { duration: 0.35, delay: 0, ease: easeOut } }}
              viewport={viewport}
              transition={{ duration: 0.75, ease: easeOut, delay: index * 0.1 }}
              className={`rounded-[28px] border bg-gradient-to-b transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(67,97,238,0.18)] ${cardStyles[product.accent]}`}
            >
              {product.url ? (
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block cursor-pointer p-6"
                  aria-label={`${product.cta}. Opens ${product.url}`}
                >
                  <ProductCardBody product={product} Icon={Icon} reduce={reduce} />
                </a>
              ) : (
                <Link to={`/products/${product.slug}`} className="block cursor-pointer p-6">
                  <ProductCardBody product={product} Icon={Icon} reduce={reduce} />
                </Link>
              )}
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
