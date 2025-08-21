import { useRef } from 'react'

export default function Button({ children, className = '', onClick, variant = 'default', ...props }) {
  const btnRef = useRef(null)

  const handleClick = (e) => {
    const button = btnRef.current
    if (button) {
      const rect = button.getBoundingClientRect()
      const ripple = document.createElement('span')
      const size = Math.max(rect.width, rect.height)
      ripple.style.width = ripple.style.height = `${size}px`
      ripple.style.left = `${e.clientX - rect.left}px`
      ripple.style.top = `${e.clientY - rect.top}px`
      ripple.className = 'ripple-span animate-ripple'
      button.appendChild(ripple)
      setTimeout(() => ripple.remove(), 600)
    }
    onClick && onClick(e)
  }

  const getButtonClasses = () => {
    const baseClasses = 'ripple-container inline-flex items-center justify-center rounded-xl font-medium shadow-lg transition-all duration-300 px-6 py-3 hover:scale-105'
    
    switch (variant) {
      case 'shimmer':
        return `${baseClasses} shimmer-button text-white font-semibold`
      case 'outline':
        return `${baseClasses} border-2 border-gold text-gold hover:bg-gold hover:text-white`
      default:
        return `${baseClasses} bg-gradient-to-r from-gold via-coral to-accent text-white font-semibold hover:shadow-xl`
    }
  }

  return (
    <button
      ref={btnRef}
      onClick={handleClick}
      className={`${getButtonClasses()} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}


