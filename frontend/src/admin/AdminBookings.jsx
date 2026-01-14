import React, { useEffect, useState } from "react"
import { CheckCircle, XCircle, Clock } from "lucide-react"

const statusStyles = {
  "Pending Approval": "bg-yellow-100 text-yellow-700",
  Approved: "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
}

const AdminBookings = () => {
  const [bookings, setBookings] = useState([])
  const [statusFilter, setStatusFilter] = useState("All")
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    const res = await fetch("http://localhost:3000/api/bookings")
    const data = await res.json()
    setBookings(data)
  }

  const updateStatus = async (id, newStatus) => {
    await fetch(`http://localhost:3000/api/bookings/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    })

    setBookings((prev) =>
      prev.map((b) =>
        b._id === id ? { ...b, status: newStatus } : b
      )
    )
  }

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus =
      statusFilter === "All" || b.status === statusFilter

    const matchesSearch =
      `${b.firstName} ${b.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      b.licensePlate?.toLowerCase().includes(search.toLowerCase())

    return matchesStatus && matchesSearch
  })

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Booking Management
        </h1>
        <p className="text-gray-600 mt-1">
          View and manage all customer bookings
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name or vehicle number"
          className="px-4 py-2 border rounded-lg w-full sm:w-85"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="px-4 py-2 border rounded-lg w-full sm:w-48"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending Approval">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Completed">Completed</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow border">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Customer</th>
              <th className="px-4 py-3">Vehicle</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredBookings.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-500">
                  No bookings found
                </td>
              </tr>
            )}

            {filteredBookings.map((booking) => (
              <tr key={booking._id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="font-medium text-gray-900">
                    {booking.firstName} {booking.lastName}
                  </div>
                  <div className="text-gray-500 text-xs">
                    {booking.phone}
                  </div>
                </td>

                <td className="px-4 py-3">{booking.licensePlate}</td>
                <td className="px-4 py-3">{booking.service}</td>
                <td className="px-4 py-3">{booking.date}</td>
                <td className="px-4 py-3">{booking.time}</td>

                <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[booking.status]}`}
                  >
                    {booking.status}
                  </span>
                </td>

                <td className="px-4 py-3 text-center">
                  <div className="flex justify-center gap-2">
                    {booking.status === "Pending Approval" && (
                      <>
                        <button
                          onClick={() =>
                            updateStatus(booking._id, "Approved")
                          }
                          className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg text-xs"
                        >
                          <CheckCircle size={14} /> Approve
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(booking._id, "Rejected")
                          }
                          className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded-lg text-xs"
                        >
                          <XCircle size={14} /> Reject
                        </button>
                      </>
                    )}

                    {booking.status === "Approved" && (
                      <button
                        onClick={() =>
                          updateStatus(booking._id, "Completed")
                        }
                        className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded-lg text-xs"
                      >
                        <Clock size={14} /> Complete
                      </button>
                    )}

                    {booking.status === "Completed" && (
                      <span className="text-green-600 text-xs font-medium">
                        Done
                      </span>
                    )}

                    {booking.status === "Rejected" && (
                      <span className="text-red-600 text-xs font-medium">
                        Rejected
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminBookings
