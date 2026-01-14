import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, DollarSign, CheckCircle, ArrowRight } from 'lucide-react'
import oilChangeImg from '../assets/oil-change.jpg'
import fullServiceImg from '../assets/full-service.jpg'
import engineCheckImg from '../assets/engine-check.jpg'
import brakeRepairImg from '../assets/brake-repair.jpg'
import batteryServiceImg from '../assets/battery-service.jpg'
import acServiceImg from '../assets/ac-service.jpg'
import detailingImg from '../assets/car-wash.jpg'
import inspectionImg from '../assets/inspection.jpg'

const Service_list_page = () => {
	const services = [
		{
			id: 1,
			title: 'Oil Change',
			desc: 'Quick oil and filter replacement to keep your engine smooth and efficient.',
			img: oilChangeImg,
			price: 49.99,
			time: '30 mins',
			details: 'Includes premium oil filter and disposal of used oil. Keep your engine running smoothly with our expert oil change service.',
			benefits: ['Premium oil filter', 'Quick service', 'Environment-friendly disposal']
		},
		{
			id: 2,
			title: 'Full Vehicle Service',
			desc: 'Complete maintenance service to ensure safety, reliability, and performance.',
			img: fullServiceImg,
			price: 199.99,
			time: '2-3 hours',
			details: 'Comprehensive vehicle inspection, fluid checks, filter replacements, and more. Ensure your vehicle is in peak condition.',
			benefits: ['Engine inspection', 'Fluid top-ups', 'Filter replacements', 'Belt inspection', 'Brake check']
		},
		{
			id: 3,
			title: 'Engine Check',
			desc: 'Advanced diagnostics to identify engine issues and optimize performance.',
			img: engineCheckImg,
			price: 79.99,
			time: '1 hour',
			details: 'Computer-based diagnostic scan to detect engine problems early and prevent costly repairs.',
			benefits: ['Diagnostic scan', 'Error code reading', 'Performance report', 'Recommendations']
		},
		{
			id: 4,
			title: 'Brake Repair',
			desc: 'Reliable brake inspection and repair for safe and confident driving.',
			img: brakeRepairImg,
			price: 129.99,
			time: '1-1.5 hours',
			details: 'Professional brake inspection and repair using quality components for your safety.',
			benefits: ['Safety inspection', 'Pad replacement', 'Rotor check', 'Fluid inspection']
		},
		{
			id: 5,
			title: 'Battery Service',
			desc: 'Battery health checks and replacements to avoid sudden breakdowns.',
			img: batteryServiceImg,
			price: 89.99,
			time: '45 mins',
			details: 'Battery testing, cleaning, and replacement with warranty coverage for peace of mind.',
			benefits: ['Battery test', 'Terminal cleaning', 'Load test', 'Warranty included']
		},
		{
			id: 6,
			title: 'AC Service',
			desc: 'Professional AC servicing for comfortable and effective cooling.',
			img: acServiceImg,
			price: 99.99,
			time: '1.5 hours',
			details: 'AC system inspection, refrigerant refill, and filter cleaning for optimal cooling.',
			benefits: ['System inspection', 'Refrigerant refill', 'Filter cleaning', 'Performance test']
		},
		{
			id: 7,
			title: 'Car Wash & Detailing',
			desc: 'Interior and exterior cleaning to restore your vehicle\'s fresh look.',
			img: detailingImg,
			price: 59.99,
			time: '1 hour',
			details: 'Professional exterior wash, interior vacuum, and polish for a like-new finish.',
			benefits: ['Exterior wash', 'Interior vacuum', 'Glass cleaning', 'Protective polish']
		},
		{
			id: 8,
			title: 'Vehicle Inspection',
			desc: 'Thorough inspection to detect issues early and ensure road safety.',
			img: inspectionImg,
			price: 69.99,
			time: '1-1.5 hours',
			details: 'Multi-point inspection covering all critical vehicle systems and components.',
			benefits: ['Safety check', '40+ point inspection', 'Detailed report', 'Recommendations']
		},
	]

	return (
		<main className="min-h-screen bg-gray-50">
			{/* Header */}
			<section className="bg-gradient-to-r from-blue-600 to-blue-800 py-16">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
					<h1 className="text-4xl md:text-5xl font-bold">Our Services</h1>
					<p className="mt-4 text-lg text-blue-100">Professional vehicle maintenance with transparent pricing</p>
				</div>
			</section>

			{/* Services Grid */}
			<section className="py-16">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						{services.map((service) => (
							<div key={service.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
								{/* Image */}
								<div className="relative h-48 overflow-hidden">
									<img src={service.img} alt={service.title} className="w-full h-full object-cover" />
									<div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
								</div>

								{/* Content */}
								<div className="p-6">
									<h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
									<p className="mt-2 text-gray-600 text-sm">{service.desc}</p>

									{/* Details Section */}
									<div className="mt-4 p-4 bg-gray-50 rounded-lg">
										<p className="text-sm text-gray-700 leading-relaxed">{service.details}</p>
									</div>

									{/* Pricing & Time */}
									<div className="mt-4 flex items-center justify-between border-t pt-4">
										<div className="flex items-center gap-2">
											<DollarSign className="w-5 h-5 text-green-600" />
											<span className="text-lg font-bold text-gray-900">${service.price}</span>
										</div>
										<div className="flex items-center gap-2">
											<Clock className="w-5 h-5 text-blue-600" />
											<span className="text-sm font-semibold text-gray-700">{service.time}</span>
										</div>
									</div>

									{/* Benefits */}
									<div className="mt-4 space-y-2">
										{service.benefits.map((benefit, idx) => (
											<div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
												<CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
												<span>{benefit}</span>
											</div>
										))}
									</div>

									{/* CTA Button */}
									<Link
										to="/book"
										className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition"
									>
										Book Service
										<ArrowRight className="w-4 h-4" />
									</Link>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
					<h2 className="text-3xl font-bold">Ready to book your service?</h2>
					<p className="mt-3 text-lg text-blue-100">Schedule now and get on the road with confidence</p>
					<Link
						to="/book"
						className="mt-8 inline-flex items-center gap-2 bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-blue-50 transition"
					>
						Start Booking
						<ArrowRight className="w-5 h-5" />
					</Link>
				</div>
			</section>
		</main>
	)
}

export default Service_list_page