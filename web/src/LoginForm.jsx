import { useState } from 'react'

export default function LoginForm({ onLogin }) {
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const fields = new FormData(event.currentTarget)
    const success = onLogin(fields.get('email'), fields.get('password'))

    setError(success ? '' : 'تأكد من البريد وكلمة المرور التجريبية.')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid max-w-sm gap-4">
      <h2 className="text-xl font-semibold">تسجيل الدخول التجريبي</h2>

      <label className="grid gap-1">
        البريد الإلكتروني
        <input
          name="email"
          type="email"
          required
          className="rounded-lg border p-2"
        />
      </label>

      <label className="grid gap-1">
        كلمة المرور
        <input
          name="password"
          type="password"
          required
          className="rounded-lg border p-2"
        />
      </label>

      {error && <p role="alert" className="text-red-700">{error}</p>}

      <button type="submit" className="rounded-lg bg-amber-700 p-3 text-white">
        دخول
      </button>
    </form>
  )
}