import { Button, Flex, Heading, Icon, Text } from '@chakra-ui/react'
import Link from 'next/link'
import { IoMdPerson } from 'react-icons/io'

export default function Dashboard() {
  return (
    <Flex direction="column" alignItems="flex-start" w="full">
      <Flex
        direction={{ base: 'column', sm: 'row' }}
        alignItems={{ base: 'stretch', sm: 'center' }}
        gap="4"
        minW="0"
        mb="8"
      >
        <Heading fontSize={{ base: '2xl', sm: '3xl' }} color="brand.500">
          Agendas
        </Heading>
        <Link href="/dashboard/new">
          <Button
            colorPalette="brand"
            fontWeight="semibold"
            rounded="xl"
            w={{ base: 'full', sm: 'auto' }}
          >
            Agendar corte
          </Button>
        </Link>
      </Flex>

      <Flex direction="column" gap="3" w="full">
        <Flex
          w="full"
          direction={{ base: 'column', md: 'row' }}
          align={{ base: 'stretch', md: 'center' }}
          justify="space-between"
          gap={{ base: '3', md: '4' }}
          bg="bg.panel"
          borderWidth="1px"
          borderColor="whiteAlpha.200"
          rounded="2xl"
          px={{ base: '4', md: '6' }}
          py={{ base: '4', md: '5' }}
          cursor="pointer"
          transition="all 0.2s"
          _hover={{
            borderColor: 'brand.500',
            bg: 'bg.muted',
            transform: 'translateY(-2px)'
          }}
        >
          <Flex align="center" gap="3" minW="0" flex="1">
            <Flex
              align="center"
              justify="center"
              boxSize="12"
              flexShrink="0"
              rounded="full"
              bg="whiteAlpha.100"
            >
              <Icon boxSize="6" color="brand.500">
                <IoMdPerson />
              </Icon>
            </Flex>
            <Text color="white" fontWeight="semibold" truncate>
              Fabio Cirilo
            </Text>
          </Flex>

          <Flex
            align="center"
            justify="space-between"
            gap="4"
            flex={{ md: '1' }}
          >
            <Text color="gray.300" truncate>
              Corte completo
            </Text>
            <Text
              color="brand.500"
              fontWeight="bold"
              fontSize={{ base: 'md', md: 'lg' }}
              flexShrink="0"
            >
              3000 Kz
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  )
}
