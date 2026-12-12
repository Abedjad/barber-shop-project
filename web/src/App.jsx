import BarberList from './BarberList.jsx'
import BookingForm from './BookingForm.jsx'
import BookingList from './BookingList.jsx'
import LoginForm from './LoginForm.jsx'
import { useAuth } from './useAuth.js'

export default function App() {
  const { user, logIn, logOut } = useAuth()

  return (
    <main lang="ar" dir="rtl" className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-4xl font-bold text-amber-700">صالون أبو تدريجة حلاقة بتجيب نتيجة </h1>

      {user ? (
        <>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
<span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
  <span>👤</span>
  {user.role === 'barber' ? 'حلّاق' : 'زبون'}
</span>            <button
              type="button"
              onClick={logOut}
className="rounded-lg bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 transition-colors"            >
              تسجيل الخروج
            </button>
          </div>

          {user.role === 'customer' && (
            <>
<p className="mt-2 text-slate-600 text-center">
  احجز موعد حلاقتك بسهولة.
</p>              <BarberList />
              <BookingForm />
            </>
          )}

          {user.role === 'barber' && (
            <BookingList barberId={user.barberId} />
          )}
        </>
      ) : (
        <LoginForm onLogin={logIn} />
      )}
    </main>
  )
}