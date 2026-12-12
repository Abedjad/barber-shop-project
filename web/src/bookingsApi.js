export async function createBooking(booking) {
    const url = import.meta.env.VITE_BOOKINGS_URL

    if (!url) {
        throw new Error('رابط خدمة الحجوزات غير مضاف.')
    }

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking),
    })

    if (!response.ok) {
        throw new Error('تعذّر حفظ الحجز.')
    }

    return response.json()
}


export async function listBookings() {
    const url = import.meta.env.VITE_BOOKINGS_URL

    if (!url) {
        throw new Error('رابط خدمة الحجوزات غير مضاف.')
    }

    const response = await fetch(url)

    if (!response.ok) {
        throw new Error('تعذّر تحميل الحجوزات.')
    }

    return response.json()
}

export async function deleteBooking(id) {
  const url = import.meta.env.VITE_BOOKINGS_URL

  if (!url) {
    throw new Error('رابط خدمة الحجوزات غير مضاف.')
  }

  const bookingUrl = `${url.replace(/\/+$/, '')}/${encodeURIComponent(id)}`
  const response = await fetch(bookingUrl, { method: 'DELETE' })

  if (!response.ok) {
    throw new Error('تعذّر إلغاء الحجز.')
  }
}


