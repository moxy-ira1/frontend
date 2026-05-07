import { useState } from 'react'
import { Search, Plus, Edit, Eye, Heart, Filter } from 'lucide-react'

const DonationsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-primary-black">Donations</h1>
          <p className="text-primary-gray">Manage blood donations and collection records</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Record Donation
        </button>
      </div>

      {/* Search and Filters */}
      <div className="card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary-gray" />
              <input
                type="text"
                placeholder="Search donations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select className="input-field">
              <option>All Blood Types</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>O+</option>
              <option>O-</option>
            </select>
            <select className="input-field">
              <option>All Status</option>
              <option>Completed</option>
              <option>In Progress</option>
              <option>Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Donations Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Donation ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Donor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Blood Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Quantity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Date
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
              {[1, 2, 3, 4, 5].map((item) => (
                <tr key={item} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-black">
                    DN00{item}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-primary-black">
                      John Doe
                    </div>
                    <div className="text-sm text-primary-gray">
                      DONOR00{item}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                      O+
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-black">
                    450 ml
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-gray">
                    2024-01-10
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Completed
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-accent-red hover:text-accent-redDark">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-primary-gray hover:text-accent-red">
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Donation Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black opacity-50" onClick={() => setShowAddModal(false)} />
            <div className="relative bg-white rounded-lg max-w-2xl w-full p-6 max-h-screen overflow-y-auto">
              <h3 className="text-lg font-semibold text-primary-black mb-4">
                Record New Donation
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="label">Select Donor</label>
                  <select className="input-field">
                    <option>Select donor</option>
                    <option>John Doe - O+</option>
                    <option>Jane Smith - A+</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Blood Type</label>
                    <select className="input-field">
                      <option>O+</option>
                      <option>O-</option>
                      <option>A+</option>
                      <option>A-</option>
                      <option>B+</option>
                      <option>B-</option>
                      <option>AB+</option>
                      <option>AB-</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Quantity (ml)</label>
                    <input type="number" className="input-field" placeholder="450" />
                  </div>
                  <div>
                    <label className="label">Blood Pressure</label>
                    <input type="text" className="input-field" placeholder="120/80" />
                  </div>
                  <div>
                    <label className="label">Pulse</label>
                    <input type="number" className="input-field" placeholder="72" />
                  </div>
                  <div>
                    <label className="label">Temperature (°C)</label>
                    <input type="number" step="0.1" className="input-field" placeholder="36.5" />
                  </div>
                  <div>
                    <label className="label">Weight (kg)</label>
                    <input type="number" className="input-field" placeholder="70" />
                  </div>
                </div>
                <div>
                  <label className="label">Hemoglobin Level (g/dL)</label>
                  <input type="number" step="0.1" className="input-field" placeholder="12.5" />
                </div>
                <div>
                  <label className="label">Donation Notes</label>
                  <textarea className="input-field" rows="3" placeholder="Additional notes..."></textarea>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="btn-outline"
                >
                  Cancel
                </button>
                <button className="btn-primary">
                  Record Donation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DonationsManagement
