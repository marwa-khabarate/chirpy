import { useCallback, useEffect, useReducer } from 'react'
import type { ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { apiFetch, LOGOUT_EVENT, TOKEN_KEY } from '../api/client'
import type { User } from '../types'
import { AuthContext } from './AuthContext'
import type { AuthAction, AuthState } from './AuthContext'

interface AuthResponse {
  token: string
  user: User
}

function authReducer(_state: AuthState, action: AuthAction): AuthState {
  return action.type === 'login' ? { status: 'authed', user: action.user } : { status: 'anon' }
}

function initAuth(): AuthState {
  return localStorage.getItem(TOKEN_KEY) ? { status: 'loading' } : { status: 'anon' }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuth)
  const queryClient = useQueryClient()

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    queryClient.clear()
    dispatch({ type: 'logout' })
  }, [queryClient])

  useEffect(() => {
    window.addEventListener(LOGOUT_EVENT, logout)
    return () => window.removeEventListener(LOGOUT_EVENT, logout)
  }, [logout])

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) return

    const controller = new AbortController()

    async function restoreSession() {
      try {
        const response = await apiFetch('/auth/me', { signal: controller.signal })
        const user: User = await response.json()
        if (!controller.signal.aborted && localStorage.getItem(TOKEN_KEY) === token) {
          dispatch({ type: 'login', user })
        }
      } catch {
        if (!controller.signal.aborted && localStorage.getItem(TOKEN_KEY) === token) logout()
      }
    }

    void restoreSession()
    return () => controller.abort()
  }, [logout])

  async function authenticate(path: string, body: object) {
    const response = await apiFetch(path, {
      method: 'POST',
      body: JSON.stringify(body),
      authenticated: false,
    })
    const { token, user }: AuthResponse = await response.json()
    localStorage.setItem(TOKEN_KEY, token)
    queryClient.clear()
    dispatch({ type: 'login', user })
  }

  async function login(username: string, password: string) {
    await authenticate('/auth/login', { username, password })
  }

  async function register(username: string, password: string, displayName: string) {
    await authenticate('/auth/register', { username, password, displayName })
  }

  const user = state.status === 'authed' ? state.user : null

  return (
    <AuthContext.Provider value={{ status: state.status, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
