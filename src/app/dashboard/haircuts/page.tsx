'use client'
import { LimitAlert } from '@/components/haircuts/LimitAlert'
import { useHaircutLimit } from '@/hooks/useHaircutLimit'
import { api } from '@/services/apiClient'
import {
  Button,
  Flex,
  Heading,
  Icon,
  Spinner,
  Switch,
  Text
} from '@chakra-ui/react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { IoMdPricetag } from 'react-icons/io'

interface HaircutProps {
  id: string
  name: string
  price: number
  status: boolean
  userId: string
}

export default function Haircuts() {
  const { loading, canCreate } = useHaircutLimit()

  const [haircuts, setHaircuts] = useState<HaircutProps[]>([])
  const [active, setActive] = useState(true)
  const [loadingList, setLoadingList] = useState(true)

  useEffect(() => {
    api
      .get<HaircutProps[]>('/haircuts', { params: { status: active } })
      .then(resp => setHaircuts(resp.data))
      .catch(err => console.log(err))
      .finally(() => setLoadingList(false))
  }, [active])

  function handleActiveChange(checked: boolean) {
    setLoadingList(true)
    setActive(checked)
  }

  return (
    <Flex direction="column" alignItems="flex-start">
      <Flex
        w="100%"
        direction={{ base: 'column', sm: 'row' }}
        alignItems={{ base: 'stretch', sm: 'center' }}
        justifyContent="space-between"
        gap="4"
        mb="8"
      >
        <Flex
          direction={{ base: 'column', sm: 'row' }}
          alignItems={{ base: 'stretch', sm: 'center' }}
          gap="4"
          minW="0"
        >
          <Heading fontSize={{ base: '2xl', sm: '3xl' }} color="brand.500">
            Modelos de cortes
          </Heading>
          <Link href={canCreate ? '/dashboard/haircuts/new' : '/planos'}>
            <Button
              loading={loading}
              colorPalette="brand"
              fontWeight="semibold"
              rounded="xl"
              w={{ base: 'full', sm: 'auto' }}
            >
              {canCreate || loading ? 'Cadastrar novo' : 'Mudar de plano'}
            </Button>
          </Link>
        </Flex>

        <Switch.Root
          alignSelf={{ base: 'flex-start', sm: 'center' }}
          colorPalette="green"
          size="lg"
          checked={active}
          onCheckedChange={e => handleActiveChange(e.checked)}
        >
          <Switch.HiddenInput />
          <Switch.Control />
          <Switch.Label color="gray.300" fontWeight="medium">
            Activo
          </Switch.Label>
        </Switch.Root>
      </Flex>

      {!loading && !canCreate && (
        <Flex w="full" mb="6">
          <LimitAlert />
        </Flex>
      )}

      {loadingList ? (
        <Flex w="full" justify="center" py="10">
          <Spinner color="brand.500" size="lg" />
        </Flex>
      ) : haircuts.length === 0 ? (
        <Text color="gray.400" py="6">
          {active
            ? 'Ainda não tens modelos de cortes cadastrados.'
            : 'Não há modelos de cortes desativados.'}
        </Text>
      ) : (
        <Flex direction="column" gap="3" w="full">
          {haircuts.map(haircut => (
            <Link
              key={haircut.id}
              href={`/dashboard/haircuts/${haircut.id}`}
              style={{ width: '100%', textDecoration: 'none' }}
            >
              <Flex
                cursor="pointer"
                justifyContent="space-between"
                alignItems="center"
                direction="row"
                w="100%"
                gap="4"
                bg="bg.panel"
                borderWidth="1px"
                borderColor="whiteAlpha.200"
                rounded="2xl"
                px={{ base: '4', md: '6' }}
                py={{ base: '4', md: '5' }}
                transition="all 0.2s"
                _hover={{
                  borderColor: 'brand.500',
                  bg: 'bg.muted',
                  transform: 'translateY(-2px)'
                }}
              >
                <Flex align="center" gap="3" minW="0">
                  <Flex
                    align="center"
                    justify="center"
                    boxSize="12"
                    flexShrink="0"
                    rounded="xl"
                    bg="whiteAlpha.100"
                  >
                    <Icon boxSize="6" color="brand.500">
                      <IoMdPricetag />
                    </Icon>
                  </Flex>
                  <Text color="white" fontWeight="semibold" truncate>
                    {haircut.name}
                  </Text>
                </Flex>

                <Text
                  color="brand.500"
                  fontWeight="bold"
                  fontSize={{ base: 'md', md: 'lg' }}
                  flexShrink="0"
                >
                  Preço: {Number(haircut.price).toLocaleString('pt-AO')} Kz
                </Text>
              </Flex>
            </Link>
          ))}
        </Flex>
      )}
    </Flex>
  )
}
