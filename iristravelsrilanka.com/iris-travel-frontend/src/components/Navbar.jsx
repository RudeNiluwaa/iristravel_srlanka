import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full flex justify-between items-center px-8 py-4 bg-white/90 backdrop-blur-md shadow-lg z-50 border-b border-gray-100">
      <Link to="/" className="text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-ocean via-accent to-coral font-bold">
        Iris Travel
      </Link>
      <div className="hidden md:flex items-center space-x-8 text-charcoal">
        <NavLink 
          to="/" 
          className={({isActive}) => `hover:text-gold transition-colors duration-300 font-medium ${isActive ? 'text-gold' : ''}`}
        >
          Home
        </NavLink>
        <NavLink 
          to="/packages" 
          className={({isActive}) => `hover:text-gold transition-colors duration-300 font-medium ${isActive ? 'text-gold' : ''}`}
        >
          Packages
        </NavLink>
        <NavLink 
          to="/about" 
          className={({isActive}) => `hover:text-gold transition-colors duration-300 font-medium ${isActive ? 'text-gold' : ''}`}
        >
          About Us
        </NavLink>
        <NavLink 
          to="/contact" 
          className={({isActive}) => `hover:text-gold transition-colors duration-300 font-medium ${isActive ? 'text-gold' : ''}`}
        >
          Contact
        </NavLink>
      </div>
    </nav>
  )
}


