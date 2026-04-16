'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'
import { ThemeToggle } from './ThemeToggle'

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)
const NpmIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z"/>
  </svg>
)

interface HeaderProps { className?: string }

export function Header({ className }: HeaderProps) {
  return (
    <header className={cn(
      'sticky top-0 z-50 w-full h-14',
      'border-b border-border/60 bg-background/80 backdrop-blur-md',
      className,
    )}>
      <div className="mx-auto max-w-screen-xl px-4 md:px-6 h-full flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center shadow-sm shadow-primary/30">
            <span className="text-primary-foreground font-bold text-xs">JF</span>
          </div>
          <span className="font-semibold text-foreground text-sm">json-field</span>
          <span className="hidden sm:inline text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded-md font-mono">
            v0.1
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {([
            { label: 'Docs',       href: '/docs/installation' },
            { label: 'Fields',     href: '/docs/fields/text' },
            { label: 'API',        href: '/docs/api/json-field' },
            { label: 'Changelog',  href: '/docs/changelog' },
          ] as const).map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="px-3 py-1.5 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="https://www.npmjs.com/package/@json-field/core"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="npm"
          >
            <NpmIcon />
          </a>
          <a
            href="https://github.com/json-field/json-field"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <Link
            href="/docs/installation"
            className={cn(
              'hidden sm:inline-flex items-center gap-1.5 rounded-md px-3 py-1.5',
              'bg-primary text-primary-foreground text-sm font-medium',
              'hover:bg-primary/90 transition-colors shadow-sm',
            )}
          >
            Get Started →
          </Link>
        </div>
      </div>
    </header>
  )
}
