import { Suspense, type ReactNode } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

async function GuestCheck({ children }: { children: ReactNode }) {
  const cookieStore = await cookies()
  const token = cookieStore.get('@barber.token')?.value

  if (token) {
    redirect('/dashboard')
  }

  return <>{children}</>
}

export default function GuestLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <GuestCheck>{children}</GuestCheck>
    </Suspense>
  )
}