import StatsCard from '../../components/cards/StatsCard'
import AppointmentCard from '../../components/cards/AppointmentCard'
import { CalendarIcon, ClockIcon, UserGroupIcon } from '@heroicons/react/24/outline'
export default function PatientDashboard() {
  const stats = [
    { name: 'Upcoming Appointments', value: '3', icon: CalendarIcon },
    { name: 'Doctors Visited', value: '5', icon: UserGroupIcon },
    { name: 'Hours Saved', value: '12', icon: ClockIcon },
  ]

  const appointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      date: 'May 15, 2024',
      time: '10:00 AM',
      status: 'confirmed',
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'Neurology',
      date: 'May 20, 2024',
      time: '2:30 PM',
      status: 'pending',
    },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {stats.map((stat) => (
          <StatsCard key={stat.name} stat={stat} />
        ))}
      </div>

      {/* Upcoming Appointments */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">
          Upcoming Appointments
        </h2>
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <AppointmentCard key={appointment.id} appointment={appointment} />
          ))}
        </div>
      </div>
    </div>
  )
}