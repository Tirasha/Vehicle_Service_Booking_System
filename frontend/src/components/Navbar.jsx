import React, { useState } from 'react'
import { Search, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const location = useLocation()

  // Admin pages and login pages where navbar should be hidden
  const hiddenPages = ['/admin', '/admin/dashboard', '/admin/bookings', '/admin/services', '/login']
  const shouldHideNavbar = hiddenPages.some(page => location.pathname.startsWith(page))

  // Hide navbar on admin pages and login page
  if (shouldHideNavbar) {
    return null
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Left: Logo */}
          <div className="flex-shrink-0">
            <Link to="/"><span className="text-2xl font-bold text-blue-600">ReadyBay.</span></Link>
          </div>

          {/* Center: Menu items (Desktop) */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/">
              <span className="text-gray-700 hover:text-blue-600 transition font-medium">Home</span></Link>
            <Link to="/services">
              <span className="text-gray-700 hover:text-blue-600 transition font-medium">Services</span>
            </Link>
            
            {/* Book Service Button */}
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition shadow-md hover:shadow-lg">
              <Link to="/book">Book Service</Link>
            </button>
          </div>

          {/* Right: Search and Login (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-gray-100 text-gray-800 rounded-lg pl-4 pr-10 py-2 w-48 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              />
              <Search className="absolute right-3 top-2.5 w-5 h-5 text-gray-500" />
            </div>
            
            {/* Login Link */}
            <Link
              to="/login"
              className="text-gray-700 hover:text-blue-600 font-semibold transition"
            >
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute left-0 right-0 top-16 w-full bg-gray-50 border-t border-gray-200 shadow-md">
            <div className="px-2 pt-2 pb-3 space-y-1 max-w-7xl mx-auto">
              <a
                href="#home"
                className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
              >
                Home
              </a>
              <a
                href="#services"
                className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
              >
                Services
              </a>
              
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition mt-2 ml-3">
                Book Service
              </button>

              {/* Mobile Search */}
              <div className="px-3 py-2 mt-3">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search services..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-white text-gray-800 rounded-lg pl-4 pr-10 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-300"
                  />
                  <Search className="absolute right-3 top-2.5 w-5 h-5 text-gray-500" />
                </div>
              </div>

              <Link
                to="/login"
                className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition font-semibold"
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar