import { barbers } from './barbers.js'



export default function BarberList() {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-semibold">الحلّاقون</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {barbers.map((barber) => (
          <li key={barber.id} className="rounded-lg border border-slate-200 p-4">
            {barber.name}
          </li>
        ))}
      </ul>
    </section>
  )
}