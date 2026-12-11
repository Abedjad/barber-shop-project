import { useState } from 'react'
import { createBooking } from './bookingsApi.js'

export function useBookings() {
  const [booking, setBooking] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')

  async function saveBooking(details) {
    setBooking(null)
    setError('')
    setIsSaving(true)

    try {
      const savedBooking = await createBooking(details)
      setBooking(savedBooking)
    } catch (error) {
      setError(error instanceof Error ? error.message : 'تعذّر حفظ الحجز.')
    } finally {
      setIsSaving(false)
    }
  }

  return { booking, isSaving, error, saveBooking }
}