import React, { useEffect, useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { supabase } from '../../lib/supabase'
import {
  Calendar,
  Users,
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'

interface DoctorStats {
  todayAppointments: number
  totalPatients: number
  completedToday: number
  pendingRecords: number
}

export function DoctorDashboard() {
  const { profile } = useAuth()
  const [stats, setStats] = useState<DoctorStats>({
    todayAppointments: 0,
    totalPatients: 0,
    completedToday: 0,
    pendingRecords: 0,
  })
  const [upcomingAppointments, setUpcomingAppointments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (profile) {
      fetchDoctorData()
    }
  }, [profile])

  const fetchDoctorData = async () => {
    if (!profile) return

    try {
      const today = new Date().toISOString().split('T')[0]
      
      // Today's appointments
      const { data: todayAppts, count: todayCount } = await supabase
        .from('appointments')
        .select('*, patients(patient_id, profiles(full_name))', { count: 'exact' })
        .eq('doctor_id', profile.id)
        .gte('appointment_date', today)
        .lt('appointment_date', new Date(Date.now() + 86400000).toISOString())
        .order('appointment_date', { ascending: true })

      // Total patients under this doctor
      const { count: patientsCount } = await supabase
        .from('appointments')
        .select('patient_id', { count: 'exact' })
        .eq('doctor_id', profile.id)

      // Completed appointments today
      const { count: completedCount } = await supabase
        .from('appointments')
        .select('*', { count: 'exact', head: true })
        .eq('doctor_id', profile.id)
        .eq('status', 'completed')
        .gte('appointment_date', today)
        .lt('appointment_date', new Date(Date.now() + 86400000).toISOString())

      setStats({
        todayAppointments: todayCount || 0,
        totalPatients: patientsCount || 0,
        completedToday: completedCount || 0,
        pendingRecords: 0,
      })

      setUpcomingAppointments(todayAppts || [])
    } catch (error) {
      console.error('Error fetching doctor data:', error)
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ 
    title, 
    value, 
    icon: Icon, 
    color 
  }: { 
    title: string
    value: string | number
    icon: React.ElementType
    color: string
  }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Doctor Dashboard</h1>
        <p className="text-gray-600">Good morning, Dr. {profile?.full_name}! Here's your schedule for today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Today's Appointments"
          value={stats.todayAppointments}
          icon={Calendar}
          color="bg-blue-500"
        />
        <StatCard
          title="Total Patients"
          value={stats.totalPatients}
          icon={Users}
          color="bg-green-500"
        />
        <StatCard
          title="Completed Today"
          value={stats.completedToday}
          icon={CheckCircle}
          color="bg-purple-500"
        />
        <StatCard
          title="Pending Records"
          value={stats.pendingRecords}
          icon={FileText}
          color="bg-orange-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Today's Schedule</h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {upcomingAppointments.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No appointments scheduled for today</p>
            ) : (
              upcomingAppointments.slice(0, 5).map((appointment) => (
                <div key={appointment.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      {appointment.patients?.profiles?.full_name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(appointment.appointment_date).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })} - {appointment.reason}
                    </p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    appointment.status === 'scheduled' 
                      ? 'bg-yellow-100 text-yellow-800'
                      : appointment.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {appointment.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
            <FileText className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-blue-600 mr-3" />
                <span className="text-blue-600 font-medium">View All Appointments</span>
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg bg-green-50 hover:bg-green-100 transition-colors">
              <div className="flex items-center">
                <FileText className="w-5 h-5 text-green-600 mr-3" />
                <span className="text-green-600 font-medium">Add Medical Record</span>
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg bg-purple-50 hover:bg-purple-100 transition-colors">
              <div className="flex items-center">
                <Users className="w-5 h-5 text-purple-600 mr-3" />
                <span className="text-purple-600 font-medium">Patient List</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}