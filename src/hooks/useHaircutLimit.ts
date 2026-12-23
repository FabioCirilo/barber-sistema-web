'use client'

import { useEffect, useState } from 'react'
import { api } from '@/services/apiClient'

const FREE_LIMIT = 4

export function useHaircutLimit() {
  const [loading, setLoading] = useState(true)
  const [canCreate, setCanCreate] = useState(false)

  useEffect(() => {
    Promise.all([api.get('/haircut/check'), api.get('/haircut/count')])
      .then(([check, count]) => {
        const isPremium = check.data?.subscriptions?.status === 'active'
        const total = Number(count.data)

        setCanCreate(isPremium || total < FREE_LIMIT)
      })
      .catch(() => {
        // em caso de erro, deixa a API decidir no momento do cadastro
        setCanCreate(true)
      })
      .finally(() => setLoading(false))
  }, [])

  return { loading, canCreate }
}
