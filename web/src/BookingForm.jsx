import { useState } from 'react'
import { barbers } from './barbers.js'

const availableTimes = ['10:00', '12:00', '14:00']

export default function BookingForm() {
  const [booking, setBooking] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const barber = barbers.find(
      (item) => String(item.id) === formData.get('barberId'),
    )

    if (!barber) return

    setBooking({
      barberName: barber.name,
      date: formData.get('date'),
      time: formData.get('time'),
    })
  }

  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-semibold">اختار موعد الحلاقة</h2>

      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 sm:col-span-2">
          الحلّاق
          <select name="barberId" defaultValue="" required className="rounded-lg border p-2">
            <option value="" disabled>اختار الحلّاق</option>
            {barbers.map((barber) => (
              <option key={barber.id} value={barber.id}>{barber.name}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-1">
          اليوم
          <input name="date" type="date" required className="rounded-lg border p-2" />
        </label>

        <label className="grid gap-1">
          الساعة
          <select name="time" defaultValue="" required className="rounded-lg border p-2">
            <option value="" disabled>اختار الساعة</option>
            {availableTimes.map((time) => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </label>

        <button type="submit" className="rounded-lg bg-amber-700 p-3 text-white sm:col-span-2">
          تأكيد الحجز
        </button>
      </form>

      <div role="status">
        {booking && (
          <p className="mt-4 rounded-lg bg-green-50 p-3">
            موعدك التجريبي مع {booking.barberName} يوم {booking.date} الساعة {booking.time}.
          </p>
        )}
      </div>
    </section>
  )
}