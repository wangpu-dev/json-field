import React from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { cn } from '../../utils/cn'
import type { FieldRenderProps } from '../../schema'

const FieldSwitch = React.forwardRef<HTMLButtonElement, FieldRenderProps & { text?: boolean }>(
  ({ text, mode, render, formItemRender, fieldProps, emptyText = '-' }, ref) => {

    if (isReadMode(mode)) {
      if (text == null || text === '') {
        return <span className="text-muted-foreground/70 text-sm">{String(emptyText)}</span>
      }
      const label = text
        ? (fieldProps?.checkedChildren ?? 'On')
        : (fieldProps?.unCheckedChildren ?? 'Off')

      const dom = (
        <span className={cn(
          'inline-flex items-center gap-1.5 text-sm',
          text ? 'text-success' : 'text-muted-foreground',
        )}>
          {/* Status dot */}
          <span className={cn(
            'w-1.5 h-1.5 rounded-full flex-none',
            text
              ? 'bg-success shadow-[0_0_6px_rgba(63,185,80,0.7)]'
              : 'bg-muted-foreground/50',
          )} />
          {label}
        </span>
      )
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const checked = !!(fieldProps?.checked ?? fieldProps?.value ?? text)
      const { onChange, checked: _c, value: _v, ...restFP } = fieldProps ?? {}

      const dom = (
        <button
          ref={ref}
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onChange?.(!checked)}
          className={cn(
            'relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full',
            'transition-[background-color,box-shadow] duration-200 ease-in-out',
            'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            'disabled:cursor-not-allowed disabled:opacity-40',
            checked
              ? 'bg-primary shadow-[0_0_10px_rgba(34,211,238,0.4)]'
              : 'bg-border',
          )}
          {...restFP}
        >
          {/* Thumb */}
          <span
            className={cn(
              'pointer-events-none absolute top-0.5 left-0.5 inline-block h-4 w-4 rounded-full',
              'bg-white shadow-md',
              'transform transition-transform duration-200 ease-in-out',
              checked ? 'translate-x-4' : 'translate-x-0',
            )}
          />
        </button>
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps }, dom) ?? null) : dom
    }

    return null
  },
)
FieldSwitch.displayName = 'FieldSwitch'
export default FieldSwitch
