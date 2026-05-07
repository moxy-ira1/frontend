import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Add response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  // Owner login
  ownerLogin: (credentials) => api.post('/auth/owner/login', credentials),
  
  // Worker OTP
  sendWorkerOTP: (phone) => api.post('/auth/worker/send-otp', { phone }),
  workerLogin: (credentials) => api.post('/auth/worker/login', credentials),
  
  // Donor login
  donorLogin: (credentials) => api.post('/auth/donor/login', credentials),
  
  // Token verification
  verifyToken: () => api.post('/auth/verify-token'),
  
  // Logout
  logout: () => api.post('/auth/logout'),
}

// Donor API
export const donorAPI = {
  getAll: (params) => api.get('/donors', { params }),
  getById: (id) => api.get(`/donors/${id}`),
  create: (data) => api.post('/donors', data),
  update: (id, data) => api.put(`/donors/${id}`, data),
  deactivate: (id) => api.put(`/donors/${id}/deactivate`),
  activate: (id) => api.put(`/donors/${id}/activate`),
  getStats: () => api.get('/donors/stats'),
  getByBloodType: (bloodType, params) => api.get(`/donors/blood-type/${bloodType}`, { params }),
  getEligible: (params) => api.get('/donors/eligible', { params }),
}

// Blood Test API
export const bloodTestAPI = {
  getAll: (params) => api.get('/blood-tests/all', { params }),
  getById: (id) => api.get(`/blood-tests/${id}`),
  create: (data) => api.post('/blood-tests', data),
  update: (id, data) => api.put(`/blood-tests/${id}`, data),
  complete: (id) => api.post(`/blood-tests/${id}/complete`),
  getByDonor: (donorId, params) => api.get(`/blood-tests/donor/${donorId}`, { params }),
  getStats: () => api.get('/blood-tests/all/stats'),
}

// Donation API
export const donationAPI = {
  getAll: (params) => api.get('/donations/all', { params }),
  getById: (id) => api.get(`/donations/${id}`),
  create: (data) => api.post('/donations', data),
  updateStatus: (id, data) => api.put(`/donations/${id}/status`, data),
  getByDonor: (donorId, params) => api.get(`/donations/donor/${donorId}`, { params }),
  checkEligibility: (donorId) => api.get(`/donations/eligibility/${donorId}`),
  getStats: (params) => api.get('/donations/stats', { params }),
}

// Inventory API
export const inventoryAPI = {
  getAll: (params) => api.get('/inventory', { params }),
  getById: (id) => api.get(`/inventory/${id}`),
  getByBloodType: (bloodType, params) => api.get(`/inventory/blood-type/${bloodType}`, { params }),
  updateStatus: (id, data) => api.put(`/inventory/${id}/status`, data),
  use: (id, data) => api.post(`/inventory/${id}/use`, data),
  discard: (id, data) => api.post(`/inventory/${id}/discard`, data),
  checkExpired: () => api.post('/inventory/check-expired'),
  getExpiringSoon: (params) => api.get('/inventory/expiring-soon', { params }),
  getStats: () => api.get('/inventory/stats'),
}

// Message API
export const messageAPI = {
  getAll: (params) => api.get('/messages', { params }),
  getById: (id) => api.get(`/messages/${id}`),
  send: (data) => api.post('/messages', data),
  markAsRead: (id) => api.put(`/messages/${id}/read`),
  markMultipleAsRead: (data) => api.put('/messages/mark-read', data),
  delete: (id) => api.delete(`/messages/${id}`),
  getConversation: (otherUserId, params) => api.get(`/messages/conversation/${otherUserId}`, { params }),
  getUnreadCount: () => api.get('/messages/unread/count'),
  getStats: () => api.get('/messages/stats'),
}

// Notification API
export const notificationAPI = {
  getAll: (params) => api.get('/notifications', { params }),
  getById: (id) => api.get(`/notifications/${id}`),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markMultipleAsRead: (data) => api.put('/notifications/mark-read', data),
  markAllAsRead: () => api.put('/notifications/mark-all-read'),
  delete: (id) => api.delete(`/notifications/${id}`),
  getUnreadCount: () => api.get('/notifications/unread/count'),
  createReminder: (data) => api.post('/notifications/reminder', data),
  createSystemAlert: (data) => api.post('/notifications/system-alert', data),
  sendScheduled: () => api.post('/notifications/send-scheduled'),
  getStats: () => api.get('/notifications/stats'),
}

// User API (Owner only)
export const userAPI = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  deactivate: (id) => api.put(`/users/${id}/deactivate`),
  activate: (id) => api.put(`/users/${id}/activate`),
  getStats: () => api.get('/users/stats'),
}

// Worker API (Owner only)
export const workerAPI = {
  getAll: (params) => api.get('/workers', { params }),
  getById: (id) => api.get(`/workers/${id}`),
  create: (data) => api.post('/workers', data),
  update: (id, data) => api.put(`/workers/${id}`, data),
  deactivate: (id) => api.put(`/workers/${id}/deactivate`),
  activate: (id) => api.put(`/workers/${id}/activate`),
  delete: (id) => api.delete(`/workers/${id}`),
  getByBTD: (btdId, params) => api.get(`/workers/btd/${btdId}`, { params }),
  getStats: () => api.get('/workers/stats'),
}

// Audit API
export const auditAPI = {
  getAll: (params) => api.get('/audit', { params }),
  getById: (id) => api.get(`/audit/${id}`),
  getByEntity: (entityType, entityId, params) => api.get(`/audit/entity/${entityType}/${entityId}`, { params }),
  getByUser: (userId, params) => api.get(`/audit/user/${userId}`, { params }),
  getStats: (params) => api.get('/audit/stats', { params }),
  getRecentActivity: (params) => api.get('/audit/activity/recent', { params }),
  getFailedAttempts: (params) => api.get('/audit/attempts/failed', { params }),
  export: (params) => api.get('/audit/export', { params }),
}

export default api
