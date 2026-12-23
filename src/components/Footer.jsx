import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { Reveal } from './Reveal.jsx'
import { products } from '../data/content.js'
import { site } from '../config/site.js'

const COPYRIGHT_YEAR = new Date().getFullYear()

export default function Footer() {

  return (
    <footer className="border-t border-white/8 bg-[#070b16]">
      <Reveal className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-[#A6B0C3]">
            {site.tagline} Building intelligent digital products for a smarter future.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold">Company</h3>
          <div className="flex flex-col gap-2 text-sm text-[#A6B0C3]">
            <Link to="/" className="transition-colors duration-300 hover:text-white">Home</Link>
            <Link to="/#about" className="transition-colors duration-300 hover:text-white">About</Link>
            <Link to="/#services" className="transition-colors duration-300 hover:text-white">Services</Link>
            <Link to="/#process" className="transition-colors duration-300 hover:text-white">Process</Link>
            <Link to="/#contact" className="transition-colors duration-300 hover:text-white">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold">Products</h3>
          <div className="flex flex-col gap-2 text-sm text-[#A6B0C3]">
            {products.map((product) => (
              product.url ? (
                <a
                  key={product.slug}
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-300 hover:text-white"
                >
                  {product.name}
                </a>
              ) : (
                <Link key={product.slug} to={`/products/${product.slug}`} className="transition-colors duration-300 hover:text-white">
                  {product.name}
                </Link>
              )
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold">Contact</h3>
          <a href={`mailto:${site.email}`} className="text-sm text-[#A6B0C3] transition-colors duration-300 hover:text-white">
            {site.email}
          </a>
          <p className="mt-3 text-sm leading-6 text-[#A6B0C3]">{site.address}</p>
          <p className="mt-3 text-sm text-[#A6B0C3]">{site.domain.replace('https://', '')}</p>
        </div>
      </Reveal>

      <div className="border-t border-white/8">
        <div className="mx-auto max-w-7xl px-5 py-5 text-xs text-[#A6B0C3] lg:px-8">
          <p>© {COPYRIGHT_YEAR} {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
