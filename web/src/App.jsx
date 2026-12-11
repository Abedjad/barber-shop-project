import BarberList from './BarberList.jsx'
import BookingForm from './BookingForm.jsx'
import BookingList from "./BookingList.jsx";


export default function App() {
  return (
    <main lang="ar" dir="rtl" className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-4xl font-bold text-amber-700">صالون حلاقة 
</h1>
      <p className="mt-3">احجز موعد حلاقتك بسهولة.</p>

      <BarberList/>
      <BookingForm />
      <BookingList />


    </main>
  )
}

