import { barbers } from './barbers.js'
import { useBookings } from './useBookings.js'

const availableTimes = ['10:00', '12:00', '14:00']

export default function BookingForm() {
  const { booking, isSaving, error, saveBooking } = useBookings()

  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const barberId = formData.get('barberId')
    const barber = barbers.find((item) => String(item.id) === barberId)

    if (!barber) return

    saveBooking({
      barberId,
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

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-lg bg-amber-700 p-3 text-white disabled:opacity-60 sm:col-span-2"
        >
          {isSaving ? 'جاري حفظ الحجز…' : 'تأكيد الحجز'}
        </button>
      </form>

      {error && <p role="alert" className="mt-4 text-red-700">{error}</p>}

      <div role="status">
        {booking && (
          <p className="mt-4 rounded-lg bg-green-50 p-3">
            انحفظ موعدك مع {booking.barberName} يوم {booking.date} الساعة {booking.time}.
          </p>
        )}
      </div>
    </section>
  )
}