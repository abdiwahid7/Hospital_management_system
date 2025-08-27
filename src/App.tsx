import React, { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { LoginForm } from './components/Auth/LoginForm'
import { Navigation } from './components/Layout/Navigation'
import { AdminDashboard } from './components/Dashboard/AdminDashboard'
import { DoctorDashboard } from './components/Dashboard/DoctorDashboard'
import { PatientDashboard } from './components/Dashboard/PatientDashboard'

function AppContent() {
  const { user, profile, loading } = useAuth()
  const [currentPath, setCurrentPath] = useState('/dashboard')

  const handleNavigate = (path: string) => {
    setCurrentPath(path)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user || !profile) {
    return <LoginForm />
  }

  const renderDashboard = () => {
    switch (profile.role) {
      case 'admin':
        return <AdminDashboard />
      case 'doctor':
        return <DoctorDashboard />
      case 'patient':
        return <PatientDashboard />
      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Welcome to HealthCare+
            </h2>
            <p className="text-gray-600">
              Dashboard for {profile.role} role is coming soon!
            </p>
          </div>
        )
    }
  }

  const renderContent = () => {
    if (currentPath === '/dashboard') {
      return renderDashboard()
    }
    
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          {currentPath.replace('/', '').replace('-', ' ').toUpperCase()}
        </h2>
        <p className="text-gray-600">This section is under development.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        <div className="w-64 fixed inset-y-0 left-0 z-50">
          <Navigation currentPath={currentPath} onNavigate={handleNavigate} />
        </div>
        
        <div className="flex-1 ml-64">
          <main className="p-8">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App