import { useState } from 'react'
import { Menu, X } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    'Home',
    'About',
    'Skills',
    'Projects',
    'Contact',
  ]

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#080812]/90 backdrop-blur-lg border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        <a href="#home" className="text-2xl font-bold text-violet-400">
          Portfolio<span className="text-white">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={'#' + link.toLowerCase()}
              className="text-gray-300 hover:text-violet-400 transition"
            >
              {link}
            </a>
          ))}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-5 px-6 pb-6">
          {links.map((link) => (
            <a
              key={link}
              href={'#' + link.toLowerCase()}
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-violet-400"
            >
              {link}
            </a>
          ))}
        </div>
      )}

    </nav>
  )
}

export default Navbar