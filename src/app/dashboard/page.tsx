import { Button, Flex, Heading, Text } from '@chakra-ui/react'
import Link from 'next/link'

export default function Dashboard() {
  return (
    <Flex>
      <Flex
        direction={{ base: 'column', sm: 'row' }}
        alignItems={{ base: 'stretch', sm: 'center' }}
        gap="4"
        minW="0"
      >
        <Heading fontSize={{ base: '2xl', sm: '3xl' }} color="brand.500">
          Modelos de cortes
        </Heading>
      </Flex>
    </Flex>
  )
}
