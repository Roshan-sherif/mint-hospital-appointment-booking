import { useState } from 'react'
import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import 'react-big-calendar/lib/css/react-big-calendar.css'

const localizer = momentLocalizer(moment)

export default function BookAppointment() {
  const [events, setEvents] = useState([])
  
  const handleSelect = ({ start, end }) => {
    const title = window.prompt('New Appointment for:')
    if (title) {
      setEvents([...events, { start, end, title }])
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Book Appointment</h1>
      <div className="h-[600px]">
        <Calendar
          localizer={localizer}
          events={events}
          selectable
          onSelectSlot={handleSelect}
          defaultView="week"
        />
      </div>
    </div>
  )
}