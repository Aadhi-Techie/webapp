import { useEffect, useState } from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'

import Hero from './sections/Hero'
import CollectionExplorer from './sections/CollectionExplorer'
import SignatureCollection from './sections/SignatureCollection'
import ProductGrid from './sections/ProductGrid'
import Spaces from './sections/Spaces'
import Editorial from './sections/Editorial'
import FinalCTA from './sections/FinalCTA'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [activeProduct, setActiveProduct] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    if (!loading) {
      // refresh scroll-triggered animations once real layout is in
      window.dispatchEvent(new Event('resize'))
    }
  }, [loading])

  const openProduct = (id) => setActiveProduct(id)
  const closeProduct = () => setActiveProduct(null)

  const goToCollection = (id) => {
    setFilter(id)
    const el = document.querySelector('#catalogue')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <div className="grain" />
      <Preloader onDone={() => setLoading(false)} />
      <Navbar />

      <main>
        <Hero />
        <CollectionExplorer onSelect={goToCollection} />
        <SignatureCollection onSelect={openProduct} />
        <ProductGrid onSelect={openProduct} filter={filter} setFilter={setFilter} />
        <Spaces />
        <Editorial />
        <FinalCTA />
      </main>

      <Footer />
      <WhatsAppFloat />

      <ProductModal productId={activeProduct} onClose={closeProduct} onSelect={openProduct} />
    </>
  )
}
