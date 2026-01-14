import React from 'react'
import { Phone, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link to="/" className="text-2xl font-bold text-blue-600">ReadyBay.</Link>
            <p className="mt-3 text-gray-600">Trusted vehicle service with expert technicians and transparent pricing.</p>
          </div>

          <div className="flex flex-col">
            <h4 className="font-semibold text-gray-900">Quick Links</h4>
            <nav className="mt-3 flex flex-col space-y-2">
              <Link to="/" className="text-gray-600 hover:text-blue-600">Home</Link>
              <Link to="/services" className="text-gray-600 hover:text-blue-600">Services</Link>
              <Link to="/book" className="text-gray-600 hover:text-blue-600">Book Service</Link>
              <Link to="/login" className="text-gray-600 hover:text-blue-600">Login</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900">Contact</h4>
            <div className="mt-3 flex flex-col gap-2 text-gray-600">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-500" />
                <a href="tel:+1234567890" className="hover:text-blue-600">+1 (234) 567-890</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-500" />
                <a href="mailto:info@readybay.example" className="hover:text-blue-600">info@readybay.example</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span>123 Service St, Auto City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <div>© {new Date().getFullYear()} ReadyBay. All rights reserved.</div>
          <div className="mt-3 md:mt-0">Designed for reliability — Built with care.</div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
