import { useState } from 'react'
import { Search, Package, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'

const InventoryManagement = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const bloodInventory = [
    { type: 'A+', available: 45, expiring: 5, expired: 2, total: 52 },
    { type: 'A-', available: 23, expiring: 3, expired: 1, total: 27 },
    { type: 'B+', available: 38, expiring: 4, expired: 0, total: 42 },
    { type: 'B-', available: 15, expiring: 2, expired: 1, total: 18 },
    { type: 'AB+', available: 12, expiring: 1, expired: 0, total: 13 },
    { type: 'AB-', available: 8, expiring: 0, expired: 0, total: 8 },
    { type: 'O+', available: 67, expiring: 8, expired: 3, total: 78 },
    { type: 'O-', available: 34, expiring: 4, expired: 1, total: 39 }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800'
      case 'expiring': return 'bg-yellow-100 text-yellow-800'
      case 'expired': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-primary-black">Blood Inventory</h1>
          <p className="text-primary-gray">Manage blood stock and monitor expiry dates</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary flex items-center">
            <Package className="h-4 w-4 mr-2" />
            Check Expiry
          </button>
          <button className="btn-primary flex items-center">
            <Package className="h-4 w-4 mr-2" />
            Add Stock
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
                placeholder="Search inventory..."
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
              <option value="all">All Blood Types</option>
              <option value="expiring">Expiring Soon</option>
              <option value="expired">Expired</option>
              <option value="low">Low Stock</option>
            </select>
          </div>
        </div>
      </div>

      {/* Inventory Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Total Units</p>
              <p className="text-2xl font-bold text-primary-black">277</p>
            </div>
            <Package className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Available</p>
              <p className="text-2xl font-bold text-green-600">242</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Expiring Soon</p>
              <p className="text-2xl font-bold text-yellow-600">27</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-gray">Expired</p>
              <p className="text-2xl font-bold text-red-600">8</p>
            </div>
            <XCircle className="h-8 w-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Blood Type Inventory */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-primary-black mb-4">Blood Type Inventory</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Blood Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Available
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Expiring Soon
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Expired
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {bloodInventory.map((blood) => (
                <tr key={blood.type} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                      {blood.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-black">
                    {blood.available}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600">
                    {blood.expiring}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                    {blood.expired}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-black">
                    {blood.total}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      blood.expired > 0 ? 'bg-red-100 text-red-800' :
                      blood.expiring > 5 ? 'bg-yellow-100 text-yellow-800' :
                      blood.available < 10 ? 'bg-orange-100 text-orange-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {blood.expired > 0 ? 'Critical' :
                       blood.expiring > 5 ? 'Attention' :
                       blood.available < 10 ? 'Low Stock' :
                       'Good'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-primary-black mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {[
            { action: 'Blood units expiring soon', type: 'A+', quantity: 5, date: '2024-01-10' },
            { action: 'New blood units added', type: 'O+', quantity: 8, date: '2024-01-09' },
            { action: 'Blood units used', type: 'AB+', quantity: 2, date: '2024-01-08' },
            { action: 'Expired units discarded', type: 'B-', quantity: 1, date: '2024-01-07' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  activity.action.includes('expiring') ? 'bg-yellow-100' :
                  activity.action.includes('added') ? 'bg-green-100' :
                  activity.action.includes('used') ? 'bg-blue-100' :
                  'bg-red-100'
                }`}>
                  <Package className={`h-4 w-4 ${
                    activity.action.includes('expiring') ? 'text-yellow-600' :
                    activity.action.includes('added') ? 'text-green-600' :
                    activity.action.includes('used') ? 'text-blue-600' :
                    'text-red-600'
                  }`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-primary-black">{activity.action}</p>
                  <p className="text-xs text-primary-gray">{activity.type} - {activity.quantity} units</p>
                </div>
              </div>
              <div className="text-xs text-primary-gray">{activity.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default InventoryManagement
