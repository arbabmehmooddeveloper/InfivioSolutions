import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | InfivioSolutions'
  }, [])
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center">
      <p className="section-badge mb-5">Error 404</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">This page could not be found.</h1>
      <p className="mt-4 max-w-xl text-[#A6B0C3]">
        The link may be outdated, or the page may have moved. Return home to explore InfivioSolutions
        products and services.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          Back to Home
          <ArrowRight size={16} />
        </Link>
        <Link to="/#products" className="btn-ghost">
          View Products
        </Link>
      </div>
    </section>
  )
}
