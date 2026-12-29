'use client'

import { useEffect, useState } from 'react'
import { api } from '@/services/apiClient'
import { Button, Flex, Heading, Icon, Spinner, Text } from '@chakra-ui/react'
import Link from 'next/link'
import { IoMdPerson } from 'react-icons/io'
import axios from 'axios'
import { Modal } from '@/components/modal'

interface SchedulesProps {
  id: string
  customer: string
  haircut: {
    name: string
    price: number
    status: boolean
  }
}

export default function Dashboard() {
  const [schedules, setSchedules] = useState<SchedulesProps[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<SchedulesProps | null>(null)
  const [finishing, setFinishing] = useState(false)
  const [modalError, setModalError] = useState('')

  useEffect(() => {
    api
      .get<SchedulesProps[]>('/schedules')
      .then(resp => setSchedules(resp.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false))
  }, [])

  function handleClose() {
    setSelected(null)
    setModalError('')
  }

  async function handleFinish() {
    if (!selected) return

    setFinishing(true)
    setModalError('')

    try {
      await api.delete('/schedules', { params: { schedule_id: selected.id } })

      setSchedules(prev => prev.filter(s => s.id !== selected.id))
      handleClose()
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setModalError(
          err.response?.data?.error ?? 'Erro ao finalizar o agendamento.'
        )
      }
    } finally {
      setFinishing(false)
    }
  }

  return (
    <Flex direction="column" alignItems="flex-start" w="full">
      <Flex
        direction={{ base: 'column', sm: 'row' }}
        alignItems={{ base: 'stretch', sm: 'center' }}
        gap="4"
        minW="0"
        mb="8"
      >
        <Heading fontSize={{ base: '2xl', sm: '3xl' }} color="brand.500">
          Agendas
        </Heading>
        <Link href="/dashboard/new">
          <Button
            colorPalette="brand"
            fontWeight="semibold"
            rounded="xl"
            w={{ base: 'full', sm: 'auto' }}
          >
            Agendar corte
          </Button>
        </Link>
      </Flex>

      {loading ? (
        <Flex w="full" justify="center" py="10">
          <Spinner color="brand.500" size="lg" />
        </Flex>
      ) : schedules.length === 0 ? (
        <Text color="gray.400" py="6">
          Ainda não tens agendamentos.
        </Text>
      ) : (
        <Flex direction="column" gap="3" w="full">
          {schedules.map(item => (
            <Flex
              key={item.id}
              onClick={() => setSelected(item)}
              w="full"
              direction={{ base: 'column', md: 'row' }}
              align={{ base: 'stretch', md: 'center' }}
              justify="space-between"
              gap={{ base: '3', md: '4' }}
              bg="bg.panel"
              borderWidth="1px"
              borderColor="whiteAlpha.200"
              rounded="2xl"
              px={{ base: '4', md: '6' }}
              py={{ base: '4', md: '5' }}
              cursor="pointer"
              transition="all 0.2s"
              _hover={{
                borderColor: 'brand.500',
                bg: 'bg.muted',
                transform: 'translateY(-2px)'
              }}
            >
              <Flex align="center" gap="3" minW="0" flex="1">
                <Flex
                  align="center"
                  justify="center"
                  boxSize="12"
                  flexShrink="0"
                  rounded="full"
                  bg="whiteAlpha.100"
                >
                  <Icon boxSize="6" color="brand.500">
                    <IoMdPerson />
                  </Icon>
                </Flex>
                <Text color="white" fontWeight="semibold" truncate>
                  {item.customer}
                </Text>
              </Flex>

              <Flex
                align="center"
                justify="space-between"
                gap="4"
                flex={{ md: '1' }}
              >
                <Text color="gray.300" truncate>
                  {item.haircut?.name}
                </Text>
                <Text
                  color="brand.500"
                  fontWeight="bold"
                  fontSize={{ base: 'md', md: 'lg' }}
                  flexShrink="0"
                >
                  {Number(item.haircut?.price).toLocaleString('pt-AO')} Kz
                </Text>
              </Flex>
            </Flex>
          ))}
        </Flex>
      )}

      <Modal
        open={!!selected}
        onClose={handleClose}
        schedule={selected}
        onFinish={handleFinish}
        loading={finishing}
        error={modalError}
      />
    </Flex>
  )
}
