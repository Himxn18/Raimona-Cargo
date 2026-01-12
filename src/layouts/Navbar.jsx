import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import image from '../assets/image.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Add shadow on scroll for a premium feel
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Booking', path: '/booking' },
    { name: 'Branches', path: '/branches' },
    { name: 'Contact', path: '/contact' },
    { name: 'Admin', path: '/admin' }
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 border-b border-white/10 ${
        scrolled 
          ? 'bg-[#0f172a]/80 backdrop-blur-md shadow-lg py-2' // Darker, glass effect on scroll
          : 'bg-[#0f172a] py-4' // Solid dark on top
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative overflow-hidden rounded-lg">
                <img 
                    src={image} 
                    alt="RG Logo" 
                    className="w-10 h-10 object-cover transform group-hover:scale-110 transition-transform duration-300" 
                />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-300 to-purple-200/90 bg-clip-text text-transparent transition-colors">
              Raimona Cargo
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full ${
                  isActive(link.path)
                    ? 'text-white bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)]' // Active state: subtle glow
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-white/10 transition-colors focus:outline-none"
          >
            <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
                <span className={`block w-full h-0.5 bg-current transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block w-full h-0.5 bg-current transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block w-full h-0.5 bg-current transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu (Animated Dropdown) */}
        <div 
            className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="flex flex-col space-y-2 pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive(link.path)
                    ? 'bg-blue-600/20 text-blue-200 border border-blue-500/30'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar