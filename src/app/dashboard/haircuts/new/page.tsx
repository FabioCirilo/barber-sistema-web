'use client'

import { LimitAlert } from '@/components/haircuts/LimitAlert'
import { useHaircutLimit } from '@/hooks/useHaircutLimit'
import { api } from '@/services/apiClient'
import {
  Box,
  Button,
  Field,
  Flex,
  Heading,
  Input,
  InputGroup,
  Stack
} from '@chakra-ui/react'
import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { BiArrowBack } from 'react-icons/bi'

export default function New() {
  const router = useRouter()
  const { loading, canCreate } = useHaircutLimit()
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (name.trim() === '' || price.trim() === '') {
      return
    }

    try {
      await api.post('/haircuts', {
        name,
        price: Number(price)
      })

      router.push('/dashboard/haircuts')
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
        <Link href="/dashboard/haircuts">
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
          Cadastrar cortes
        </Heading>
      </Flex>

      {!loading && !canCreate ? (
        <Box w="full" maxW="2xl">
          <LimitAlert />
        </Box>
      ) : (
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
                <Field.Label color="gray.300">Nome do corte</Field.Label>
                <Input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Ex.: Corte completo"
                  size="lg"
                  bg="bg.subtle"
                  borderColor="whiteAlpha.300"
                  color="white"
                  _placeholder={{ color: 'gray.500' }}
                  _focusVisible={{
                    borderColor: 'brand.500',
                    boxShadow: 'none'
                  }}
                />
              </Field.Root>

              <Field.Root required>
                <Field.Label color="gray.300">Preço do corte</Field.Label>
                <InputGroup endElement={<Box color="gray.400">AOA</Box>}>
                  <Input
                    type="number"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    min="0"
                    placeholder="Ex.: 5000"
                    size="lg"
                    bg="bg.subtle"
                    borderColor="whiteAlpha.300"
                    color="white"
                    _placeholder={{ color: 'gray.500' }}
                    _focusVisible={{
                      borderColor: 'brand.500',
                      boxShadow: 'none'
                    }}
                  />
                </InputGroup>
              </Field.Root>

              <Flex
                direction={{ base: 'column-reverse', sm: 'row' }}
                gap="3"
                justify="flex-end"
                mt="2"
              >
                <Link href="/dashboard/haircuts">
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
                  Cadastrar
                </Button>
              </Flex>
            </Stack>
          </form>
        </Box>
      )}
    </Flex>
  )
}
