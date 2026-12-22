import { Button, Flex, Heading, Switch } from '@chakra-ui/react'
import Link from 'next/link'

export default function Haircuts() {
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

          <Link href="/dashboard/haircuts/new">
            <Button
              w={{ base: 'full', sm: 'auto' }}
              colorPalette="brand"
              fontWeight="semibold"
              rounded="xl"
            >
              Cadastrar novo
            </Button>
          </Link>
        </Flex>

        <Switch.Root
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
    </Flex>
  )
}
