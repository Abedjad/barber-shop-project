import { barbers } from './barbers.js'

export default function BarberList() {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-semibold">
        تعرّف على حلّاقينا
      </h2>

      <ul className="grid gap-5 sm:grid-cols-2">
        {barbers.map((barber) => (
          <li
            key={barber.id}
            className="rounded-lg border border-slate-200 p-3 text-center"
          >
            <img
              src={barber.image}
              alt={barber.name}
              className="aspect-[4/5] w-full rounded-lg object-cover object-top"
            />

            <h3 className="mt-3 text-xl font-bold text-amber-700">
              {barber.name}
            </h3>

            <p className="mt-3 rounded-lg bg-amber-50 px-3 py-3 text-base font-semibold text-amber-900">
              "{barber.description}"
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}