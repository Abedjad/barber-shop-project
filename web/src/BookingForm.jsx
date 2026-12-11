import { barbers } from './barbers.js'

const availableTimes = ['10:00', '12:00', '14:00']

export default function BookingForm() {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-semibold">اختار موعد الحلاقة</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 sm:col-span-2">
          الحلّاق
          <select name="barberId" defaultValue="" className="rounded-lg border p-2">
            <option value="" disabled>اختار الحلّاق</option>
            {barbers.map((barber) => (
              <option key={barber.id} value={barber.id}>
                {barber.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1">
          اليوم
          <input type="date" className="rounded-lg border p-2" />
        </label>

        <label className="grid gap-1">
          الساعة
          <select defaultValue="" className="rounded-lg border p-2">
            <option value="" disabled>اختار الساعة</option>
            {availableTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  )
}