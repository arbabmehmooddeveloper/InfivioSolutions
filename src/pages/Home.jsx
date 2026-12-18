import { useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import Products from '../components/Products.jsx'
import Services from '../components/Services.jsx'
import About from '../components/About.jsx'
import Process from '../components/Process.jsx'
import CTA from '../components/CTA.jsx'

export default function Home() {
  useEffect(() => {
    document.title = 'InfivioSolutions | Intelligent Digital Products'
  }, [])

  return (
    <>
      <Hero />
      <Products />
      <Services />
      <About />
      <Process />
      <CTA />
    </>
  )
}
