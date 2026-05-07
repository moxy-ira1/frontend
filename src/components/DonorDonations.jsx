import { useState } from 'react'
import { Heart, Calendar, Plus, Filter, Search } from 'lucide-react'

const DonorDonations = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [showScheduleModal, setShowScheduleModal] = useState(false)

  const donationHistory = [
    {
      id: 1,
      date: '2023-11-15',
      bloodType: 'O+',
      quantity: '450 ml',
      location: 'Main Branch',
      status: 'completed',
      hemoglobin: '14.5 g/dL',
      bloodPressure: '120/80',
      notes: 'Successful donation, no complications'
    },
    {
      id: 2,
      date: '2023-09-20',
      bloodType: 'O+',
      quantity: '450 ml',
      location: 'Main Branch',
      status: 'completed',
      hemoglobin: '13.8 g/dL',
      bloodPressure: '118/75',
      notes: 'Regular donation'
    },
    {
      id: 3,
      date: '2023-07-10',
      bloodType: 'O+',
      quantity: '450 ml',
      location: 'Main Branch',
      status: 'completed',
      hemoglobin: '14.2 g/dL',
      bloodPressure: '122/82',
      notes: 'Good health condition'
    }
  ]

  const eligibilityInfo = {
    isEligible: true,
    nextEligibleDate: '2024-01-10',
    lastDonationDate: '2023-11-15',
    daysSinceLastDonation: 45,
    cooldownDays: 56,
    hemoglobinLevel: '14.5 g/dL',
    reasons: []
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-primary-black">My Donations</h1>
          <p className="text-primary-gray">View your donation history and schedule appointments</p>
        </div>
        <button 
          onClick={() => setShowScheduleModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Schedule Donation
        </button>
      </div>

      {/* Eligibility Status */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-primary-black mb-4">Eligibility Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-2 ${
              eligibilityInfo.isEligible ? 'bg-green-100' : 'bg-red-100'
            }`}>
              <Heart className={`h-8 w-8 ${
                eligibilityInfo.isEligible ? 'text-green-600' : 'text-red-600'
              }`} />
            </div>
            <p className="text-sm font-medium text-primary-black">
              {eligibilityInfo.isEligible ? 'Eligible' : 'Not Eligible'}
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-black">{eligibilityInfo.daysSinceLastDonation}</p>
            <p className="text-sm text-primary-gray">Days Since Last Donation</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-black">{eligibilityInfo.cooldownDays}</p>
            <p className="text-sm text-primary-gray">Required Cooldown Days</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-black">{eligibilityInfo.hemoglobinLevel}</p>
            <p className="text-sm text-primary-gray">Last Hemoglobin Level</p>
          </div>
        </div>
        
        {!eligibilityInfo.isEligible && (
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              You will be eligible to donate again on {eligibilityInfo.nextEligibleDate}.
            </p>
          </div>
        )}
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
              <option>All Status</option>
              <option>Completed</option>
              <option>Scheduled</option>
              <option>Cancelled</option>
            </select>
            <select className="input-field">
              <option>All Locations</option>
              <option>Main Branch</option>
              <option>North Branch</option>
              <option>South Branch</option>
            </select>
          </div>
        </div>
      </div>

      {/* Donation History */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-primary-black">Donation History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Blood Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Quantity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-primary-gray uppercase tracking-wider">
                  Health Metrics
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {donationHistory.map((donation) => (
                <tr key={donation.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-black">
                    {donation.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                      {donation.bloodType}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-black">
                    {donation.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-gray">
                    {donation.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      {donation.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-gray">
                    <div className="space-y-1">
                      <div>Hb: {donation.hemoglobin}</div>
                      <div>BP: {donation.bloodPressure}</div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default DonorDonations
