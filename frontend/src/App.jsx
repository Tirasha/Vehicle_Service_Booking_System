import React from "react"
import { Routes, Route, useLocation, Navigate } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

// Public pages
import Home from "./pages/Home"
import Service_list_page from "./pages/Service_list_page"
import Book_service_page from "./pages/Book_service_page"
import Booking_confirmation_page from "./pages/Booking_confirmation_page"
import Login from "./pages/Login"

// Admin
import AdminLayout from "./admin/AdminLayout"
import Dashboard from "./admin/Dashboard"
import AdminBookings from "./admin/AdminBookings"
import AdminServices from "./admin/AdminServices"

const App = () => {
  const location = useLocation()

  const adminPaths = [
    "/admin",
    "/admin/login",
    "/admin/dashboard",
    "/admin/bookings",
    "/admin/services",
  ]

  const isAdminRoute = adminPaths.some(path =>
    location.pathname.startsWith(path)
  )

  return (
    <>
      {/* Navbar only for public pages */}
      {!isAdminRoute && <Navbar />}

      {/* PUBLIC PAGES WRAPPER */}
      <div className={!isAdminRoute ? "public-layout" : ""}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Service_list_page />} />
          <Route path="/book" element={<Book_service_page />} />
          <Route path="/booking-confirmation" element={<Booking_confirmation_page />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/login" element={<Login />} />

          {/* Admin */}
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

          <Route
            path="/admin/dashboard"
            element={
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            }
          />

          <Route
            path="/admin/bookings"
            element={
              <AdminLayout>
                <AdminBookings />
              </AdminLayout>
            }
          />

          <Route
            path="/admin/services"
            element={
              <AdminLayout>
                <AdminServices />
              </AdminLayout>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </div>

      {/* Footer only for public pages */}
      {!isAdminRoute && <Footer />}
    </>
  )
}

export default App
