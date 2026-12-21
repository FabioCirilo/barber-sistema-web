'use client'
import { AuthContext } from '@/context/AuthContext'
import { Box, Button, Flex, Heading, Input, Text } from '@chakra-ui/react'
import Link from 'next/link'
import { useContext } from 'react'

export default function Profile() {
  const { logout } = useContext(AuthContext)

  async function handleLogout() {
    await logout()
  }

  return (
    <Flex direction="column" alignItems="flex-start">
      <Flex
        w="100%"
        direction="row"
        alignItems="center"
        justifyContent="flex-start"
      >
        <Heading fontSize="3xl" color="brand.500" mb={8}>
          Minha conta
        </Heading>
      </Flex>

      <Flex
        direction="column"
        w="full"
        maxW="2xl"
        gap="6"
        bg="bg.panel"
        borderWidth="1px"
        borderColor="whiteAlpha.200"
        rounded="2xl"
        p={{ base: '5', md: '8' }}
        shadow="xl"
      >
        <Flex direction="column" gap="2">
          <Text fontSize="sm" fontWeight="medium" color="gray.300">
            Nome da Barbearia:
          </Text>
          <Input
            placeholder="Nome da sua barbearia"
            size="lg"
            bg="bg.subtle"
            borderColor="whiteAlpha.300"
            color="white"
            _placeholder={{ color: 'gray.500' }}
            _focusVisible={{ borderColor: 'brand.500', boxShadow: 'none' }}
          />
        </Flex>

        <Flex direction="column" gap="2">
          <Text fontSize="sm" fontWeight="medium" color="gray.300">
            Endereço:
          </Text>
          <Input
            placeholder="Endereço da barbearia"
            size="lg"
            bg="bg.subtle"
            borderColor="whiteAlpha.300"
            color="white"
            _placeholder={{ color: 'gray.500' }}
            _focusVisible={{ borderColor: 'brand.500', boxShadow: 'none' }}
          />
        </Flex>

        <Flex direction="column" gap="2">
          <Text fontSize="sm" fontWeight="medium" color="gray.300">
            Plano actual:
          </Text>
          <Flex
            align="center"
            justify="space-between"
            gap="3"
            bg="bg.subtle"
            borderWidth="1px"
            borderColor="whiteAlpha.200"
            rounded="xl"
            px="4"
            py="3"
          >
            <Text color="white" fontWeight="semibold">
              Plano gratis
            </Text>
            <Link href="/planos">
              <Box
                px="3"
                py="1.5"
                rounded="lg"
                fontSize="sm"
                fontWeight="semibold"
                color="brand.500"
                borderWidth="1px"
                borderColor="brand.500"
                transition="all 0.2s"
                _hover={{ bg: 'brand.500', color: 'brand.900' }}
              >
                Mudar plano
              </Box>
            </Link>
          </Flex>
        </Flex>

        <Flex direction="column" gap="3" mt="2">
          <Button size="lg" colorPalette="brand" fontWeight="semibold" w="full">
            Salvar
          </Button>
          <Button
            size="lg"
            variant="outline"
            w="full"
            color="red.400"
            borderColor="red.400"
            _hover={{ bg: 'red.500', color: 'white', borderColor: 'red.500' }}
            onClick={handleLogout}
          >
            Sair da conta
          </Button>
        </Flex>
      </Flex>
    </Flex>
  )
}
