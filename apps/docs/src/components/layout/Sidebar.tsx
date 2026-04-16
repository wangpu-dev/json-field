'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

interface NavItem { label: string; href: string; badge?: string }
interface NavSection { title: string; items: NavItem[] }

const NAV: NavSection[] = [
  {
    title: 'Getting Started',
    items: [
      { label: 'Introduction',    href: '/' },
      { label: 'Installation',    href: '/docs/installation' },
      { label: 'Quick Start',     href: '/docs/quick-start' },
      { label: 'Protocol Design', href: '/docs/protocol' },
    ],
  },
  {
    title: 'Fields',
    items: [
      { label: 'Text',        href: '/docs/fields/text' },
      { label: 'TextArea',    href: '/docs/fields/textarea' },
      { label: 'Password',    href: '/docs/fields/password' },
      { label: 'Digit',       href: '/docs/fields/digit' },
      { label: 'Money',       href: '/docs/fields/money' },
      { label: 'Percent',     href: '/docs/fields/percent' },
      { label: 'Progress',    href: '/docs/fields/progress' },
      { label: 'Select',      href: '/docs/fields/select' },
      { label: 'Radio',       href: '/docs/fields/radio' },
      { label: 'Checkbox',    href: '/docs/fields/checkbox' },
      { label: 'Switch',      href: '/docs/fields/switch' },
      { label: 'DatePicker',  href: '/docs/fields/date-picker' },
      { label: 'RangePicker', href: '/docs/fields/range-picker' },
      { label: 'Code',        href: '/docs/fields/code' },
    ],
  },
  {
    title: 'API Reference',
    items: [
      { label: 'JsonField',       href: '/docs/api/json-field' },
      { label: 'JsonFieldProvider', href: '/docs/api/provider' },
      { label: 'createJsonField', href: '/docs/api/create-json-field' },
      { label: 'Zod Schema',      href: '/docs/api/schema' },
      { label: 'Hooks',           href: '/docs/api/hooks' },
    ],
  },
  {
    title: 'Advanced',
    items: [
      { label: 'Custom valueType',   href: '/docs/advanced/custom-value-type' },
      { label: 'Remote valueEnum',   href: '/docs/advanced/remote-value-enum', badge: 'new' },
      { label: 'Render Override',    href: '/docs/advanced/render-override' },
      { label: 'Light Mode',         href: '/docs/advanced/light-mode' },
      { label: 'Bundle Size',        href: '/docs/advanced/bundle-size' },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 shrink-0 hidden lg:block">
      <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto pb-10 pr-4">
        <nav className="space-y-6 pt-6">
          {NAV.map((section) => (
            <div key={section.title}>
              <h4 className="mb-1 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {section.title}
              </h4>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const active = pathname === item.href
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors',
                          active
                            ? 'bg-primary/10 text-primary font-medium'
                            : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                        )}
                      >
                        {item.label}
                        {item.badge && (
                          <span className="ml-auto text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-primary/15 text-primary">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  )
}
