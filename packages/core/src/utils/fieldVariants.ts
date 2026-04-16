/**
 * Operator Dark design tokens for field components.
 *
 * All classes reference CSS variables defined in globals.css so both
 * dark (default) and light modes work automatically.
 */

/** Shared base for every <input>/<select>/<textarea> edit control. */
export const inputBase = [
  'flex w-full rounded-md',
  'border border-border/70',
  'bg-card',
  'text-sm text-foreground',
  'placeholder:text-muted-foreground/60',
  // Operator cyan focus ring — outline-none prevents browser native outline
  // that behaves differently across input types (text vs number vs date)
  'focus-visible:outline-none',
  'focus-visible:border-primary',
  'focus-visible:ring-2 focus-visible:ring-primary/30',
  // Disabled
  'disabled:cursor-not-allowed disabled:opacity-40',
  'transition-[border-color,box-shadow] duration-150',
] as const

/** Single-line input height/padding. */
export const inputSingle = ['h-8 px-3 py-1'] as const

/** Multi-line textarea padding. */
export const inputMulti = ['px-3 py-2 resize-y'] as const

/** Read-mode plain text value. */
export const readText = ['text-sm text-foreground'] as const

/** Read-mode monospace value (digits, dates, code). */
export const readMono = ['text-sm font-mono tabular-nums text-foreground'] as const

/** Read-mode empty / null placeholder. */
export const readEmpty = ['text-sm text-muted-foreground/70'] as const

/** Operator cyan status badge base. */
export const badgeBase = [
  'inline-flex items-center gap-1 rounded-full px-1.5 py-0.5',
  'text-[11px] font-medium leading-none',
] as const

export const badgeVariants = {
  default:   'bg-primary/10    text-primary    border border-primary/20',
  success:   'bg-success/10    text-success    border border-success/20',
  error:     'bg-destructive/10 text-destructive border border-destructive/20',
  warning:   'bg-warning/10    text-warning    border border-warning/20',
  secondary: 'bg-muted         text-muted-foreground border border-border',
} as const

export type BadgeVariant = keyof typeof badgeVariants

/** Map ProField status strings → badge variant. */
export const STATUS_BADGE: Record<string, BadgeVariant> = {
  success:   'success',
  error:     'error',
  danger:    'error',
  warning:   'warning',
  processing: 'default',
  default:   'secondary',
}

/** Progress bar fill colours by status. */
export const PROGRESS_COLOR: Record<string, string> = {
  normal:    'from-primary/80 to-primary',
  active:    'from-sky-400/80 to-sky-400',
  success:   'from-success/80 to-success',
  exception: 'from-destructive/80 to-destructive',
}
