import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'

const config = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: { value: 'var(--font-poppins), sans-serif' },
        body: { value: 'var(--font-poppins), sans-serif' }
      },
      colors: {
        brand: {
          50: { value: '#FEF9E7' },
          100: { value: '#FDF0C2' },
          500: { value: '#F5B301' },
          600: { value: '#D99B00' },
          700: { value: '#B45309' },
          900: { value: '#111827' }
        }
      }
    },
    semanticTokens: {
      colors: {
        brand: {
          solid: { value: '{colors.brand.500}' },
          contrast: { value: '{colors.brand.900}' },
          fg: { value: '{colors.brand.700}' },
          muted: { value: '{colors.brand.100}' },
          subtle: { value: '{colors.brand.50}' },
          emphasized: { value: '{colors.brand.100}' },
          focusRing: { value: '{colors.brand.500}' }
        }
      }
    }
  }
})

export const system = createSystem(defaultConfig, config)
