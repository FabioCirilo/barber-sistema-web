'use client'
import { api } from '@/services/apiClient'
import { useRouter } from 'next/navigation'
import Router from 'next/router'
import { destroyCookie, parseCookies, setCookie } from 'nookies'
import { createContext, ReactNode, useEffect, useState } from 'react'

interface AuthContextData {
  user: UserProps
  isAuthenticated: boolean
  signIn: (credentials: SignInProps) => Promise<void>
  signUp: (credentials: SignUpProps) => Promise<void>
  logout: () => Promise<void>
}

interface UserProps {
  id: string
  name: string
  email: string
  endereco: string | null
  subscriptions?: SubscriptionsProps | null
}

interface SubscriptionsProps {
  id: string
  status: string
}

type AuthProviderProps = {
  children: ReactNode
}

interface SignInProps {
  email: string
  password: string
}

interface SignUpProps {
  name: string
  email: string
  password: string
}

export const AuthContext = createContext({} as AuthContextData)

export function signOut() {
  destroyCookie(null, '@barber.token', { path: '/' })
  Router.push('/login')
}

export function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter()

  const [user, setUser] = useState<UserProps>()
  const isAuthenticated = !!user // * Convertendo o user em booleano, ou seja, caso o user estiver vazio devolve false, o contrario devolve true

  useEffect(() => {
    const { '@barber.token': token } = parseCookies()

    if (token) {
      api
        .get('/me')
        .then(response => {
          const { id, name, email, endereco, subscriptions } = response.data
          setUser({
            id,
            name,
            email,
            endereco,
            subscriptions
          })
        })
        .catch(() => {
          signOut()
        })
    }
  }, [])

  async function signIn({ email, password }: SignInProps) {
    try {
      const resp = await api.post('/signin', {
        email,
        password
      })

      const { id, name, token, endereco, subscriptions } = resp.data

      setCookie(undefined, '@barber.token', token, {
        maxAge: 60 * 60 * 24 * 30, // Expira em 30  dias
        path: '/'
      })

      setUser({
        id,
        name,
        endereco,
        email,
        subscriptions
      })

      // * Informar que vamos utilizar o token no header da aplicacao
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`

      router.push('/dashboard')
    } catch (error) {
      console.log(error)
    }
  }

  async function signUp({ name, email, password }: SignUpProps) {
    try {
      const response = await api.post('/signup', {
        name,
        email,
        password
      })

      router.push('/login')
    } catch (error) {
      console.log('Erro ao cadastrar', error)
    }
  }

  async function logout() {
    try {
      destroyCookie(null, '@barber.token', { path: '/' })
      router.push('/login')
      setUser(null)
    } catch (error) {
      console.log('Erro ao sair', error)
    }
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, signIn, signUp, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}
