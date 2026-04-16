import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import './globals.css'

export const metadata: Metadata = {
  title: {
    template: '%s — json-field',
    default:  'json-field · Type-safe field rendering for React',
  },
  description:
    'json-field is a type-safe, mode-aware field rendering protocol for React. ' +
    'Built on shadcn/ui + Tailwind CSS + Zod. Inspired by ProField.',
  keywords: ['react', 'form', 'field', 'shadcn', 'tailwind', 'zod', 'open-source'],
  authors: [{ name: 'json-field contributors' }],
  openGraph: {
    type:        'website',
    title:       'json-field',
    description: 'Type-safe field rendering for React',
    siteName:    'json-field',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)',  color: '#1c2127' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
