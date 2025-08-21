export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-soft via-blue-50 to-purple-50 text-center p-10">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-5xl font-serif text-ocean mb-6">Contact Us</h2>
        <p className="text-xl text-gray-600 mb-8">Have questions? We'd love to hear from you and help plan your perfect Sri Lankan adventure.</p>
        
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 mb-8">
          <div className="space-y-4 text-gray-700">
            <div className="flex items-center justify-center space-x-3">
              <span className="text-2xl">📍</span>
              <p className="text-lg">Colombo, Sri Lanka</p>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <span className="text-2xl">📞</span>
              <p className="text-lg">+94 77 123 4567</p>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <span className="text-2xl">✉️</span>
              <p className="text-lg">info@iristravelsrilanka.com</p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => window.location.href = 'mailto:info@iristravelsrilanka.com'}
          className="px-8 py-4 bg-gradient-to-r from-gold via-coral to-accent text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg"
        >
          Contact via Email
        </button>
      </div>
    </div>
  )
}


