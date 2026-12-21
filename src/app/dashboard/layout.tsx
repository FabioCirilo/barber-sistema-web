import { Suspense, type ReactNode } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { Sidebar } from '@/components/sidebar'

async function AuthCheck({ children }: { children: ReactNode }) {
  const cookieStore = await cookies()
  const token = cookieStore.get('@barber.token')?.value

  if (!token) {
    redirect('/login')
  }

  return <>{children}</>
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AuthCheck>
        <Sidebar>{children}</Sidebar>
      </AuthCheck>
    </Suspense>
  )
}
