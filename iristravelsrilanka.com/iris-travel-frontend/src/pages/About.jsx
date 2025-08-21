import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function About() {
  const [about, setAbout] = useState({ title: 'About Iris Travel', description: '' })

  useEffect(() => {
    fetch('/api/about')
      .then(res => res.json())
      .then(data => setAbout(data))
      .catch(() => {})
  }, [])

  return (
    <div className="pt-28 pb-20 bg-soft min-h-screen">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <motion.img
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?q=80&w=1200&auto=format&fit=crop"
          alt="Sri Lanka"
          className="w-full h-80 object-cover rounded-2xl shadow-lg"
        />
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-serif text-ocean mb-4">{about.title}</h2>
          <p className="text-gray-700 leading-relaxed">{about.description || 'We create unforgettable journeys across Sri Lanka, blending culture, adventure, and relaxation.'}</p>
        </motion.div>
      </div>
    </div>
  )
}


