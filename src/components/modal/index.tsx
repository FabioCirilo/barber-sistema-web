'use client'

import {
  Button,
  CloseButton,
  Dialog,
  Flex,
  Icon,
  Portal,
  Text
} from '@chakra-ui/react'
import { IoMdPerson, IoMdPricetag } from 'react-icons/io'

export interface SchedulesProps {
  id: string
  customer: string
  haircut: {
    name: string
    price: number
    status: boolean
  }
}

interface ModalProps {
  open: boolean
  onClose: () => void
  schedule: SchedulesProps | null
  onFinish: () => void
  loading?: boolean
  error?: string
}

function DetailRow({
  icon,
  label,
  children
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <Flex
      align="center"
      gap="3"
      bg="bg.subtle"
      borderWidth="1px"
      borderColor="whiteAlpha.200"
      rounded="xl"
      px="4"
      py="3"
    >
      <Flex
        align="center"
        justify="center"
        boxSize="10"
        flexShrink="0"
        rounded="full"
        bg="whiteAlpha.100"
      >
        <Icon boxSize="5" color="brand.500">
          {icon}
        </Icon>
      </Flex>
      <Flex direction="column" minW="0">
        <Text fontSize="xs" color="gray.400">
          {label}
        </Text>
        <Text color="white" fontWeight="semibold" truncate>
          {children}
        </Text>
      </Flex>
    </Flex>
  )
}

export function Modal({
  open,
  onClose,
  schedule,
  onFinish,
  loading = false,
  error
}: ModalProps) {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={e => {
        if (!e.open) onClose()
      }}
      placement="center"
      motionPreset="slide-in-bottom"
    >
      <Portal>
        <Dialog.Backdrop bg="blackAlpha.700" />
        <Dialog.Positioner px="4">
          <Dialog.Content
            bg="bg.panel"
            borderWidth="1px"
            borderColor="whiteAlpha.200"
            rounded="2xl"
            maxW="md"
            w="full"
          >
            <Dialog.Header>
              <Dialog.Title color="brand.500" fontSize="xl">
                Detalhes do agendamento
              </Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              {schedule && (
                <Flex direction="column" gap="3">
                  <DetailRow icon={<IoMdPerson />} label="Cliente">
                    {schedule.customer}
                  </DetailRow>

                  <DetailRow icon={<IoMdPricetag />} label="Serviço">
                    {schedule.haircut?.name}
                  </DetailRow>

                  <Flex align="center" justify="space-between" px="4" pt="2">
                    <Text color="gray.300">Preço</Text>
                    <Text color="brand.500" fontWeight="bold" fontSize="xl">
                      {Number(schedule.haircut?.price).toLocaleString('pt-AO')}{' '}
                      Kz
                    </Text>
                  </Flex>

                  {error && (
                    <Text color="red.400" fontSize="sm">
                      {error}
                    </Text>
                  )}
                </Flex>
              )}
            </Dialog.Body>

            <Dialog.Footer>
              <Flex
                w="full"
                direction={{ base: 'column-reverse', sm: 'row' }}
                gap="3"
                justify="flex-end"
              >
                <Button
                  variant="outline"
                  color="gray.300"
                  borderColor="whiteAlpha.300"
                  w={{ base: 'full', sm: 'auto' }}
                  _hover={{ bg: 'whiteAlpha.100', color: 'white' }}
                  onClick={onClose}
                >
                  Fechar
                </Button>
                <Button
                  colorPalette="brand"
                  fontWeight="semibold"
                  w={{ base: 'full', sm: 'auto' }}
                  loading={loading}
                  onClick={onFinish}
                >
                  Finalizar agendamento
                </Button>
              </Flex>
            </Dialog.Footer>

            <Dialog.CloseTrigger asChild>
              <CloseButton color="gray.300" size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}
