import { Link } from 'react-router-dom'
import { site } from '../config/site.js'

export default function Logo({ compact = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 no-underline" aria-label={`${site.name} home`}>
      <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#0C1428" />
        <path d="M14 46L32 12L50 46H40.5L32 28.5L23.5 46H14Z" fill="url(#logoGrad)" />
        <path d="M24 46L32 30L40 46H24Z" fill="#00D4FF" />
        <defs>
          <linearGradient id="logoGrad" x1="14" y1="12" x2="50" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00D4FF" />
            <stop offset="0.55" stopColor="#4361EE" />
            <stop offset="1" stopColor="#8758FF" />
          </linearGradient>
        </defs>
      </svg>
      {!compact && (
        <span className="font-heading text-[1.05rem] font-semibold tracking-tight text-white">
          Infivio<span className="text-cyan">Solutions</span>
        </span>
      )}
    </Link>
  )
}
