import BarberList from './BarberList.jsx'
import BookingForm from './BookingForm.jsx'
import BookingList from './BookingList.jsx'
import LoginForm from './LoginForm.jsx'
import { useAuth } from './useAuth.js'

export default function App() {
  const { user, logIn, logOut } = useAuth()

  return (
    <main lang="ar" dir="rtl" className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-4xl font-bold text-amber-700">صالون حلاقة</h1>

      {user ? (
        <>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p>الدخول التجريبي كـ{user.role === 'barber' ? 'حلّاق' : 'زبون'}</p>
            <button
              type="button"
              onClick={logOut}
              className="rounded-lg border px-3 py-2"
            >
              تسجيل الخروج
            </button>
          </div>

          {user.role === 'customer' && (
            <>
              <p className="mt-2 text-slate-600">احجز موعد حلاقتك بسهولة.</p>
              <BarberList />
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