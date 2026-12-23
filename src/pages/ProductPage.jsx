import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { products } from '../data/content.js'
import ProductVisual from '../components/ProductVisual.jsx'
import { easeOut } from '../motion.js'
import NotFound from './NotFound.jsx'

export default function ProductPage() {
  const reduce = useReducedMotion()
  const { slug } = useParams()
  const product = products.find((item) => item.slug === slug)

  useEffect(() => {
    document.title = product
      ? `${product.name} | InfivioSolutions`
      : 'Page not found | InfivioSolutions'
  }, [product])

  if (!product) return <NotFound />

  return (
    <section className="mx-auto max-w-5xl px-5 py-16 lg:px-8">
      <Link to="/#products" className="mb-8 inline-flex items-center gap-2 text-sm text-[#A6B0C3] hover:text-white">
        <ArrowLeft size={16} />
        Back to products
      </Link>

      <div className="glass rounded-[32px] p-6 sm:p-10">
        <span className="section-badge">{product.badge}</span>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">{product.name}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[#A6B0C3]">{product.description}</p>

        <div className="mt-8 max-w-xl">
          <ProductVisual slug={product.slug} />
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {product.highlights.map((item, index) => (
            <motion.li
              key={item}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easeOut, delay: 0.12 + index * 0.07 }}
              className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-sm text-white/90"
            >
              {item}
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {product.url ? (
            <a href={product.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Visit {product.name}
              <ArrowRight size={16} />
            </a>
          ) : null}
          <Link to="/#contact" className={product.url ? 'btn-ghost' : 'btn-primary'}>
            Discuss this product
            <ArrowRight size={16} />
          </Link>
          <Link to="/#products" className="btn-ghost">
            View all products
          </Link>
        </div>
      </div>
    </section>
  )
}
