import React from 'react'
import { useAuth } from '../../contexts/AuthContext'
import {
  Users,
  Calendar,
  FileText,
  Pill,
  CreditCard,
  Settings,
  Bell,
  LogOut,
  Activity,
  Stethoscope,
  UserPlus,
  DollarSign
} from 'lucide-react'
import { clsx } from 'clsx'

interface NavigationItem {
  name: string
  icon: React.ElementType
  href: string
  roles: string[]
}

const navigationItems: NavigationItem[] = [
  { name: 'Dashboard', icon: Activity, href: '/dashboard', roles: ['admin', 'doctor', 'nurse', 'patient', 'reception', 'cashier', 'chemist'] },
  { name: 'Patients', icon: Users, href: '/patients', roles: ['admin', 'doctor', 'nurse', 'reception'] },
  { name: 'Appointments', icon: Calendar, href: '/appointments', roles: ['admin', 'doctor', 'patient', 'reception'] },
  { name: 'Medical Records', icon: FileText, href: '/medical-records', roles: ['admin', 'doctor', 'nurse'] },
  { name: 'Medications', icon: Pill, href: '/medications', roles: ['admin', 'doctor', 'chemist'] },
  { name: 'Prescriptions', icon: Stethoscope, href: '/prescriptions', roles: ['admin', 'doctor', 'chemist'] },
  { name: 'Billing', icon: CreditCard, href: '/billing', roles: ['admin', 'cashier', 'reception'] },
  { name: 'Staff', icon: UserPlus, href: '/staff', roles: ['admin'] },
  { name: 'Reports', icon: DollarSign, href: '/reports', roles: ['admin', 'doctor'] },
]

interface NavigationProps {
  currentPath: string
  onNavigate: (path: string) => void
}

export function Navigation({ currentPath, onNavigate }: NavigationProps) {
  const { profile, signOut } = useAuth()

  const filteredItems = navigationItems.filter(item =>
    profile?.role && item.roles.includes(profile.role)
  )

  const roleColors = {
    admin: 'text-purple-600',
    doctor: 'text-blue-600',
    nurse: 'text-green-600',
    patient: 'text-orange-600',
    reception: 'text-pink-600',
    cashier: 'text-yellow-600',
    chemist: 'text-indigo-600',
  }

  return (
    <nav className="bg-white shadow-lg border-r border-gray-200">
      <div className="px-4 py-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">HealthCare+</h1>
            <p className="text-sm text-gray-500">Hospital Management</p>
          </div>
        </div>

        {profile && (
          <div className="mb-8 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={clsx(
                "w-10 h-10 rounded-full flex items-center justify-center",
                profile.role === 'admin' && 'bg-purple-100',
                profile.role === 'doctor' && 'bg-blue-100',
                profile.role === 'nurse' && 'bg-green-100',
                profile.role === 'patient' && 'bg-orange-100',
                profile.role === 'reception' && 'bg-pink-100',
                profile.role === 'cashier' && 'bg-yellow-100',
                profile.role === 'chemist' && 'bg-indigo-100'
              )}>
                <span className={clsx(
                  "text-sm font-semibold uppercase",
                  roleColors[profile.role as keyof typeof roleColors]
                )}>
                  {profile.full_name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{profile.full_name}</p>
                <p className="text-xs text-gray-500 capitalize">{profile.role}</p>
              </div>
            </div>
          </div>
        )}

        <ul className="space-y-1">
          {filteredItems.map((item) => {
            const Icon = item.icon
            const isActive = currentPath === item.href
            
            return (
              <li key={item.name}>
                <button
                  onClick={() => onNavigate(item.href)}
                  className={clsx(
                    'w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors',
                    isActive
                      ? 'bg-blue-100 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  )}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.name}
                </button>
              </li>
            )
          })}
        </ul>

        <div className="mt-8 pt-4 border-t border-gray-200 space-y-1">
          <button
            onClick={() => onNavigate('/notifications')}
            className="w-full flex items-center px-4 py-3 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-100 hover:text-gray-900"
          >
            <Bell className="mr-3 h-5 w-5" />
            Notifications
          </button>
          <button
            onClick={() => onNavigate('/settings')}
            className="w-full flex items-center px-4 py-3 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-100 hover:text-gray-900"
          >
            <Settings className="mr-3 h-5 w-5" />
            Settings
          </button>
          <button
            onClick={signOut}
            className="w-full flex items-center px-4 py-3 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 hover:text-red-700"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  )
}