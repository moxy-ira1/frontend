import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Landing from './pages/Landing'
import OwnerDashboard from './pages/OwnerDashboard'
import WorkerDashboard from './pages/WorkerDashboard'
import DonorDashboard from './pages/DonorDashboard'

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-background-main flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-red mx-auto"></div>
          <p className="mt-4 text-primary-gray">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <Routes>
      <Route 
        path="/login" 
        element={!user ? <Login /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/owner/*" 
        element={
          user?.role === 'owner' ? 
            <Layout><OwnerDashboard /></Layout> : 
            <Navigate to="/login" />
        } 
      />
      <Route 
        path="/worker/*" 
        element={
          user?.role === 'worker' ? 
            <Layout><WorkerDashboard /></Layout> : 
            <Navigate to="/login" />
        } 
      />
      <Route 
        path="/donor/*" 
        element={
          user?.role === 'donor' ? 
            <Layout><DonorDashboard /></Layout> : 
            <Navigate to="/login" />
        } 
      />
      <Route path="/" element={<Landing />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  )
}

export default App
