import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { Activity, UserPlus } from 'lucide-react'
import { supabase } from '../../lib/supabase'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [creatingDemo, setCreatingDemo] = useState(false)
  const { signIn } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await signIn(email, password)
    } catch (error: any) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const demoAccounts = [
    { role: 'Admin', email: 'admin@hospital.com', password: 'admin123' },
    { role: 'Doctor', email: 'doctor@hospital.com', password: 'doctor123' },
    { role: 'Nurse', email: 'nurse@hospital.com', password: 'nurse123' },
    { role: 'Patient', email: 'patient@hospital.com', password: 'patient123' },
  ]

  const loginAsDemo = (email: string, password: string) => {
    setEmail(email)
    setPassword(password)
  }

  const createDemoAccounts = async () => {
    setCreatingDemo(true)
    setError('')
    
    try {
      const demoUsers = [
        { email: 'admin@hospital.com', password: 'admin123', role: 'admin', full_name: 'Admin User' },
        { email: 'doctor@hospital.com', password: 'doctor123', role: 'doctor', full_name: 'Dr. Smith' },
        { email: 'nurse@hospital.com', password: 'nurse123', role: 'nurse', full_name: 'Nurse Johnson' },
        { email: 'patient@hospital.com', password: 'patient123', role: 'patient', full_name: 'John Patient' },
        { email: 'reception@hospital.com', password: 'reception123', role: 'reception', full_name: 'Reception Staff' },
        { email: 'cashier@hospital.com', password: 'cashier123', role: 'cashier', full_name: 'Cashier Staff' },
        { email: 'chemist@hospital.com', password: 'chemist123', role: 'chemist', full_name: 'Pharmacist' },
      ]

      let successCount = 0
      let errorCount = 0

      for (const user of demoUsers) {
        try {
          const { data, error: signUpError } = await supabase.auth.signUp({
            email: user.email,
            password: user.password,
          })

          if (signUpError) {
            if (signUpError.message.includes('already registered')) {
              console.log(`${user.role} account already exists`)
              successCount++
            } else {
              console.error(`Error creating ${user.role}:`, signUpError.message)
              errorCount++
            }
          } else if (data.user) {
            // Create profile for the user
            const { error: profileError } = await supabase
              .from('profiles')
              .insert([{
                id: data.user.id,
                email: user.email,
                full_name: user.full_name,
                role: user.role,
              }])

            if (profileError) {
              console.error(`Error creating profile for ${user.role}:`, profileError.message)
              errorCount++
            } else {
              successCount++
            }
          }
        } catch (err) {
          console.error(`Error creating ${user.role}:`, err)
          errorCount++
        }
      }

      if (successCount > 0) {
        setError(`Demo accounts setup complete! ${successCount} accounts ready. Note: If email confirmation is enabled in Supabase, you may need to disable it in your Supabase Dashboard → Authentication → Settings.`)
      } else {
        setError('All demo accounts already exist or there were errors. Try logging in with the demo credentials.')
      }
    } catch (error: any) {
      setError('Error creating demo accounts: ' + error.message)
    } finally {
      setCreatingDemo(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">HealthCare+</h1>
          <p className="text-gray-600">Hospital Management System</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your password"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-8">
          <div className="border-t border-gray-200 pt-6">
            <p className="text-sm text-gray-600 text-center mb-4">Demo Accounts (Click to auto-fill)</p>
            <div className="mb-4 text-center">
              <button
                onClick={createDemoAccounts}
                disabled={creatingDemo}
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                {creatingDemo ? 'Creating Demo Accounts...' : 'Create Demo Accounts'}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {demoAccounts.map((account) => (
                <button
                  key={account.role}
                  onClick={() => loginAsDemo(account.email, account.password)}
                  className="text-xs px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  {account.role}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}