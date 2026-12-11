import { useState } from 'react'
import { listBookings } from './bookingsApi.js'

export default function BookingList({ barberId })  {
  const [bookings, setBookings] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function loadBookings() {
    setIsLoading(true)
    setError('')

    try {
const allBookings = await listBookings()
setBookings(allBookings.filter((booking) => String(booking.barberId) === barberId))    } catch {
      setError('ما قدرنا نحمّل الحجوزات. جرّب مرة ثانية.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-semibold">الحجوزات</h2>
      <button
        type="button"
        onClick={loadBookings}
        disabled={isLoading}
        className="rounded-lg border px-4 py-2 disabled:opacity-60"
      >
        {isLoading ? 'جاري التحميل…' : 'عرض الحجوزات'}
      </button>

      {error && <p role="alert" className="mt-3 text-red-700">{error}</p>}

      {bookings?.length === 0 && <p className="mt-3">لسه ما في حجوزات.</p>}

      {bookings?.length > 0 && (
        <ul className="mt-3 grid gap-2">
          {bookings.map((booking) => (
            <li key={booking.id} className="rounded-lg border p-3">
              {booking.barberName} · {booking.date} · {booking.time}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}