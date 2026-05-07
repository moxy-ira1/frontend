import { useState } from 'react'
import { Search, Bell, Check, X, Clock, AlertTriangle, Info, CheckCircle } from 'lucide-react'

const NotificationsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const notifications = [
    {
      id: 1,
      title: 'Blood Donation Reminder',
      message: 'You are eligible to donate blood. Schedule your appointment today.',
      type: 'reminder',
      priority: 'medium',
      isRead: false,
      createdAt: '2024-01-10T10:00:00Z'
    },
    {
      id: 2,
      title: 'Blood Test Results Available',
      message: 'Your recent blood test results are now available for review.',
      type: 'test_result',
      priority: 'high',
      isRead: true,
      createdAt: '2024-01-09T14:30:00Z'
    },
    {
      id: 3,
      title: 'Blood Expiry Alert',
      message: '5 units of O+ blood will expire in the next 7 days.',
      type: 'expiry',
      priority: 'urgent',
      isRead: false,
      createdAt: '2024-01-08T09:15:00Z'
    },
    {
      id: 4,
      title: 'System Maintenance',
      message: 'The system will be under maintenance on January 15, 2024.',
      type: 'system',
      priority: 'low',
      isRead: true,
      createdAt: '2024-01-07T16:45:00Z'
    },
    {
      id: 5,
      title: 'Donation Success',
      message: 'Thank you for your recent blood donation. You saved lives!',
      type: 'donation',
      priority: 'medium',
      isRead: false,
      createdAt: '2024-01-06T11:20:00Z'
    }
  ]

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'reminder': return <Clock className="h-5 w-5" />
      case 'test_result': return <CheckCircle className="h-5 w-5" />
      case 'expiry': return <AlertTriangle className="h-5 w-5" />
      case 'system': return <Info className="h-5 w-5" />
      case 'donation': return <Bell className="h-5 w-5" />
      default: return <Bell className="h-5 w-5" />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'text-red-600 bg-red-100'
      case 'high': return 'text-orange-600 bg-orange-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'reminder': return 'text-blue-600 bg-blue-100'
      case 'test_result': return 'text-green-600 bg-green-100'
      case 'expiry': return 'text-red-600 bg-red-100'
      case 'system': return 'text-gray-600 bg-gray-100'
      case 'donation': return 'text-purple-600 bg-purple-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = selectedFilter === 'all' || 
                          (selectedFilter === 'unread' && !notification.isRead) ||
                          (selectedFilter === 'read' && notification.isRead)
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-primary-black">Notifications</h1>
          <p className="text-primary-gray">Manage system notifications and alerts</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary flex items-center">
            <Check className="h-4 w-4 mr-2" />
            Mark All Read
          </button>
          <button className="btn-primary flex items-center">
            <Bell className="h-4 w-4 mr-2" />
            Create Alert
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary-gray" />
              <input
                type="text"
                placeholder="Search notifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select 
              className="input-field"
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
            >
              <option value="all">All Notifications</option>
              <option value="unread">Unread</option>
              <option value="read">Read</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notification Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Total</p>
              <p className="text-2xl font-bold text-primary-black">{notifications.length}</p>
            </div>
            <Bell className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Unread</p>
              <p className="text-2xl font-bold text-accent-red">
                {notifications.filter(n => !n.isRead).length}
              </p>
            </div>
            <div className="h-8 w-8 bg-accent-red rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">
                {notifications.filter(n => !n.isRead).length}
              </span>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Urgent</p>
              <p className="text-2xl font-bold text-red-600">
                {notifications.filter(n => n.priority === 'urgent').length}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Read</p>
              <p className="text-2xl font-bold text-green-600">
                {notifications.filter(n => n.isRead).length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="card">
        <div className="divide-y divide-gray-200">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 hover:bg-gray-50 ${
                !notification.isRead ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${getTypeColor(notification.type)}`}>
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-sm font-medium text-primary-black">
                        {notification.title}
                      </h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(notification.priority)}`}>
                        {notification.priority}
                      </span>
                      {!notification.isRead && (
                        <span className="h-2 w-2 bg-accent-red rounded-full"></span>
                      )}
                    </div>
                    <p className="text-sm text-primary-gray mt-1">
                      {notification.message}
                    </p>
                    <p className="text-xs text-primary-gray mt-2">
                      {new Date(notification.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {!notification.isRead && (
                    <button className="text-accent-red hover:text-accent-redDark">
                      <Check className="h-4 w-4" />
                    </button>
                  )}
                  <button className="text-primary-gray hover:text-red-600">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filteredNotifications.length === 0 && (
        <div className="card p-12 text-center">
          <Bell className="h-12 w-12 text-primary-gray mx-auto mb-4" />
          <p className="text-primary-gray">No notifications found</p>
        </div>
      )}
    </div>
  )
}

export default NotificationsManagement
