import React from 'react'
import { isReadMode, isEditOnlyMode } from '../../internal/fieldMode'
import { useFieldFetchData } from '../../hooks/useFieldFetchData'
import { parseValueEnum } from '../../utils/parseValueEnum'
import { cn } from '../../utils/cn'
import { readText } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" className="w-2.5 h-2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

const FieldCheckbox = React.forwardRef<HTMLDivElement, FieldRenderProps & { text?: string | string[] }>(
  ({ text, mode, render, formItemRender, fieldProps, valueEnum, request, params,
    debounceTime, proFieldKey, emptyText = '-' }, ref) => {

    const [, options] = useFieldFetchData({ valueEnum, request, params, debounceTime, proFieldKey, fieldProps })
    const allEnum     = valueEnum ?? (options.length > 0
      ? Object.fromEntries(options.map(o => [String(o.value), { text: o.label }]))
      : undefined)

    if (isReadMode(mode)) {
      const dom = (
        <span className={cn(...readText)}>
          {allEnum
            ? parseValueEnum(text, allEnum)
            : (Array.isArray(text) ? text.join(', ') : (text ?? emptyText))}
        </span>
      )
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOnlyMode(mode)) {
      const selected  = (fieldProps?.value ?? text ?? []) as string[]
      const isChecked = (val: string) =>
        (Array.isArray(selected) ? selected : [String(selected)]).includes(String(val))

      const toggle = (val: string) => {
        const arr = Array.isArray(selected) ? [...selected] : [String(selected)]
        const idx = arr.indexOf(String(val))
        if (idx === -1) arr.push(String(val))
        else            arr.splice(idx, 1)
        fieldProps?.onChange?.(arr)
      }

      const dom = (
        <div ref={ref} className="flex flex-wrap gap-x-4 gap-y-2">
          {options.map((opt) => {
            const checked = isChecked(String(opt.value))
            return (
              <label
                key={String(opt.value)}
                className={cn(
                  'inline-flex items-center gap-2 cursor-pointer select-none group',
                  opt.disabled === true && 'opacity-40 cursor-not-allowed',
                )}
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  disabled={opt.disabled === true}
                  onClick={() => opt.disabled !== true && toggle(String(opt.value))}
                  className={cn(
                    'w-4 h-4 rounded border-2 flex items-center justify-center flex-none',
                    'transition-[background-color,border-color,box-shadow] duration-150',
                    'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40',
                    checked
                      ? 'bg-primary border-primary text-primary-foreground'
                      : 'bg-card border-border/70 group-hover:border-primary/60 text-transparent',
                  )}
                >
                  <CheckIcon />
                </button>
                <span className="text-sm text-foreground">
                  {typeof opt.label === 'string' ? opt.label : String(opt.value)}
                </span>
              </label>
            )
          })}
        </div>
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps, options }, dom) ?? null) : dom
    }

    return null
  },
)
FieldCheckbox.displayName = 'FieldCheckbox'
export default FieldCheckbox
