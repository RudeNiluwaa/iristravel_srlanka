export default function Footer() {
  return (
    <footer className="mt-24 bg-ocean text-soft py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-serif text-lg">Iris Travel Sri Lanka</p>
        <p className="text-sm opacity-80">© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  )
}


