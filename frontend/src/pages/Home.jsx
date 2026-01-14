import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Wrench, CheckCircle, Gauge, Calendar, Check } from 'lucide-react'
import CarImg from '../assets/vehicle-hero.jpg'
import oilChangeImg from '../assets/oil-change.jpg'
import fullServiceImg from '../assets/full-service.jpg'
import engineCheckImg from '../assets/engine-check.jpg'
import brakeRepairImg from '../assets/brake-repair.jpg'
import batteryServiceImg from '../assets/battery-service.jpg'
import acServiceImg from '../assets/ac-service.jpg'
import detailingImg from '../assets/car-wash.jpg'
import inspectionImg from '../assets/inspection.jpg'
import Testimonials from '../components/Testimonials'

const Home = () => {
	return (
		<main className="min-h-screen">
			{/* Section 1: Hero */}
			<section className="w-full relative">
				{/* Desktop: right-side full-height image (absolute) */}
				<div className="hidden md:block absolute inset-y-0 right-0 w-1/2">
					<img src={CarImg} alt="Vehicle service" className="object-cover w-full h-full" />
					<div className="absolute inset-0 bg-black/30" aria-hidden="true" />
					{/* Experience badge overlapping image */}
					<div className="absolute -bottom-6 right-6 bg-white rounded-xl shadow-lg px-5 py-3 flex items-center space-x-3 z-20">
						<div className="text-2xl font-extrabold text-blue-600">10+</div>
						<div className="text-sm text-gray-600">Years of Experience</div>
					</div>
				</div>

				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
					<div className="grid grid-cols-1 md:grid-cols-2 items-center">
						{/* Left: Text content */}
						<div className="p-8 md:pr-16 lg:pr-24 md:pr-24 z-30">
							<h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
								Reliable vehicle care, when you need it most
							</h1>
							<p className="mt-4 text-gray-600 max-w-prose">
								At ReadyBay, our certified technicians keep your vehicle running safely and smoothly. Fast service, transparent pricing, and a satisfaction guarantee.
							</p>

							<div className="mt-8 flex flex-wrap gap-3">
								<Link
									to="/book"
									className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition"
								>
									Book Service
								</Link>

								<Link
									to="/services"
									className="inline-block bg-transparent border border-gray-300 hover:border-blue-600 text-gray-800 hover:text-blue-600 font-medium py-3 px-5 rounded-lg transition"
								>
									View Services
								</Link>
							</div>
						</div>

						{/* Mobile: image below content (stacked) */}
						<div className="md:hidden mt-6">
							<div className="h-64 w-full overflow-hidden rounded-lg">
								<img src={CarImg} alt="Vehicle service" className="object-cover w-full h-full" />
								<div className="absolute inset-0 " aria-hidden="true" />
							</div>
							{/* Mobile badge (positioned statically below image) */}
							<div className="mt-4 inline-flex items-center bg-white rounded-xl shadow px-4 py-2">
								<div className="text-xl font-extrabold text-blue-600">10+</div>
								<div className="ml-3 text-sm text-gray-600">Years of Experience</div>
							</div>
						</div>

						{/* Right column left empty on desktop because image is absolute */}
						<div className="hidden md:block" />
					</div>
				</div>
			</section>

			{/* Section 2: Features & Services */}
			<section className="py-20 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					{/* Heading Section */}
					<div className="mb-16 text-center">
						<div className="inline-block mb-3">
							<span className="text-sm font-semibold text-blue-300 bg-blue-900/30 px-4 py-1 rounded-full border border-blue-700/50">Why Choose Us</span>
						</div>
						<h2 className="text-4xl md:text-5xl font-bold text-white leading-tight max-w-3xl mx-auto">
							Why <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">ReadyBay</span> Stands Out
						</h2>
						<p className="mt-6 text-lg text-blue-100/80 max-w-3xl mx-auto leading-relaxed">
							Professional vehicle service with certified technicians, comprehensive solutions, and commitment to excellence.
						</p>
					</div>

					{/* Feature Cards Grid */}
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						{/* Feature 1 */}
						<div className="group relative bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-blue-400/50 transition hover:bg-white/10">
							<div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 rounded-2xl transition" aria-hidden="true" />
							<div className="relative">
								<div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center mb-4 group-hover:scale-110 transition">
									<Wrench className="w-7 h-7 text-white" />
								</div>
								<h3 className="text-xl font-bold text-white">Complete Care Hub</h3>
								<p className="mt-3 text-blue-100/70 leading-relaxed">All vehicle services under one roof — from routine maintenance to complex diagnostics and repairs.</p>
							</div>
						</div>

						{/* Feature 2 */}
						<div className="group relative bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-green-400/50 transition hover:bg-white/10">
							<div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-emerald-500/0 group-hover:from-green-500/10 group-hover:to-emerald-500/10 rounded-2xl transition" aria-hidden="true" />
							<div className="relative">
								<div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-400 to-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition">
									<CheckCircle className="w-7 h-7 text-white" />
								</div>
								<h3 className="text-xl font-bold text-white">Expert Technicians</h3>
								<p className="mt-3 text-blue-100/70 leading-relaxed">Certified professionals with years of experience delivering reliable, high-quality service for every vehicle.</p>
							</div>
						</div>

						{/* Feature 3 */}
						<div className="group relative bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-purple-400/50 transition hover:bg-white/10">
							<div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 rounded-2xl transition" aria-hidden="true" />
							<div className="relative">
								<div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center mb-4 group-hover:scale-110 transition">
									<Gauge className="w-7 h-7 text-white" />
								</div>
								<h3 className="text-xl font-bold text-white">Thorough Inspection</h3>
								<p className="mt-3 text-blue-100/70 leading-relaxed">From basic checks to full diagnostics — we detect issues early and ensure your vehicle's peak performance.</p>
							</div>
						</div>
					</div>

					{/* CTA Button */}
					<div className="mt-12 text-center">
						<Link
							to="/services"
							className="inline-flex items-center bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-4 px-10 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-0.5"
						>
							Explore All Services
							<svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
							</svg>
						</Link>
					</div>
				</div>
			</section>

			{/* Section 3: Vehicle Services We Offer */}
			<section className="mt-16">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<h2 className="text-3xl font-semibold text-gray-900">Vehicle Services We Offer</h2>
					<p className="mt-2 text-gray-600">Quickly browse our common services and book a slot in minutes.</p>
					<div className="mt-6">
						{/** services data and pagination */}
						{(() => {
							const services = [
								{ id: 1, title: 'Oil Change', desc: 'Quick oil and filter replacement to keep your engine smooth and efficient.', img: oilChangeImg },
								{ id: 2, title: 'Full Vehicle Service', desc: 'Complete maintenance service to ensure safety, reliability, and performance.', img: fullServiceImg },
								{ id: 3, title: 'Engine Check', desc: 'Advanced diagnostics to identify engine issues and optimize performance.', img: engineCheckImg },
								{ id: 4, title: 'Brake Repair', desc: 'Reliable brake inspection and repair for safe and confident driving.', img: brakeRepairImg },
								{ id: 5, title: 'Battery Service', desc: 'Battery health checks and replacements to avoid sudden breakdowns.', img: batteryServiceImg },
								{ id: 6, title: 'AC Service', desc: 'Professional AC servicing for comfortable and effective cooling.', img: acServiceImg },
								{ id: 7, title: 'Car Wash & Detailing', desc: 'Interior and exterior cleaning to restore your vehicle’s fresh look.', img: detailingImg },
								{ id: 8, title: 'Vehicle Inspection', desc: 'Thorough inspection to detect issues early and ensure road safety.', img: inspectionImg },
							]
							const [page, setPage] = useState(1)
							const pageSize = 3
							const totalPages = Math.ceil(services.length / pageSize)
							const start = (page - 1) * pageSize
							const visible = services.slice(start, start + pageSize)

							return (
								<>
									<div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
										{visible.map((s) => (
											<div key={s.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition">
												<div className="w-full h-40 rounded-lg overflow-hidden mb-4">
													<img src={s.img} alt={s.title} className="object-cover w-full h-full" />
												</div>
												<h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
												<p className="mt-2 text-sm text-gray-600 line-clamp-2">{s.desc}</p>
												<div className="mt-4 flex items-center gap-3">
													<Link to="/services" className="text-sm text-gray-700 hover:underline">View Details</Link>
													<Link to="/book" className="inline-block bg-blue-600 text-white text-sm font-medium py-2 px-3 rounded-lg hover:bg-blue-700">Book Now</Link>
												</div>
											</div>
										))}
									</div>

									{/* Pagination */}
									<div className="mt-6 flex items-center justify-center space-x-3">
										<button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1 rounded-md border border-gray-200 bg-white disabled:opacity-50">Prev</button>
										{Array.from({ length: totalPages }).map((_, i) => (
											<button key={i + 1} onClick={() => setPage(i + 1)} className={`px-3 py-1 rounded-md border ${page === i + 1 ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'} border-gray-200`}>
											{i + 1}
											</button>
										))}
										<button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-3 py-1 rounded-md border border-gray-200 bg-white disabled:opacity-50">Next</button>
									</div>
								</>
							)
						})()}
					</div>
				</div>
			</section>

			{/* Section 4: How It Works */}
			<section className="mt-16 bg-gray-50">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
					<h2 className="text-3xl font-semibold text-gray-900">How It Works</h2>
					<p className="mt-2 text-gray-600">Book your vehicle service in 3 easy steps</p>
					<div className="mt-8 grid gap-6 sm:grid-cols-1 md:grid-cols-3">
						{/* Step 1 */}
						<div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition animate-fadeIn">
							<div className="flex flex-col items-center">
								<div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center shadow-sm">
									<Wrench className="w-7 h-7 text-blue-600" />
								</div>
								<div className="mt-4 text-sm text-blue-600 font-semibold">Step 1</div>
								<h3 className="mt-2 text-lg font-medium text-gray-900">Choose a Service</h3>
								<p className="mt-2 text-sm text-gray-600">Select the service your vehicle needs from the available list.</p>
							</div>
						</div>

						{/* Step 2 */}
						<div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition animate-fadeIn" style={{ animationDelay: '0.05s' }}>
							<div className="flex flex-col items-center">
								<div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center shadow-sm">
									<Calendar className="w-7 h-7 text-blue-600" />
								</div>
								<div className="mt-4 text-sm text-blue-600 font-semibold">Step 2</div>
								<h3 className="mt-2 text-lg font-medium text-gray-900">Select Date &amp; Time</h3>
								<p className="mt-2 text-sm text-gray-600">Pick a convenient date and time for your service.</p>
							</div>
						</div>

						{/* Step 3 */}
						<div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition animate-fadeIn" style={{ animationDelay: '0.1s' }}>
							<div className="flex flex-col items-center">
								<div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center shadow-sm">
									<Check className="w-7 h-7 text-blue-600" />
								</div>
								<div className="mt-4 text-sm text-blue-600 font-semibold">Step 3</div>
								<h3 className="mt-2 text-lg font-medium text-gray-900">Confirm Booking</h3>
								<p className="mt-2 text-sm text-gray-600">Submit your booking and receive confirmation instantly.</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Section 5: Testimonials */}
			<Testimonials />

			{/* Section 5: CTA / Contact (placeholder) */}
			<section className="mt-16 mb-24 relative">
				{/* Background gradient */}
				<div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600" aria-hidden="true" />
				<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
					<div className="bg-white/6 backdrop-blur-sm rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
						<div className="text-center md:text-left text-white">
							<h2 className="text-3xl font-semibold text-white">Ready to book your service?</h2>
							<p className="mt-2 text-blue-100">Schedule online or contact our friendly support team. Fast slots available today.</p>
							<div className="mt-6 flex items-center justify-center md:justify-start gap-4">
								<Link to="/book" className="inline-block bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg shadow">Book Service</Link>
								<a href="tel:+1234567890" className="inline-flex items-center gap-2 text-white bg-white/10 border border-white/20 py-3 px-5 rounded-lg hover:bg-white/20">
									<span className="font-medium">Call Us</span>
									<span className="font-mono">+1 (234) 567-890</span>
								</a>
							</div>
						</div>

						<div className="flex flex-col items-center md:items-end text-white text-sm">
							<div className="font-semibold">Need help?</div>
							<a href="mailto:support@readybay.com" className="text-white/90 hover:underline">support@readybay.com</a>
							<div className="mt-3 text-blue-100 text-xs">Mon–Sat, 8:00–18:00</div>
						</div>
					</div>
				</div>
			</section>
		</main>
	)
}

export default Home
