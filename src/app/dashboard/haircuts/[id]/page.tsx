'use client'

import { useContext, useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import axios from 'axios'
import {
  Box,
  Button,
  Field,
  Flex,
  Heading,
  Icon,
  Input,
  InputGroup,
  Spinner,
  Stack,
  Switch,
  Text
} from '@chakra-ui/react'
import { BiArrowBack } from 'react-icons/bi'
import { api } from '@/services/apiClient'
import { AuthContext } from '@/context/AuthContext'
import { FiLock } from 'react-icons/fi'

interface HaircutProps {
  id: string
  name: string
  price: number
  status: boolean
}

export default function EditHaircut() {
  const { user } = useContext(AuthContext)
  const isPremium = user?.subscriptions?.status === 'active'

  const { id } = useParams<{ id: string }>()
  const router = useRouter()

  const [haircut, setHaircut] = useState<HaircutProps>()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const [name, setName] = useState<string>()
  const [price, setPrice] = useState<string>()
  const [active, setActive] = useState<boolean>()

  useEffect(() => {
    api
      .get<HaircutProps>('/haircut/detail', { params: { haircut_id: id } })
      .then(resp => setHaircut(resp.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false))
  }, [id])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!haircut) return

    const nameValue = (name ?? haircut.name).trim()
    const priceValue = price ?? String(haircut.price)

    if (nameValue === '' || priceValue.trim() === '') {
      setError('Preencha o nome e o preço do corte.')
      return
    }

    setSaving(true)
    setError('')

    try {
      await api.put('/haircut', {
        haircut_id: id,
        name: nameValue,
        price: Number(priceValue),
        status: active ?? haircut.status
      })

      router.push('/dashboard/haircuts')
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.error ?? 'Erro ao guardar o corte.')
      }
      setSaving(false)
    }
  }

  return (
    <Flex direction="column" alignItems="flex-start" w="full">
      <Flex
        direction={{ base: 'column', sm: 'row' }}
        alignItems={{ base: 'stretch', sm: 'center' }}
        gap="4"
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
          Editar corte
        </Heading>
      </Flex>

      {!user || loading ? (
        <Spinner color="brand.500" size="lg" />
      ) : !isPremium ? (
        <Flex
          w="full"
          maxW="2xl"
          direction={{ base: 'column', sm: 'row' }}
          align={{ base: 'stretch', sm: 'center' }}
          justify="space-between"
          gap="4"
          bg="whiteAlpha.50"
          borderWidth="1px"
          borderColor="brand.500"
          rounded="2xl"
          px={{ base: '4', md: '6' }}
          py="4"
        >
          <Flex align="center" gap="3">
            <Icon boxSize="6" color="brand.500" flexShrink="0">
              <FiLock />
            </Icon>
            <Text color="gray.200" fontSize={{ base: 'sm', md: 'md' }}>
              A edição de cortes é exclusiva do plano Premium. Atualize para
              editar.
            </Text>
          </Flex>

          <Link href="/planos">
            <Button
              colorPalette="brand"
              fontWeight="semibold"
              rounded="xl"
              w={{ base: 'full', sm: 'auto' }}
            >
              Atualizar para Premium
            </Button>
          </Link>
        </Flex>
      ) : !haircut ? (
        <Text color="gray.400">Corte não encontrado.</Text>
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
                  value={name ?? haircut.name}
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
                <InputGroup endElement={<Box color="gray.400">Kz</Box>}>
                  <Input
                    type="number"
                    min="0"
                    value={price ?? String(haircut.price)}
                    onChange={e => setPrice(e.target.value)}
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

              <Switch.Root
                colorPalette="green"
                size="lg"
                checked={active ?? haircut.status}
                onCheckedChange={e => setActive(e.checked)}
              >
                <Switch.HiddenInput />
                <Switch.Control />
                <Switch.Label color="gray.300" fontWeight="medium">
                  Corte activo
                </Switch.Label>
              </Switch.Root>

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
                  loading={saving}
                  colorPalette="brand"
                  fontWeight="semibold"
                  w={{ base: 'full', sm: 'auto' }}
                >
                  Guardar alterações
                </Button>
              </Flex>
            </Stack>
          </form>
        </Box>
      )}
    </Flex>
  )
}
