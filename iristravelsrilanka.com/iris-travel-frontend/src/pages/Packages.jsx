import { useEffect, useState } from 'react'
import Card from '../components/Card.jsx'
import Toast from '../components/Toast.jsx'

export default function Packages() {
  const [packages, setPackages] = useState([])
  const [toast, setToast] = useState('')

  useEffect(() => {
    fetch('/api/packages')
      .then(res => res.json())
      .then(data => setPackages(data))
      .catch(() => setPackages([]))
  }, [])

  const handleLearnMore = () => {
    setToast('Coming soon!')
  }

  return (
    <div className="pt-28 pb-20 bg-gradient-to-br from-soft via-blue-50 to-purple-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-ocean mb-4">Featured Packages</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our handpicked collection of extraordinary Sri Lankan adventures, 
            from pristine beaches to misty mountains
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((p, idx) => (
            <Card key={idx} image={p.image} title={p.title} description={p.description} price={p.price} onAction={handleLearnMore} />
          ))}
        </div>
      </div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
    </div>
  )
}


