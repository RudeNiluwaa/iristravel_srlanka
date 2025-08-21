import { useEffect } from 'react'

export default function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-6 right-6 bg-ocean text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in">
      {message}
    </div>
  )
}


