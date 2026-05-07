import { useState } from 'react'
import { Settings, Save, Bell, Shield, Database, Globe } from 'lucide-react'

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general')
  const [saving, setSaving] = useState(false)

  const tabs = [
    { id: 'general', name: 'General', icon: Settings },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'system', name: 'System', icon: Database },
  ]

  const handleSave = async () => {
    setSaving(true)
    // Simulate API call
    setTimeout(() => {
      setSaving(false)
      // Show success message
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-black">Settings</h1>
        <p className="text-primary-gray">Manage system configuration and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      activeTab === tab.id
                        ? 'bg-accent-red text-white'
                        : 'text-primary-gray hover:bg-gray-100 hover:text-primary-black'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-3" />
                    {tab.name}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="card">
            {/* General Settings */}
            {activeTab === 'general' && (
              <div className="p-6">
                <h2 className="text-lg font-semibold text-primary-black mb-4">General Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="label">System Name</label>
                    <input
                      type="text"
                      className="input-field"
                      defaultValue="Blood Bank Management System"
                    />
                  </div>
                  <div>
                    <label className="label">Organization Name</label>
                    <input
                      type="text"
                      className="input-field"
                      defaultValue="Central Blood Bank"
                    />
                  </div>
                  <div>
                    <label className="label">Contact Email</label>
                    <input
                      type="email"
                      className="input-field"
                      defaultValue="admin@bloodbank.com"
                    />
                  </div>
                  <div>
                    <label className="label">Phone Number</label>
                    <input
                      type="tel"
                      className="input-field"
                      defaultValue="+2348012345678"
                    />
                  </div>
                  <div>
                    <label className="label">Address</label>
                    <textarea
                      className="input-field"
                      rows="3"
                      defaultValue="123 Main Street, Lagos, Nigeria"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <div className="p-6">
                <h2 className="text-lg font-semibold text-primary-black mb-4">Notification Settings</h2>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-sm font-medium text-primary-black">Email Notifications</h3>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" defaultChecked />
                        <span className="text-sm text-primary-gray">Donation confirmations</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" defaultChecked />
                        <span className="text-sm text-primary-gray">Blood test results</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" defaultChecked />
                        <span className="text-sm text-primary-gray">Blood expiry alerts</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm text-primary-gray">System maintenance notices</span>
                      </label>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-medium text-primary-black">SMS Notifications</h3>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" defaultChecked />
                        <span className="text-sm text-primary-gray">Donation reminders</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" defaultChecked />
                        <span className="text-sm text-primary-gray">Appointment confirmations</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm text-primary-gray">Emergency blood requests</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="p-6">
                <h2 className="text-lg font-semibold text-primary-black mb-4">Security Settings</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-primary-black mb-3">Password Policy</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="label">Minimum Password Length</label>
                        <input type="number" className="input-field" defaultValue="8" min="6" max="20" />
                      </div>
                      <div>
                        <label className="label">Session Timeout (minutes)</label>
                        <input type="number" className="input-field" defaultValue="30" min="5" max="120" />
                      </div>
                      <div>
                        <label className="label">Maximum Login Attempts</label>
                        <input type="number" className="input-field" defaultValue="5" min="3" max="10" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-primary-black mb-3">Two-Factor Authentication</h3>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" defaultChecked />
                        <span className="text-sm text-primary-gray">Require 2FA for admin users</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm text-primary-gray">Require 2FA for all users</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* System Settings */}
            {activeTab === 'system' && (
              <div className="p-6">
                <h2 className="text-lg font-semibold text-primary-black mb-4">System Settings</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-primary-black mb-3">Blood Management</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="label">Blood Expiry Days</label>
                        <input type="number" className="input-field" defaultValue="42" min="30" max="60" />
                      </div>
                      <div>
                        <label className="label">Donation Cooldown Days</label>
                        <input type="number" className="input-field" defaultValue="56" min="30" max="90" />
                      </div>
                      <div>
                        <label className="label">Hemoglobin Threshold (g/dL)</label>
                        <input type="number" step="0.1" className="input-field" defaultValue="12.5" min="10.0" max="15.0" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-primary-black mb-3">Data Management</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="label">Data Retention Period (days)</label>
                        <input type="number" className="input-field" defaultValue="365" min="180" max="1095" />
                      </div>
                      <div>
                        <label className="label">Backup Frequency</label>
                        <select className="input-field">
                          <option>Daily</option>
                          <option>Weekly</option>
                          <option>Monthly</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="p-6 border-t border-gray-200">
              <div className="flex justify-end">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="btn-primary flex items-center"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
