'use client'

import { AuthContext } from '@/context/AuthContext'
import {
  Box,
  Button,
  Field,
  Flex,
  Heading,
  Input,
  Stack,
  Text
} from '@chakra-ui/react'
import Image from 'next/image'
import Link from 'next/link'
import { useContext, useState } from 'react'

export default function Signup() {
  const { signUp } = useContext(AuthContext)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (name === '' && email === '' && password === '') {
      return
    }

    await signUp({
      name,
      email,
      password
    })
  }

  return (
    <Flex minH="100vh" align="center" justify="center" px="4" bg="bg">
      <Box
        w="full"
        maxW="420px"
        bg="bg.panel"
        borderWidth="1px"
        borderColor="whiteAlpha.200"
        rounded="2xl"
        p={{ base: '6', md: '10' }}
        shadow="xl"
      >
        <Stack align="center" gap="2" mb="8">
          <Image
            src="/image/icon-barber.svg"
            alt="Logo da Barber"
            width={80}
            height={80}
            priority
          />
          <Heading size="2xl" letterSpacing="wider" color="white">
            BARBER
          </Heading>
          <Text color="gray.400" fontSize="sm">
            Cadastre a sua barbearia e organize os seus agendamentos
          </Text>
        </Stack>

        <form onSubmit={handleSubmit}>
          <Stack gap="5">
            <Field.Root required>
              <Field.Label color="gray.300">Nome da Barbearia</Field.Label>
              <Input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Digite o nome da barbearia"
                size="lg"
                bg="bg.subtle"
                borderColor="whiteAlpha.300"
                color="white"
                _placeholder={{ color: 'gray.500' }}
                _focusVisible={{ borderColor: 'brand.500', boxShadow: 'none' }}
              />
            </Field.Root>

            <Field.Root required>
              <Field.Label color="gray.300">Email</Field.Label>
              <Input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Digite o seu email"
                size="lg"
                bg="bg.subtle"
                borderColor="whiteAlpha.300"
                color="white"
                _placeholder={{ color: 'gray.500' }}
                _focusVisible={{ borderColor: 'brand.500', boxShadow: 'none' }}
              />
            </Field.Root>

            <Field.Root required>
              <Field.Label color="gray.300">Senha</Field.Label>
              <Input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Digite a sua senha"
                size="lg"
                bg="bg.subtle"
                borderColor="whiteAlpha.300"
                color="white"
                _placeholder={{ color: 'gray.500' }}
                _focusVisible={{ borderColor: 'brand.500', boxShadow: 'none' }}
              />
            </Field.Root>

            <Button
              type="submit"
              size="lg"
              colorPalette="brand"
              fontWeight="semibold"
              mt="2"
            >
              Cadastrar
            </Button>
          </Stack>
        </form>

        <Text mt="6" textAlign="center" color="gray.400" fontSize="sm">
          Já possui uma conta?{' '}
          <Link href="/login" style={{ color: '#F5B301', fontWeight: 600 }}>
            Entrar
          </Link>
        </Text>
      </Box>
    </Flex>
  )
}
