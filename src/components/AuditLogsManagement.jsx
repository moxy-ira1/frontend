import { useState } from 'react'
import { Search, FileText, Download, Filter, Eye } from 'lucide-react'

const AuditLogsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const auditLogs = [
    {
      id: 1,
      action: 'CREATE_DONATION',
      entityType: 'Donation',
      entityId: 'DN001',
      description: 'Blood donation recorded for John Doe',
      user: 'Jane Smith',
      userId: 'USR001',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0...',
      status: 'success',
      createdAt: '2024-01-10T10:30:00Z'
    },
    {
      id: 2,
      action: 'CREATE_BLOOD_TEST',
      entityType: 'BloodTest',
      entityId: 'BT001',
      description: 'Blood test created for John Doe',
      user: 'Jane Smith',
      userId: 'USR001',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0...',
      status: 'success',
      createdAt: '2024-01-10T09:15:00Z'
    },
    {
      id: 3,
      action: 'LOGIN',
      entityType: 'User',
      entityId: 'USR001',
      description: 'User login successful',
      user: 'Jane Smith',
      userId: 'USR001',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0...',
      status: 'success',
      createdAt: '2024-01-10T08:00:00Z'
    },
    {
      id: 4,
      action: 'UPDATE_USER',
      entityType: 'User',
      entityId: 'USR002',
      description: 'User profile updated',
      user: 'Admin User',
      userId: 'USR003',
      ipAddress: '192.168.1.101',
      userAgent: 'Mozilla/5.0...',
      status: 'success',
      createdAt: '2024-01-09T16:45:00Z'
    },
    {
      id: 5,
      action: 'LOGIN',
      entityType: 'User',
      entityId: 'USR001',
      description: 'Failed login attempt - invalid credentials',
      user: null,
      userId: null,
      ipAddress: '192.168.1.102',
      userAgent: 'Mozilla/5.0...',
      status: 'failure',
      createdAt: '2024-01-09T14:20:00Z'
    }
  ]

  const getActionColor = (action) => {
    switch (action) {
      case 'CREATE_DONATION': return 'text-green-600 bg-green-100'
      case 'CREATE_BLOOD_TEST': return 'text-blue-600 bg-blue-100'
      case 'UPDATE_USER': return 'text-yellow-600 bg-yellow-100'
      case 'LOGIN': return 'text-purple-600 bg-purple-100'
      case 'DELETE_DONATION': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'text-green-600 bg-green-100'
      case 'failure': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.user?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = selectedFilter === 'all' || 
                          (selectedFilter === 'success' && log.status === 'success') ||
                          (selectedFilter === 'failure' && log.status === 'failure')
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-primary-black">Audit Logs</h1>
          <p className="text-primary-gray">View system activity and audit trail</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export Logs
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
                placeholder="Search audit logs..."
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
              <option value="all">All Status</option>
              <option value="success">Success</option>
              <option value="failure">Failure</option>
            </select>
            <select className="input-field">
              <option>All Actions</option>
              <option>CREATE_DONATION</option>
              <option>CREATE_BLOOD_TEST</option>
              <option>UPDATE_USER</option>
              <option>LOGIN</option>
            </select>
          </div>
        </div>
      </div>

      {/* Audit Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Total Logs</p>
              <p className="text-2xl font-bold text-primary-black">{auditLogs.length}</p>
            </div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Successful</p>
              <p className="text-2xl font-bold text-green-600">
                {auditLogs.filter(l => l.status === 'success').length}
              </p>
            </div>
            <div className="h-8 w-8 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">✓</span>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Failed</p>
              <p className="text-2xl font-bold text-red-600">
                {auditLogs.filter(l => l.status === 'failure').length}
              </p>
            </div>
            <div className="h-8 w-8 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">✗</span>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Today</p>
              <p className="text-2xl font-bold text-primary-black">
                {auditLogs.filter(l => new Date(l.createdAt).toDateString() === new Date().toDateString()).length}
              </p>
            </div>
            <Eye className="h-8 w-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Action
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  IP Address
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-gray">
                    {new Date(log.createdAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getActionColor(log.action)}`}>
                      {log.action.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-black">
                    {log.user || 'System'}
                  </td>
                  <td className="px-6 py-4 text-sm text-primary-gray max-w-xs truncate">
                    {log.description}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-gray">
                    {log.ipAddress}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(log.status)}`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-accent-red hover:text-accent-redDark">
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty State */}
      {filteredLogs.length === 0 && (
        <div className="card p-12 text-center">
          <FileText className="h-12 w-12 text-primary-gray mx-auto mb-4" />
          <p className="text-primary-gray">No audit logs found</p>
        </div>
      )}
    </div>
  )
}

export default AuditLogsManagement
