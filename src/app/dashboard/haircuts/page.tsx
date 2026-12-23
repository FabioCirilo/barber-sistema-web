'use client'
import { LimitAlert } from '@/components/haircuts/LimitAlert'
import { useHaircutLimit } from '@/hooks/useHaircutLimit'
import { Button, Flex, Heading, Icon, Switch, Text } from '@chakra-ui/react'
import Link from 'next/link'
import { IoMdPricetag } from 'react-icons/io'

export default function Haircuts() {
  const { loading, canCreate } = useHaircutLimit()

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
          id="haircuts-active"
          alignSelf={{ base: 'flex-start', sm: 'center' }}
          colorPalette="green"
          size="lg"
          defaultChecked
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

      <Link
        href="/dashboard/haircuts/1234"
        style={{ width: '100%', textDecoration: 'none', marginBottom: 10 }}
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
              Corte Completo
            </Text>
          </Flex>

          <Text
            color="brand.500"
            fontWeight="bold"
            fontSize={{ base: 'md', md: 'lg' }}
            flexShrink="0"
          >
            5000 AOA
          </Text>
        </Flex>
      </Link>
      <Link
        href="/dashboard/haircuts/1234"
        style={{ width: '100%', textDecoration: 'none', marginBottom: 10 }}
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
              Corte Frances
            </Text>
          </Flex>

          <Text
            color="brand.500"
            fontWeight="bold"
            fontSize={{ base: 'md', md: 'lg' }}
            flexShrink="0"
          >
            2000 AOA
          </Text>
        </Flex>
      </Link>
    </Flex>
  )
}
