import { Routes, Route } from 'react-router-dom'
import { Heart, Calendar, Award, Activity } from 'lucide-react'
import DashboardHome from '../components/DashboardHome'
import DonorProfile from '../components/DonorProfile'
import DonorDonations from '../components/DonorDonations'
import MessagesManagement from '../components/MessagesManagement'
import NotificationsManagement from '../components/NotificationsManagement'

const DonorDashboard = () => {
  const stats = [
    {
      title: 'Total Donations',
      value: '12',
      change: '+1',
      icon: Heart,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      title: 'Last Donation',
      value: '45 days',
      change: 'Available',
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Blood Type',
      value: 'O+',
      change: 'Universal',
      icon: Award,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Status',
      value: 'Eligible',
      change: 'Ready',
      icon: Activity,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    }
  ]

  return (
    <Routes>
      <Route path="/" element={<DashboardHome stats={stats} />} />
      <Route path="/profile" element={<DonorProfile />} />
      <Route path="/donations" element={<DonorDonations />} />
      <Route path="/messages" element={<MessagesManagement />} />
      <Route path="/notifications" element={<NotificationsManagement />} />
    </Routes>
  )
}

export default DonorDashboard
