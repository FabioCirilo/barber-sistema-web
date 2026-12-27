'use client'

import { useEffect, useState } from 'react'
import { api } from '@/services/apiClient'
import {
  Box,
  Button,
  Field,
  Flex,
  Heading,
  Input,
  NativeSelect,
  Stack,
  Text
} from '@chakra-ui/react'
import Link from 'next/link'
import { BiArrowBack } from 'react-icons/bi'
import axios from 'axios'
import { useRouter } from 'next/navigation'

interface HaircutProps {
  id: string
  name: string
  price: number
}

export default function NewClient() {
  const [haircuts, setHaircuts] = useState<HaircutProps[]>([])
  const [loadingHaircuts, setLoadingHaircuts] = useState(true)
  const [customer, setCustomer] = useState('')
  const [service, setService] = useState('')
  const [error, setError] = useState('')

  const router = useRouter()

  useEffect(() => {
    api
      .get<HaircutProps[]>('/haircuts', { params: { status: true } })
      .then(resp => setHaircuts(resp.data))
      .catch(err => {
        if (axios.isAxiosError(err)) {
          console.log(err.response?.data)
        }
      })
      .finally(() => setLoadingHaircuts(false))
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (customer.trim() === '' || service === '') {
      setError('Preencha o nome do cliente e escolha o serviço.')
      return
    }

    setError('')
    // aqui entra a chamada à API para criar o agendamento
    try {
      await api.post('/schedules', {
        customer: customer,
        haircut_id: service
      })

      router.push('/dashboard')
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.log(err.response?.data)
      }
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
        <Link href="/dashboard">
          <Button
            variant="outline"
            color="gray.300"
            borderColor="whiteAlpha.300"
            rounded="xl"
            w={{ base: 'full', sm: 'auto' }}
            _hover={{ bg: 'whiteAlpha.100', color: 'white' }}
          >
            <BiArrowBack />
            Voltar
          </Button>
        </Link>
        <Heading fontSize={{ base: '2xl', sm: '3xl' }} color="brand.500">
          Agendar cortes
        </Heading>
      </Flex>

      <Box
        w="full"
        maxW="2xl"
        bg="bg.panel"
        borderWidth="1px"
        borderColor="whiteAlpha.200"
        rounded="2xl"
        p={{ base: '5', md: '8' }}
        shadow="xl"
      >
        <form onSubmit={handleSubmit}>
          <Stack gap="6">
            <Field.Root required>
              <Field.Label color="gray.300">Nome do cliente</Field.Label>
              <Input
                value={customer}
                onChange={e => setCustomer(e.target.value)}
                placeholder="Digite o nome do cliente"
                size="lg"
                bg="bg.subtle"
                borderColor="whiteAlpha.300"
                color="white"
                _placeholder={{ color: 'gray.500' }}
                _focusVisible={{ borderColor: 'brand.500', boxShadow: 'none' }}
              />
            </Field.Root>

            <Field.Root required>
              <Field.Label color="gray.300">Serviço</Field.Label>
              <NativeSelect.Root size="lg" disabled={loadingHaircuts}>
                <NativeSelect.Field
                  value={service}
                  onChange={e => setService(e.target.value)}
                  bg="bg.subtle"
                  borderColor="whiteAlpha.300"
                  color={service ? 'white' : 'gray.500'}
                  _focusVisible={{
                    borderColor: 'brand.500',
                    boxShadow: 'none'
                  }}
                  css={{
                    '& option': { background: '#0F2038', color: 'white' }
                  }}
                >
                  <option value="">
                    {loadingHaircuts
                      ? 'A carregar cortes...'
                      : 'Selecione o serviço'}
                  </option>
                  {haircuts.map(item => (
                    <option key={item.id} value={item.id}>
                      {item.name} - {Number(item.price).toLocaleString('pt-AO')}{' '}
                      Kz
                    </option>
                  ))}
                </NativeSelect.Field>
                <NativeSelect.Indicator color="gray.400" />
              </NativeSelect.Root>
            </Field.Root>

            {error && (
              <Text color="red.400" fontSize="sm">
                {error}
              </Text>
            )}

            <Flex
              direction={{ base: 'column-reverse', sm: 'row' }}
              gap="3"
              justify="flex-end"
              mt="2"
            >
              <Link href="/dashboard">
                <Button
                  variant="outline"
                  size="lg"
                  w={{ base: 'full', sm: 'auto' }}
                  color="gray.300"
                  borderColor="whiteAlpha.300"
                  _hover={{ bg: 'whiteAlpha.100', color: 'white' }}
                >
                  Cancelar
                </Button>
              </Link>
              <Button
                type="submit"
                size="lg"
                colorPalette="brand"
                fontWeight="semibold"
                w={{ base: 'full', sm: 'auto' }}
              >
                Agendar
              </Button>
            </Flex>
          </Stack>
        </form>
      </Box>
    </Flex>
  )
}
