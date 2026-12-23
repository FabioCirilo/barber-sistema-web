import { Button, Flex, Icon, Text } from '@chakra-ui/react'
import Link from 'next/link'
import { FiAlertTriangle } from 'react-icons/fi'

export function LimitAlert() {
  return (
    <Flex
      w="full"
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
          <FiAlertTriangle />
        </Icon>
        <Text color="gray.200" fontSize={{ base: 'sm', md: 'md' }}>
          Você atingiu o limite de cortes grátis, atualize para o Premium.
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
  )
}
