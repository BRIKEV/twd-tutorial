import { useState } from 'react'

// Stands in for the SDK of an external login provider, like Auth0 or Clerk. In a real app this file
// is a package in node_modules, and the login page is on another domain.

export type AcmeUser = {
  name: string
  email: string
  role: 'admin' | 'member'
}

export type AcmeAuth = {
  user: AcmeUser | null
  loginWithRedirect: () => void
  logout: () => void
}

const SESSION_KEY = 'acme-session'

const readSession = (): AcmeUser | null => JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null')

export function useAcmeAuth(): AcmeAuth {
  const [user] = useState(readSession)
  return {
    user,
    loginWithRedirect: () => window.location.assign('/acme-login.html'),
    logout: () => {
      localStorage.removeItem(SESSION_KEY)
      window.location.assign('/account')
    },
  }
}
