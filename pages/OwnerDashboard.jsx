import { Routes, Route } from 'react-router-dom'
import { Heart, Users, Package, TestTube, TrendingUp, AlertTriangle } from 'lucide-react'
import DashboardHome from '../components/DashboardHome'
import UsersManagement from '../components/UsersManagement'
import DonorsManagement from '../components/DonorsManagement'
import BloodTestsManagement from '../components/BloodTestsManagement'
import DonationsManagement from '../components/DonationsManagement'
import InventoryManagement from '../components/InventoryManagement'
import MessagesManagement from '../components/MessagesManagement'
import NotificationsManagement from '../components/NotificationsManagement'
import AuditLogsManagement from '../components/AuditLogsManagement'
import SettingsPage from '../components/SettingsPage'

const OwnerDashboard = () => {
  const stats = [
    {
      title: 'Total Donors',
      value: '1,234',
      change: '+12%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Blood Units',
      value: '567',
      change: '+5%',
      icon: Package,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      title: 'Tests Today',
      value: '23',
      change: '+8%',
      icon: TestTube,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Donations Today',
      value: '15',
      change: '+3%',
      icon: Heart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ]

  return (
    <Routes>
      <Route path="/" element={<DashboardHome stats={stats} />} />
      <Route path="/users" element={<UsersManagement />} />
      <Route path="/workers" element={<UsersManagement isWorkers={true} />} />
      <Route path="/donors" element={<DonorsManagement />} />
      <Route path="/blood-tests" element={<BloodTestsManagement />} />
      <Route path="/donations" element={<DonationsManagement />} />
      <Route path="/inventory" element={<InventoryManagement />} />
      <Route path="/messages" element={<MessagesManagement />} />
      <Route path="/notifications" element={<NotificationsManagement />} />
      <Route path="/audit" element={<AuditLogsManagement />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  )
}

export default OwnerDashboard
