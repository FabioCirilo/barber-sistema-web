'use client'

import { useState, type ReactNode } from 'react'
import {
  Box,
  CloseButton,
  Drawer,
  Flex,
  Icon,
  IconButton,
  Portal,
  Text
} from '@chakra-ui/react'
import type { IconType } from 'react-icons'
import { FiClipboard, FiMenu, FiScissors, FiSettings } from 'react-icons/fi'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

interface LinkItemProps {
  name: string
  icon: IconType
  route: string
}

const LinkItems: LinkItemProps[] = [
  { name: 'Agenda', icon: FiScissors, route: '/dashboard' },
  { name: 'Cortes', icon: FiClipboard, route: '/dashboard/haircuts' },
  { name: 'Minha conta', icon: FiSettings, route: '/dashboard/profile' }
]

const SIDEBAR_WIDTH = '60'

function NavItem({
  icon: IconComp,
  route,
  children,
  active,
  onNavigate
}: {
  icon: IconType
  route: string
  children: ReactNode
  active: boolean
  onNavigate?: () => void
}) {
  return (
    <Link href={route} onClick={onNavigate} style={{ textDecoration: 'none' }}>
      <Flex
        align="center"
        gap="3"
        px="4"
        py="3"
        rounded="xl"
        fontWeight="medium"
        transition="all 0.2s"
        bg={active ? 'brand.500' : 'transparent'}
        color={active ? 'brand.900' : 'gray.300'}
        _hover={{
          bg: active ? 'brand.500' : 'whiteAlpha.100',
          color: active ? 'brand.900' : 'white'
        }}
      >
        <Icon boxSize="5">
          <IconComp />
        </Icon>
        {children}
      </Flex>
    </Link>
  )
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname()

  const activeRoute = LinkItems.filter(
    l => pathname === l.route || pathname.startsWith(`${l.route}/`)
  ).sort((a, b) => b.route.length - a.route.length)[0]?.route

  return (
    <Flex direction="column" h="full" p="4">
      <Flex align="center" justify="space-between" mb="8">
        <Link href="/dashboard" onClick={onClose}>
          <Flex align="center" gap="3">
            <Image
              src="/image/icon-barber.svg"
              alt="Logo da barbearia"
              width={44}
              height={44}
            />
            <Text
              fontSize="xl"
              fontWeight="bold"
              letterSpacing="wider"
              color="white"
            >
              BARBER
            </Text>
          </Flex>
        </Link>
        {onClose && <CloseButton color="gray.300" onClick={onClose} />}
      </Flex>

      <Flex direction="column" gap="1" flex="1">
        {LinkItems.map(link => (
          <NavItem
            key={link.name}
            icon={link.icon}
            route={link.route}
            active={link.route === activeRoute}
            onNavigate={onClose}
          >
            {link.name}
          </NavItem>
        ))}
      </Flex>
    </Flex>
  )
}

export function Sidebar({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [desktopOpen, setDesktopOpen] = useState(true)

  return (
    <Box minH="100vh" bg="bg">
      {/* Desktop: barra lateral que abre e fecha */}
      <Box
        display={{ base: 'none', md: 'block' }}
        pos="fixed"
        top="0"
        left="0"
        w={SIDEBAR_WIDTH}
        h="full"
        bg="bg.panel"
        borderRightWidth="1px"
        borderColor="whiteAlpha.200"
        transform={desktopOpen ? 'translateX(0)' : 'translateX(-100%)'}
        transition="transform 0.25s ease"
        zIndex="10"
      >
        <SidebarContent />
      </Box>

      {/* Mobile: gaveta */}
      <Drawer.Root
        open={mobileOpen}
        onOpenChange={e => setMobileOpen(e.open)}
        placement="start"
      >
        <Portal>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content bg="bg.panel" maxW="64">
              <SidebarContent onClose={() => setMobileOpen(false)} />
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
      </Drawer.Root>

      {/* Conteúdo + barra superior */}
      <Box
        ml={{ base: '0', md: desktopOpen ? SIDEBAR_WIDTH : '0' }}
        transition="margin 0.25s ease"
      >
        <Flex
          align="center"
          gap="3"
          px="4"
          h="14"
          bg="bg.panel"
          borderBottomWidth="1px"
          borderColor="whiteAlpha.200"
        >
          <IconButton
            aria-label="Abrir ou fechar o menu"
            variant="ghost"
            color="white"
            display={{ base: 'inline-flex', md: 'none' }}
            onClick={() => setMobileOpen(true)}
          >
            <FiMenu />
          </IconButton>

          <IconButton
            aria-label="Abrir ou fechar o menu"
            variant="ghost"
            color="white"
            display={{ base: 'none', md: 'inline-flex' }}
            onClick={() => setDesktopOpen(v => !v)}
          >
            <FiMenu />
          </IconButton>

          <Text fontWeight="bold" letterSpacing="wider" color="white">
            BARBER
          </Text>
        </Flex>

        <Box p={{ base: '4', md: '8' }}>{children}</Box>
      </Box>
    </Box>
  )
}
