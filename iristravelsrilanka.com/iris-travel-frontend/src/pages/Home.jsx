import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Button from '../components/Button.jsx'

export default function Home() {
  const [videoError, setVideoError] = useState(false)
  
  const videoSources = [
    "/hero.mp4", // Local file (put your video here)
    "https://cdn.pixabay.com/vimeo/328714/sri-lanka-20951.mp4?width=1920",
    "https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=164&oauth2_token_id=57447761"
  ]

  const handleVideoError = () => {
    setVideoError(true)
  }

  return (
    <div className="min-h-screen bg-ocean text-soft">
      <section className="relative h-screen w-full">
        {!videoError ? (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={videoSources[0]}
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1590043654632-353c9f977cd3?q=80&w=1600&auto=format&fit=crop"
            onError={handleVideoError}
          />
        ) : (
          <div 
            className="absolute inset-0 w-full h-full object-cover bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1590043654632-353c9f977cd3?q=80&w=1920&auto=format&fit=crop')`
            }}
          />
        )}
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-effect rounded-3xl p-8 backdrop-blur-sm"
          >
            <h1 className="text-4xl md:text-6xl font-serif mb-6 text-white drop-shadow-lg">
              Explore Sri Lanka with <span className="text-gold">Iris Travel</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl">
              Discover pristine beaches, ancient temples, and lush tea plantations
            </p>
            <Button variant="shimmer" onClick={() => window.location.href = '/packages'} className="text-lg px-8 py-4">
              Discover Packages
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-soft via-blue-50 to-purple-50 text-charcoal">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-ocean text-center mb-16"
          >
            Why Choose Iris Travel?
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Luxury Stays', 
                text: 'Curated boutique hotels and villas with world-class amenities.',
                icon: '🏨'
              },
              { 
                title: 'Tailored Experiences', 
                text: 'Private guides and bespoke itineraries crafted just for you.',
                icon: '✨'
              },
              { 
                title: 'Seamless Travel', 
                text: 'We handle every detail from arrival to departure.',
                icon: '🚀'
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-white shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-serif text-2xl text-ocean mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}


