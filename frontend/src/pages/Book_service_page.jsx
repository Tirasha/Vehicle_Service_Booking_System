import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, Check, Wrench, User, Calendar, Clock, MapPin, DollarSign } from 'lucide-react'

const Book_service_page = () => {
	const navigate = useNavigate()
	const [step, setStep] = useState(1)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')
	const [formData, setFormData] = useState({
		service: '',
		vehicleType: '',
		vehicleMake: '',
		vehicleModel: '',
		vehicleYear: '',
		licensePlate: '',
		date: '',
		time: '',
		firstName: '',
		lastName: '',
		email: '',
		phone: '',
		notes: ''
	})

	const services = [
		{ id: 'oil-change', name: 'Oil Change', price: 49.99, time: '30 mins' },
		{ id: 'full-service', name: 'Full Vehicle Service', price: 199.99, time: '2-3 hours' },
		{ id: 'engine-check', name: 'Engine Check', price: 79.99, time: '1 hour' },
		{ id: 'brake-repair', name: 'Brake Repair', price: 129.99, time: '1-1.5 hours' },
		{ id: 'battery-service', name: 'Battery Service', price: 89.99, time: '45 mins' },
		{ id: 'ac-service', name: 'AC Service', price: 99.99, time: '1.5 hours' },
		{ id: 'car-wash', name: 'Car Wash & Detailing', price: 59.99, time: '1 hour' },
		{ id: 'inspection', name: 'Vehicle Inspection', price: 69.99, time: '1-1.5 hours' },
	]

	const vehicleTypes = ['Car', 'SUV', 'Truck', 'Van', 'Sedan', 'Hatchback', 'Pickup']

	const selectedService = services.find(s => s.id === formData.service)
	const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM']

	const handleInputChange = (e) => {
		const { name, value } = e.target
		setFormData(prev => ({ ...prev, [name]: value }))
	}

	const handleServiceSelect = (serviceId) => {
		setFormData(prev => ({ ...prev, service: serviceId }))
	}

	const handleNext = () => {
		if (step < 5) setStep(step + 1)
	}

	const handleBack = () => {
		if (step > 1) setStep(step - 1)
	}

	const handleSubmit = async () => {
		setLoading(true)
		setError('')
		try {
			const response = await fetch('http://localhost:3000/api/bookings', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData)
			})

			if (!response.ok) {
				const data = await response.json()
				throw new Error(data.message || 'Booking failed')
			}

			const bookingData = await response.json()
			alert('Booking confirmed! Check your email for confirmation.')
			
			// Reset form
			setStep(1)
			setFormData({
				service: '', vehicleType: '', vehicleMake: '', vehicleModel: '', vehicleYear: '',
				licensePlate: '', date: '', time: '', firstName: '', lastName: '', email: '', phone: '', notes: ''
			})
			
			// Navigate to confirmation page
			navigate('/booking-confirmation')
		} catch (err) {
			setError(err.message)
			console.error('Booking error:', err)
		} finally {
			setLoading(false)
		}
	}

	return (
		<main className="min-h-screen bg-gray-50">
			{/* Header */}
			<section className="bg-gradient-to-r from-blue-600 to-blue-800 py-12">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
					<h1 className="text-4xl font-bold text-white">Book Your Service</h1>
					<p className="mt-2 text-blue-100">Complete your booking in just a few steps</p>
				</div>
			</section>

			{/* Error Alert */}
			{error && (
				<section className="bg-red-50 border-b border-red-200">
					<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
						<div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
							{error}
						</div>
					</div>
				</section>
			)}

			{/* Progress Indicator */}
			<section className="bg-white border-b">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					<div className="flex items-center justify-between">
						{[1, 2, 3, 4, 5].map((s) => (
							<div key={s} className="flex items-center">
								<div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold ${step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
									{s < step ? <Check className="w-5 h-5" /> : s}
								</div>
								{s < 5 && <div className={`h-1 w-12 md:w-16 mx-2 ${step > s ? 'bg-blue-600' : 'bg-gray-200'}`} />}
							</div>
						))}
					</div>
					<div className="flex justify-between text-xs md:text-sm text-gray-600 mt-3">
						<span>Service</span>
						<span>Vehicle</span>
						<span>Date & Time</span>
						<span>Your Info</span>
						<span>Review</span>
					</div>
				</div>
			</section>

			{/* Form Content */}
			<section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				{/* Step 1: Service Selection */}
				{step === 1 && (
					<div className="space-y-6">
						<div>
							<h2 className="text-2xl font-bold text-gray-900 mb-2">Select a Service</h2>
							<p className="text-gray-600">Choose the service your vehicle needs</p>
						</div>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							{services.map((service) => (
								<button
									key={service.id}
									onClick={() => handleServiceSelect(service.id)}
									className={`p-4 rounded-xl border-2 transition text-left ${
										formData.service === service.id
											? 'border-blue-600 bg-blue-50'
											: 'border-gray-200 bg-white hover:border-blue-300'
									}`}
								>
									<div className="flex items-start justify-between">
										<div>
											<h3 className="font-semibold text-gray-900">{service.name}</h3>
											<div className="mt-2 flex gap-4 text-sm text-gray-600">
												<span className="flex items-center gap-1"><DollarSign className="w-4 h-4" />${service.price}</span>
												<span className="flex items-center gap-1"><Clock className="w-4 h-4" />{service.time}</span>
											</div>
										</div>
										{formData.service === service.id && <Check className="w-5 h-5 text-blue-600" />}
									</div>
								</button>
							))}
						</div>
					</div>
				)}

				{/* Step 2: Vehicle Details */}
				{step === 2 && (
					<div className="space-y-6">
						<div>
							<h2 className="text-2xl font-bold text-gray-900 mb-2">Vehicle Details</h2>
							<p className="text-gray-600">Tell us about your vehicle</p>
						</div>
						<div className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
							<div>
								<label className="block text-sm font-medium text-gray-900 mb-2">Vehicle Type</label>
								<select
									name="vehicleType"
									value={formData.vehicleType}
									onChange={handleInputChange}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
								>
									<option value="">Select type...</option>
									{vehicleTypes.map(type => <option key={type} value={type}>{type}</option>)}
								</select>
							</div>
							<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
								<div>
									<label className="block text-sm font-medium text-gray-900 mb-2">Make</label>
									<input type="text" name="vehicleMake" value={formData.vehicleMake} onChange={handleInputChange} placeholder="e.g., Toyota" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-900 mb-2">Model</label>
									<input type="text" name="vehicleModel" value={formData.vehicleModel} onChange={handleInputChange} placeholder="e.g., Camry" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-900 mb-2">Year</label>
									<input type="text" name="vehicleYear" value={formData.vehicleYear} onChange={handleInputChange} placeholder="e.g., 2023" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
								</div>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-900 mb-2">License Plate</label>
								<input type="text" name="licensePlate" value={formData.licensePlate} onChange={handleInputChange} placeholder="e.g., ABC123" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
							</div>
						</div>
					</div>
				)}

				{/* Step 3: Date & Time */}
				{step === 3 && (
					<div className="space-y-6">
						<div>
							<h2 className="text-2xl font-bold text-gray-900 mb-2">Select Date & Time</h2>
							<p className="text-gray-600">When would you like your service?</p>
						</div>
						<div className="bg-white p-6 rounded-xl border border-gray-200 space-y-6">
							<div>
								<label className="block text-sm font-medium text-gray-900 mb-2">Preferred Date</label>
								<input type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-900 mb-3">Select Time Slot</label>
								<div className="grid grid-cols-2 md:grid-cols-4 gap-3">
									{timeSlots.map((slot) => (
										<button
											key={slot}
											onClick={() => setFormData(prev => ({ ...prev, time: slot }))}
											className={`py-2 px-3 rounded-lg border-2 transition font-medium ${
												formData.time === slot
													? 'border-blue-600 bg-blue-50 text-blue-600'
													: 'border-gray-200 bg-white text-gray-700 hover:border-blue-300'
											}`}
										>
											{slot}
										</button>
									))}
								</div>
							</div>
						</div>
					</div>
				)}

				{/* Step 4: Customer Information */}
				{step === 4 && (
					<div className="space-y-6">
						<div>
							<h2 className="text-2xl font-bold text-gray-900 mb-2">Your Information</h2>
							<p className="text-gray-600">Help us contact you with updates</p>
						</div>
						<div className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-medium text-gray-900 mb-2">First Name</label>
									<input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="John" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-900 mb-2">Last Name</label>
									<input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Doe" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
								</div>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-900 mb-2">Email</label>
								<input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="john@example.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-900 mb-2">Phone</label>
								<input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+1 (234) 567-890" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-900 mb-2">Additional Notes (Optional)</label>
								<textarea name="notes" value={formData.notes} onChange={handleInputChange} placeholder="Any special requests or issues we should know about?" rows="4" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
							</div>
						</div>
					</div>
				)}

				{/* Step 5: Review & Confirm */}
				{step === 5 && (
					<div className="space-y-6">
						<div>
							<h2 className="text-2xl font-bold text-gray-900 mb-2">Review Your Booking</h2>
							<p className="text-gray-600">Please verify your details before confirming</p>
						</div>
						<div className="space-y-4">
							{/* Service Summary */}
							<div className="bg-white p-6 rounded-xl border border-gray-200">
								<h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><Wrench className="w-5 h-5 text-blue-600" />Service</h3>
								<div className="flex justify-between items-center">
									<div>
										<p className="text-gray-900 font-medium">{selectedService?.name}</p>
										<p className="text-sm text-gray-600">{selectedService?.time}</p>
									</div>
									<p className="text-lg font-bold text-blue-600">${selectedService?.price}</p>
								</div>
							</div>

							{/* Vehicle Summary */}
							<div className="bg-white p-6 rounded-xl border border-gray-200">
								<h3 className="font-semibold text-gray-900 mb-3">Vehicle</h3>
								<p className="text-gray-900">{formData.vehicleYear} {formData.vehicleMake} {formData.vehicleModel} ({formData.vehicleType})</p>
								<p className="text-sm text-gray-600">License Plate: {formData.licensePlate}</p>
							</div>

							{/* Appointment Summary */}
							<div className="bg-white p-6 rounded-xl border border-gray-200">
								<h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><Calendar className="w-5 h-5 text-blue-600" />Appointment</h3>
								<p className="text-gray-900">{formData.date} at {formData.time}</p>
								<p className="text-sm text-gray-600 mt-1"><MapPin className="w-4 h-4 inline mr-1" />ReadyBay Service Center, 123 Service St</p>
							</div>

							{/* Contact Summary */}
							<div className="bg-white p-6 rounded-xl border border-gray-200">
								<h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><User className="w-5 h-5 text-blue-600" />Contact</h3>
								<p className="text-gray-900">{formData.firstName} {formData.lastName}</p>
								<p className="text-sm text-gray-600">{formData.email}</p>
								<p className="text-sm text-gray-600">{formData.phone}</p>
							</div>

							{/* Terms */}
							<div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
								<p className="text-sm text-gray-700">
									By booking, you agree to our terms and conditions. You'll receive a confirmation email with service details.
								</p>
							</div>
						</div>
					</div>
				)}

				{/* Navigation Buttons */}
				<div className="mt-10 flex gap-4 justify-between">
					<button
						onClick={handleBack}
						disabled={step === 1}
						className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
					>
						Back
					</button>
					{step < 5 ? (
						<button
							onClick={handleNext}
							disabled={!formData.service && step === 1 || !formData.vehicleType && step === 2 || !formData.date && step === 3 || !formData.firstName && step === 4}
							className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition"
						>
							Next <ChevronRight className="w-4 h-4" />
						</button>
					) : (
						<button
							onClick={handleSubmit}
							disabled={loading}
							className="px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold rounded-lg flex items-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
						>
							<Check className="w-4 h-4" /> {loading ? 'Processing...' : 'Confirm Booking'}
						</button>
					)}
				</div>
			</section>
		</main>
	)
}

export default Book_service_page