import { cn } from '@/lib/utils'

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'accent' | 'outline'

const STYLES: Record<BadgeVariant, string> = {
  default:  'bg-muted text-muted-foreground border-transparent',
  primary:  'bg-primary/15 text-primary border-transparent',
  success:  'bg-success/15 text-success border-transparent',
  warning:  'bg-warning/15 text-warning border-transparent',
  danger:   'bg-destructive/15 text-destructive border-transparent',
  accent:   'bg-accent/15 text-accent border-transparent',
  outline:  'bg-transparent text-foreground border-border',
}

interface BadgeProps {
  variant?:   BadgeVariant
  children:   React.ReactNode
  className?: string
}

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center border rounded-full px-2 py-0.5 text-[11px] font-medium',
      STYLES[variant],
      className,
    )}>
      {children}
    </span>
  )
}
