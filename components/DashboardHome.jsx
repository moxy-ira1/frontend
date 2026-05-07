import { format } from 'date-fns'
import { Heart, Users, Package, TestTube, TrendingUp, Calendar, Clock, AlertTriangle } from 'lucide-react'

const DashboardHome = ({ stats }) => {
  const recentActivity = [
    {
      id: 1,
      type: 'donation',
      message: 'John Doe completed blood donation',
      time: '2 hours ago',
      icon: Heart,
      color: 'text-red-600'
    },
    {
      id: 2,
      type: 'test',
      message: 'Blood test completed for Jane Smith',
      time: '3 hours ago',
      icon: TestTube,
      color: 'text-green-600'
    },
    {
      id: 3,
      type: 'inventory',
      message: 'Blood inventory updated',
      time: '5 hours ago',
      icon: Package,
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'alert',
      message: 'Blood units expiring soon',
      time: '1 day ago',
      icon: AlertTriangle,
      color: 'text-yellow-600'
    }
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: 'Blood Drive Event',
      date: '2024-01-15',
      type: 'event',
      location: 'Community Center'
    },
    {
      id: 2,
      title: 'Staff Training',
      date: '2024-01-18',
      type: 'training',
      location: 'Main Office'
    },
    {
      id: 3,
      title: 'Inventory Check',
      date: '2024-01-20',
      type: 'maintenance',
      location: 'Lab'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-black">Dashboard</h1>
        <p className="text-primary-gray">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-primary-gray">{stat.title}</p>
                  <p className="text-2xl font-bold text-primary-black mt-1">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">{stat.change}</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-primary-black mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn-primary flex items-center justify-center">
            <Heart className="h-4 w-4 mr-2" />
            Record Donation
          </button>
          <button className="btn-secondary flex items-center justify-center">
            <TestTube className="h-4 w-4 mr-2" />
            Create Blood Test
          </button>
          <button className="btn-outline flex items-center justify-center">
            <Users className="h-4 w-4 mr-2" />
            Register Donor
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-primary-black mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity) => {
              const Icon = activity.icon
              return (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg bg-gray-100`}>
                    <Icon className={`h-4 w-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-primary-black">{activity.message}</p>
                    <p className="text-xs text-primary-gray mt-1">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-primary-black mb-4">Upcoming Events</h2>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="border-l-4 border-accent-red pl-4">
                <h3 className="text-sm font-medium text-primary-black">{event.title}</h3>
                <div className="flex items-center mt-1 text-xs text-primary-gray">
                  <Calendar className="h-3 w-3 mr-1" />
                  {format(new Date(event.date), 'MMM dd, yyyy')}
                </div>
                <p className="text-xs text-primary-gray mt-1">{event.location}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Blood Inventory Overview */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-primary-black mb-4">Blood Inventory Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bloodType) => (
            <div key={bloodType} className="text-center">
              <div className="bg-accent-red text-white rounded-lg p-3 mb-2">
                <p className="text-lg font-bold">{bloodType}</p>
              </div>
              <p className="text-sm text-primary-gray">Units: {Math.floor(Math.random() * 50) + 10}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DashboardHome
