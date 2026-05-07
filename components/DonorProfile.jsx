import { useState } from 'react'
import { User, Edit, Calendar, Award, Activity, MapPin, Phone, Mail } from 'lucide-react'

const DonorProfile = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)

  const donorData = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+2348012345678',
    dateOfBirth: '1990-01-01',
    gender: 'Male',
    bloodType: 'O+',
    address: '123 Main Street',
    city: 'Lagos',
    state: 'Lagos',
    idNumber: '12345678901',
    donorId: 'DONOR001',
    eligibilityStatus: 'eligible',
    lastDonationDate: '2023-11-15',
    totalDonations: 12,
    registrationDate: '2020-05-15'
  }

  const donationHistory = [
    {
      id: 1,
      date: '2023-11-15',
      bloodType: 'O+',
      quantity: '450 ml',
      location: 'Main Branch',
      status: 'completed'
    },
    {
      id: 2,
      date: '2023-09-20',
      bloodType: 'O+',
      quantity: '450 ml',
      location: 'Main Branch',
      status: 'completed'
    },
    {
      id: 3,
      date: '2023-07-10',
      bloodType: 'O+',
      quantity: '450 ml',
      location: 'Main Branch',
      status: 'completed'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-primary-black">My Profile</h1>
          <p className="text-primary-gray">Manage your personal information and donation history</p>
        </div>
        <button 
          onClick={() => setShowEditModal(true)}
          className="btn-primary flex items-center"
        >
          <Edit className="h-4 w-4 mr-2" />
          Edit Profile
        </button>
      </div>

      {/* Profile Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-primary-black mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="h-16 w-16 bg-accent-red rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      {donorData.firstName[0]}{donorData.lastName[0]}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-primary-black">
                      {donorData.firstName} {donorData.lastName}
                    </h3>
                    <p className="text-sm text-primary-gray">Donor ID: {donorData.donorId}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-primary-gray" />
                  <span className="text-sm text-primary-black">{donorData.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-primary-gray" />
                  <span className="text-sm text-primary-black">{donorData.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-primary-gray" />
                  <span className="text-sm text-primary-black">
                    {donorData.address}, {donorData.city}, {donorData.state}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div>
                  <span className="text-sm text-primary-gray">Date of Birth:</span>
                  <span className="text-sm text-primary-black ml-2">{donorData.dateOfBirth}</span>
                </div>
                <div>
                  <span className="text-sm text-primary-gray">Gender:</span>
                  <span className="text-sm text-primary-black ml-2">{donorData.gender}</span>
                </div>
                <div>
                  <span className="text-sm text-primary-gray">ID Number:</span>
                  <span className="text-sm text-primary-black ml-2">{donorData.idNumber}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div>
                  <span className="text-sm text-primary-gray">Registration Date:</span>
                  <span className="text-sm text-primary-black ml-2">{donorData.registrationDate}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blood Information */}
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-primary-black mb-4">Blood Information</h2>
            <div className="space-y-4">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-accent-red rounded-full mb-2">
                  <span className="text-white font-bold text-2xl">{donorData.bloodType}</span>
                </div>
                <p className="text-sm text-primary-gray">Blood Type</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-primary-gray">Eligibility Status:</span>
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                    Eligible
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-primary-gray">Total Donations:</span>
                  <span className="text-sm font-medium text-primary-black">{donorData.totalDonations}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-primary-gray">Last Donation:</span>
                  <span className="text-sm text-primary-black">{donorData.lastDonationDate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Achievement Badges */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-primary-black mb-4">Achievements</h2>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Award className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-primary-black">Regular Donor</p>
                  <p className="text-xs text-primary-gray">10+ donations</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Activity className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-primary-black">Life Saver</p>
                  <p className="text-xs text-primary-gray">O+ blood type</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Donation History */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-primary-black mb-4">Donation History</h2>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black opacity-50" onClick={() => setShowEditModal(false)} />
            <div className="relative bg-white rounded-lg max-w-2xl w-full p-6 max-h-screen overflow-y-auto">
              <h3 className="text-lg font-semibold text-primary-black mb-4">
                Edit Profile
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">First Name</label>
                  <input type="text" className="input-field" defaultValue={donorData.firstName} />
                </div>
                <div>
                  <label className="label">Last Name</label>
                  <input type="text" className="input-field" defaultValue={donorData.lastName} />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input type="email" className="input-field" defaultValue={donorData.email} />
                </div>
                <div>
                  <label className="label">Phone</label>
                  <input type="tel" className="input-field" defaultValue={donorData.phone} />
                </div>
                <div>
                  <label className="label">Address</label>
                  <input type="text" className="input-field" defaultValue={donorData.address} />
                </div>
                <div>
                  <label className="label">City</label>
                  <input type="text" className="input-field" defaultValue={donorData.city} />
                </div>
                <div>
                  <label className="label">State</label>
                  <input type="text" className="input-field" defaultValue={donorData.state} />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="btn-outline"
                >
                  Cancel
                </button>
                <button className="btn-primary">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DonorProfile
