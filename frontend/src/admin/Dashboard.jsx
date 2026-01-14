import { useEffect, useState } from "react"
import { Calendar, Clock, CheckCircle, Wrench } from "lucide-react"

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingApprovals: 0,
    completedServices: 0,
    activeServices: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      
      // Fetch bookings
      const bookingsRes = await fetch('http://localhost:3000/api/bookings')
      const bookingsData = await bookingsRes.json()
      
      // Fetch services
      const servicesRes = await fetch('http://localhost:3000/api/services')
      const servicesData = await servicesRes.json()

      const totalBookings = bookingsData.length
      const pendingApprovals = bookingsData.filter(b => b.status === 'Pending Approval').length
      const completedServices = bookingsData.filter(b => b.status === 'Completed').length
      const activeServices = servicesData.filter(s => s.active).length

      setStats({
        totalBookings,
        pendingApprovals,
        completedServices,
        activeServices
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const cards = [
    {
      title: "Total Bookings",
      value: stats.totalBookings,
      icon: Calendar,
      color: "bg-blue-500",
    },
    {
      title: "Pending Approvals",
      value: stats.pendingApprovals,
      icon: Clock,
      color: "bg-yellow-500",
    },
    {
      title: "Completed Services",
      value: stats.completedServices,
      icon: CheckCircle,
      color: "bg-green-500",
    },
    {
      title: "Active Services",
      value: stats.activeServices,
      icon: Wrench,
      color: "bg-purple-500",
    },
  ]

  if (loading) {
    return <div className="text-center py-12 text-gray-600">Loading dashboard...</div>
  }

  return (
    <>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-1">
          Quick summary of bookings and services
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="relative bg-white/60 backdrop-blur-md rounded-xl p-6 shadow border border-gray-200"
          >
            <div
              className={`w-12 h-12 rounded-lg ${card.color} flex items-center justify-center text-white mb-4`}
            >
              <card.icon size={22} />
            </div>

            <h3 className="text-sm font-medium text-gray-600">
              {card.title}
            </h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </>
  )
}

export default Dashboard
