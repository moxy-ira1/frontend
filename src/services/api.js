import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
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

// Response interceptor to handle token expiry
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

export const authAPI = {
  ownerLogin: (credentials) => api.post('/auth/owner-login', credentials),
  workerLogin: (credentials) => api.post('/auth/worker-login', credentials),
  donorLogin: (credentials) => api.post('/auth/donor-login', credentials),
  logout: () => api.post('/auth/logout'),
  verifyToken: () => api.get('/auth/verify-token'),
  sendWorkerOTP: (phone) => api.post('/auth/send-worker-otp', { phone }),
}

export const usersAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
}

export const donorsAPI = {
  getDonors: () => api.get('/donors'),
  getDonorById: (id) => api.get(`/donors/${id}`),
  createDonor: (data) => api.post('/donors', data),
  updateDonor: (id, data) => api.put(`/donors/${id}`, data),
  deleteDonor: (id) => api.delete(`/donors/${id}`),
}

export const workersAPI = {
  getWorkers: () => api.get('/workers'),
  getWorkerById: (id) => api.get(`/workers/${id}`),
  createWorker: (data) => api.post('/workers', data),
  updateWorker: (id, data) => api.put(`/workers/${id}`, data),
  deleteWorker: (id) => api.delete(`/workers/${id}`),
}

export const donationsAPI = {
  getDonations: () => api.get('/donations'),
  getDonationById: (id) => api.get(`/donations/${id}`),
  createDonation: (data) => api.post('/donations', data),
  updateDonation: (id, data) => api.put(`/donations/${id}`, data),
}

export const inventoryAPI = {
  getInventory: () => api.get('/inventory'),
  updateInventory: (id, data) => api.put(`/inventory/${id}`, data),
}

export const messagesAPI = {
  getMessages: () => api.get('/messages'),
  sendMessage: (data) => api.post('/messages', data),
}

export const notificationsAPI = {
  getNotifications: () => api.get('/notifications'),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
}

export default api
