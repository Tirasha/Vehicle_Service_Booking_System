import React from 'react'
import { Star } from 'lucide-react'

const data = [
  { id: 1, name: 'Aisha Khan', role: 'Engineer', rating: 5, quote: 'Fast, professional and transparent — ReadyBay fixed my car the same day. Highly recommended!', avatar: 'https://i.pravatar.cc/150?img=47' },
  { id: 2, name: 'Daniel Smith', role: 'Delivery Driver', rating: 5, quote: 'Great service at a fair price. The team explained everything clearly.', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 3, name: 'Priya Patel', role: 'Teacher', rating: 5, quote: 'Friendly staff and spotless work. My car feels brand new after the service.', avatar: 'https://i.pravatar.cc/150?img=32' },
  { id: 4, name: 'Michael Lee', role: 'Entrepreneur', rating: 5, quote: 'Booked online quickly and the technician called ahead. Excellent experience.', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 5, name: 'Sara Williams', role: 'Nurse', rating: 5, quote: 'Reliable, punctual and skilled — I trust ReadyBay with all my vehicle needs.', avatar: 'https://i.pravatar.cc/150?img=8' },
]

const initials = (name = '') => name.split(' ').map(n => n[0]).slice(0,2).join('').toUpperCase()

const Testimonials = () => {
  return (
    <section className="mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-6">
        <h2 className="text-3xl font-semibold text-gray-900">Customer Reviews</h2>
        <p className="mt-2 text-gray-600">What our customers say about us.</p>
      </div>

      <div className="mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {data.slice(0, 3).map((t) => (
            <div key={t.id} className="relative bg-white rounded-2xl p-6 pt-10 shadow-lg border border-gray-100 hover:shadow-2xl transform hover:-translate-y-1 transition">
              <div className="absolute -top-6 left-6">
                <div className="w-14 h-14 rounded-full shadow-lg overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 text-white flex items-center justify-center text-sm font-semibold">{initials(t.name)}</div>
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover relative z-10" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                </div>
              </div>

              <div className="pt-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-gray-900">{t.name}</div>
                    <div className="text-sm text-gray-500">{t.role}</div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400" />
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-gray-700 italic">“{t.quote}”</p>

                <div className="mt-4 flex items-center text-sm text-gray-500">
                  <svg className="w-5 h-5 text-blue-200 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M7 8h10v8H7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>Verified Customer</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
