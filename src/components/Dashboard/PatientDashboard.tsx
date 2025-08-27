import React, { useEffect, useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { supabase } from '../../lib/supabase'
import {
  Calendar,
  FileText,
  Pill,
  Clock,
  Heart,
  AlertCircle
} from 'lucide-react'

interface PatientData {
  upcomingAppointments: any[]
  recentRecords: any[]
  activePrescriptions: any[]
}

export function PatientDashboard() {
  const { profile } = useAuth()
  const [data, setData] = useState<PatientData>({
    upcomingAppointments: [],
    recentRecords: [],
    activePrescriptions: [],
  })
  const [patientInfo, setPatientInfo] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (profile) {
      fetchPatientData()
    }
  }, [profile])

  const fetchPatientData = async () => {
    if (!profile) return

    try {
      // Get patient info
      const { data: patient } = await supabase
        .from('patients')
        .select('*')
        .eq('profile_id', profile.id)
        .single()

      if (patient) {
        setPatientInfo(patient)

        // Get upcoming appointments
        const { data: appointments } = await supabase
          .from('appointments')
          .select('*, profiles(full_name, specialization)')
          .eq('patient_id', patient.id)
          .gte('appointment_date', new Date().toISOString())
          .order('appointment_date', { ascending: true })
          .limit(5)

        // Get recent medical records
        const { data: records } = await supabase
          .from('medical_records')
          .select('*, profiles(full_name)')
          .eq('patient_id', patient.id)
          .order('visit_date', { ascending: false })
          .limit(3)

        // Get active prescriptions
        const { data: prescriptions } = await supabase
          .from('prescriptions')
          .select('*, medications(name), profiles(full_name)')
          .eq('patient_id', patient.id)
          .eq('status', 'pending')
          .order('prescribed_date', { ascending: false })

        setData({
          upcomingAppointments: appointments || [],
          recentRecords: records || [],
          activePrescriptions: prescriptions || [],
        })
      }
    } catch (error) {
      console.error('Error fetching patient data:', error)
    } finally {
      setLoading(false)
    }
  }

  const InfoCard = ({ 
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
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Health Dashboard</h1>
        <p className="text-gray-600">Hello {profile?.full_name}! Here's an overview of your health information.</p>
      </div>

      {patientInfo && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <InfoCard
            title="Patient ID"
            value={patientInfo.patient_id}
            icon={Heart}
            color="bg-orange-500"
          />
          <InfoCard
            title="Upcoming Appointments"
            value={data.upcomingAppointments.length}
            icon={Calendar}
            color="bg-blue-500"
          />
          <InfoCard
            title="Active Prescriptions"
            value={data.activePrescriptions.length}
            icon={Pill}
            color="bg-green-500"
          />
          <InfoCard
            title="Blood Group"
            value={patientInfo.blood_group || 'Not set'}
            icon={AlertCircle}
            color="bg-red-500"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {data.upcomingAppointments.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No upcoming appointments</p>
            ) : (
              data.upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center p-3 bg-orange-50 rounded-lg">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Dr. {appointment.profiles?.full_name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(appointment.appointment_date).toLocaleDateString()} at{' '}
                      {new Date(appointment.appointment_date).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                    <p className="text-xs text-gray-600">{appointment.reason}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Medical Records</h3>
            <FileText className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {data.recentRecords.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No medical records found</p>
            ) : (
              data.recentRecords.map((record) => (
                <div key={record.id} className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-gray-900">
                      Dr. {record.profiles?.full_name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(record.visit_date).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="text-sm text-gray-600">{record.diagnosis}</p>
                  {record.chief_complaint && (
                    <p className="text-xs text-gray-500 mt-1">
                      Complaint: {record.chief_complaint}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {data.activePrescriptions.length > 0 && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Active Prescriptions</h3>
            <Pill className="w-5 h-5 text-gray-400" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.activePrescriptions.map((prescription) => (
              <div key={prescription.id} className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-medium text-gray-900">{prescription.medications?.name}</h4>
                <p className="text-sm text-gray-600 mt-1">
                  {prescription.dosage} - {prescription.frequency}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Duration: {prescription.duration}
                </p>
                <p className="text-xs text-gray-500">
                  Prescribed by: Dr. {prescription.profiles?.full_name}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}