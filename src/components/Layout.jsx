import { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { 
  Menu, 
  X, 
  Home, 
  Users, 
  Heart, 
  TestTube, 
  Package, 
  MessageSquare, 
  Bell, 
  Settings, 
  LogOut,
  FileText
} from 'lucide-react'

const Layout = () => {
  const { user, logout, isOwner, isWorker, isDonor } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  // Define navigation items based on user role
  const getNavigationItems = () => {
    const baseItems = [
      { name: 'Dashboard', href: `/${user.role}/dashboard`, icon: Home },
    ]

    if (isOwner) {
      return [
        ...baseItems,
        { name: 'Users', href: '/owner/users', icon: Users },
        { name: 'Workers', href: '/owner/workers', icon: Users },
        { name: 'Donors', href: '/owner/donors', icon: Heart },
        { name: 'Blood Tests', href: '/owner/blood-tests', icon: TestTube },
        { name: 'Donations', href: '/owner/donations', icon: Heart },
        { name: 'Inventory', href: '/owner/inventory', icon: Package },
        { name: 'Messages', href: '/owner/messages', icon: MessageSquare },
        { name: 'Notifications', href: '/owner/notifications', icon: Bell },
        { name: 'Audit Logs', href: '/owner/audit', icon: FileText },
        { name: 'Settings', href: '/owner/settings', icon: Settings },
      ]
    }

    if (isWorker) {
      return [
        ...baseItems,
        { name: 'Donors', href: '/worker/donors', icon: Heart },
        { name: 'Blood Tests', href: '/worker/blood-tests', icon: TestTube },
        { name: 'Donations', href: '/worker/donations', icon: Heart },
        { name: 'Inventory', href: '/worker/inventory', icon: Package },
        { name: 'Messages', href: '/worker/messages', icon: MessageSquare },
        { name: 'Notifications', href: '/worker/notifications', icon: Bell },
      ]
    }

    if (isDonor) {
      return [
        ...baseItems,
        { name: 'My Profile', href: '/donor/profile', icon: Users },
        { name: 'Donations', href: '/donor/donations', icon: Heart },
        { name: 'Messages', href: '/donor/messages', icon: MessageSquare },
        { name: 'Notifications', href: '/donor/notifications', icon: Bell },
      ]
    }

    return baseItems
  }

  const navigationItems = getNavigationItems()

  const isActive = (href) => {
    return location.pathname === href || location.pathname.startsWith(href + '/')
  }

  return (
    <div className="min-h-screen bg-background-main">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-primary-black transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16 bg-accent-red">
            <Heart className="h-8 w-8 text-white mr-2" />
            <span className="text-white font-bold text-lg">Blood Bank</span>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-gray-800">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-accent-red rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">
                  {user?.profile?.firstName?.[0] || user?.email?.[0]?.toUpperCase()}
                </span>
              </div>
              <div className="ml-3">
                <p className="text-white font-medium">
                  {user?.profile?.firstName || user?.email}
                </p>
                <p className="text-gray-400 text-sm capitalize">
                  {user?.role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    flex items-center px-3 py-2 rounded-lg transition-colors duration-200
                    ${isActive(item.href)
                      ? 'bg-accent-red text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }
                  `}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-800">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-3 py-2 text-gray-300 rounded-lg hover:bg-gray-800 hover:text-white transition-colors duration-200"
            >
              <LogOut className="h-5 w-5 mr-3" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-4 py-3 lg:px-6">
          <div className="flex items-center justify-between">
            {/* Mobile menu button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              <Menu className="h-6 w-6 text-primary-black" />
            </button>

            {/* Page Title */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-xl font-semibold text-primary-black">
                {navigationItems.find(item => isActive(item.href))?.name || 'Dashboard'}
              </h1>
            </div>

            {/* Notifications */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 rounded-lg hover:bg-gray-100">
                <Bell className="h-5 w-5 text-primary-black" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-accent-red rounded-full"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <main className="p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
