import { cn } from '@/lib/utils'

type CalloutVariant = 'info' | 'warning' | 'danger' | 'tip'

const STYLES: Record<CalloutVariant, { border: string; bg: string; icon: string; label: string }> = {
  info:    { border: 'border-primary/40',     bg: 'bg-primary/5',     icon: 'ℹ', label: 'Info' },
  warning: { border: 'border-warning/40',     bg: 'bg-warning/5',     icon: '⚠', label: 'Warning' },
  danger:  { border: 'border-destructive/40', bg: 'bg-destructive/5', icon: '✕', label: 'Danger' },
  tip:     { border: 'border-success/40',     bg: 'bg-success/5',     icon: '★', label: 'Tip' },
}

interface CalloutProps {
  variant?:   CalloutVariant
  title?:     string
  children:   React.ReactNode
  className?: string
}

export function Callout({ variant = 'info', title, children, className }: CalloutProps) {
  const s = STYLES[variant]
  return (
    <div className={cn('rounded-lg border-l-4 px-4 py-3.5', s.border, s.bg, className)}>
      <div className="flex items-start gap-2.5">
        <span className="text-sm mt-0.5 flex-none opacity-70">{s.icon}</span>
        <div className="min-w-0">
          {title && (
            <p className="text-sm font-semibold text-foreground mb-1">{title}</p>
          )}
          <div className="text-sm text-muted-foreground leading-relaxed [&>code]:font-mono [&>code]:text-xs [&>code]:bg-background [&>code]:px-1 [&>code]:py-0.5 [&>code]:rounded">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
