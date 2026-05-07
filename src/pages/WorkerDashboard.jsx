import { Routes, Route } from 'react-router-dom'
import { Heart, Users, Package, TestTube, Activity } from 'lucide-react'
import DashboardHome from '../components/DashboardHome'
import DonorsManagement from '../components/DonorsManagement'
import BloodTestsManagement from '../components/BloodTestsManagement'
import DonationsManagement from '../components/DonationsManagement'
import InventoryManagement from '../components/InventoryManagement'
import MessagesManagement from '../components/MessagesManagement'
import NotificationsManagement from '../components/NotificationsManagement'

const WorkerDashboard = () => {
  const stats = [
    {
      title: 'Donors Today',
      value: '45',
      change: '+8%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Blood Units',
      value: '234',
      change: '+12%',
      icon: Package,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      title: 'Tests Completed',
      value: '18',
      change: '+15%',
      icon: TestTube,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Donations Today',
      value: '12',
      change: '+6%',
      icon: Heart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ]

  return (
    <Routes>
      <Route path="/" element={<DashboardHome stats={stats} />} />
      <Route path="/donors" element={<DonorsManagement />} />
      <Route path="/blood-tests" element={<BloodTestsManagement />} />
      <Route path="/donations" element={<DonationsManagement />} />
      <Route path="/inventory" element={<InventoryManagement />} />
      <Route path="/messages" element={<MessagesManagement />} />
      <Route path="/notifications" element={<NotificationsManagement />} />
    </Routes>
  )
}

export default WorkerDashboard
