import { Button, Flex, Heading, Switch } from '@chakra-ui/react'
import Link from 'next/link'

export default function Haircuts() {
  return (
    <Flex direction="column" alignItems="flex-start">
      <Flex
        w="100%"
        direction={{ base: 'column', sm: 'row' }}
        alignItems={{ base: 'flex-start', sm: 'center' }}
        justifyContent="space-between"
        gap="4"
        mb="8"
      >
        <Flex align="center" gap="4" wrap="wrap">
          <Heading fontSize="3xl" color="brand.500">
            Modelos de cortes
          </Heading>

          <Link href="/dashboard/haircuts/new">
            <Button colorPalette="brand" fontWeight="semibold" rounded="xl">
              Cadastrar novo
            </Button>
          </Link>
        </Flex>

        <Switch.Root colorPalette="green" size="lg" defaultChecked>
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
