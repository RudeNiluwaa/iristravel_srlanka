import { motion } from 'framer-motion'

export default function Card({ image, title, description, price, onAction }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300"
    >
      <div className="overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110" 
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1541417904950-b855846fe074?q=80&w=1200&auto=format&fit=crop'
          }}
        />
      </div>
      <div className="p-6">
        <h3 className="font-serif text-2xl text-ocean mb-3 font-semibold">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gold">{price}</span>
          <button 
            onClick={onAction} 
            className="text-emerald hover:text-accent font-medium transition-colors duration-300 hover:underline"
          >
            Learn More →
          </button>
        </div>
      </div>
    </motion.div>
  )
}


