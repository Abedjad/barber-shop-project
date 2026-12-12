import { useState } from 'react'
import { deleteBooking, listBookings } from './bookingsApi.js'

export default function BookingList({ barberId }) {
  const [bookings, setBookings] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)
  const [error, setError] = useState('')

  async function loadBookings() {
    setIsLoading(true)
    setError('')

    try {
      const allBookings = await listBookings()
      setBookings(
        allBookings.filter((booking) => String(booking.barberId) === barberId),
      )
    } catch {
      setError('ما قدرنا نحمّل الحجوزات. جرّب مرة ثانية.')
    } finally {
      setIsLoading(false)
    }
  }

  async function cancelBooking(booking) {
    if (!window.confirm(`بدك تلغي موعد ${booking.date} الساعة ${booking.time}؟`)) {
      return
    }

    setIsCancelling(true)
    setError('')

    try {
      await deleteBooking(booking.id)
      setBookings((current) => current.filter((item) => item.id !== booking.id))
    } catch {
      setError('ما قدرنا نلغي الحجز. جرّب مرة ثانية.')
    } finally {
      setIsCancelling(false)
    }
  }

  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-semibold">الحجوزات</h2>

      <button
        type="button"
        onClick={loadBookings}
        disabled={isLoading || isCancelling}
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
              <p>{booking.barberName} · {booking.date} · {booking.time}</p>

              <button
                type="button"
                onClick={() => cancelBooking(booking)}
                disabled={isLoading || isCancelling}
                className="mt-2 rounded-lg border border-red-300 px-3 py-2 text-red-700 disabled:opacity-60"
              >
                إلغاء الحجز
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}