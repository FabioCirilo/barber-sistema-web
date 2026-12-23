'use client'

import { LimitAlert } from '@/components/haircuts/LimitAlert'
import { useHaircutLimit } from '@/hooks/useHaircutLimit'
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
import Link from 'next/link'
import { BiArrowBack } from 'react-icons/bi'

export default function New() {
  const { loading, canCreate } = useHaircutLimit()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // aqui entra a chamada à API para cadastrar o corte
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
