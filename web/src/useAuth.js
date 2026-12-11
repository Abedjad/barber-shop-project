import { useState } from 'react'

const sessionKey = 'old-barber-shop.demo-session'
const demoPassword = 'demo123'

const demoUsers = [
  { email: 'customer@example.com', role: 'customer' },
  { email: 'barber@example.com', role: 'barber', barberId: '1' },
]

export function useAuth() {
  const [user, setUser] = useState(() => {
    const savedEmail = localStorage.getItem(sessionKey)
    return demoUsers.find((account) => account.email === savedEmail) ?? null
  })

  function logIn(email, password) {
    const account = demoUsers.find(
      (item) => item.email === email.trim().toLowerCase(),
    )

    if (!account || password !== demoPassword) return false

    localStorage.setItem(sessionKey, account.email)
    setUser(account)
    return true
  }

  function logOut() {
    localStorage.removeItem(sessionKey)
    setUser(null)
  }

  return { user, logIn, logOut }
}