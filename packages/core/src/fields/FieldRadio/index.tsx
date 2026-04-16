import React from 'react'
import { isReadMode, isEditOnlyMode } from '../../internal/fieldMode'
import { useFieldFetchData } from '../../hooks/useFieldFetchData'
import { parseValueEnum } from '../../utils/parseValueEnum'
import { cn } from '../../utils/cn'
import { readText } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

interface FieldRadioProps extends FieldRenderProps {
  text?:      string
  radioType?: 'radio' | 'button'
}

const FieldRadio = React.forwardRef<HTMLDivElement, FieldRadioProps>(
  ({ text, mode, render, formItemRender, fieldProps, valueEnum, request, params,
    debounceTime, proFieldKey, emptyText = '-', radioType = 'radio' }, ref) => {

    const [, options] = useFieldFetchData({ valueEnum, request, params, debounceTime, proFieldKey, fieldProps })
    const allEnum     = valueEnum ?? (options.length > 0
      ? Object.fromEntries(options.map(o => [String(o.value), { text: o.label }]))
      : undefined)

    if (isReadMode(mode)) {
      const dom = <span className={cn(...readText)}>{allEnum ? parseValueEnum(text, allEnum) : (text ?? emptyText)}</span>
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOnlyMode(mode)) {
      const selected = fieldProps?.value ?? text

      // ── Button style ─────────────────────────────────────────────────
      if (radioType === 'button') {
        const dom = (
          <div ref={ref} className="inline-flex rounded-md border border-border/70 overflow-hidden" role="radiogroup">
            {options.map((opt) => {
              const isSelected = String(opt.value) === String(selected)
              return (
                <label
                  key={String(opt.value)}
                  className={cn(
                    'px-3 py-1 text-sm cursor-pointer select-none',
                    'transition-colors duration-150',
                    'first:border-l-0 border-l border-border/70',
                    isSelected
                      ? 'bg-primary/15 text-primary border-primary/30'
                      : 'bg-card text-muted-foreground hover:bg-muted hover:text-foreground',
                    opt.disabled === true && 'opacity-40 cursor-not-allowed',
                  )}
                >
                  <input
                    type="radio"
                    className="sr-only"
                    name={fieldProps?.name}
                    value={String(opt.value)}
                    checked={isSelected}
                    disabled={opt.disabled === true}
                    onChange={() => opt.disabled !== true && fieldProps?.onChange?.(opt.value)}
                  />
                  {typeof opt.label === 'string' ? opt.label : String(opt.value)}
                </label>
              )
            })}
          </div>
        )
        return formItemRender ? (formItemRender(text, { mode, ...fieldProps, options }, dom) ?? null) : dom
      }

      // ── Default radio ─────────────────────────────────────────────────
      const dom = (
        <div ref={ref} className="flex flex-wrap gap-x-4 gap-y-2" role="radiogroup">
          {options.map((opt) => {
            const isSelected = String(opt.value) === String(selected)
            return (
              <label
                key={String(opt.value)}
                className={cn(
                  'inline-flex items-center gap-2 cursor-pointer select-none group',
                  opt.disabled === true && 'opacity-40 cursor-not-allowed',
                )}
              >
                {/* Custom radio circle */}
                <span className={cn(
                  'relative w-4 h-4 rounded-full border-2 flex-none',
                  'transition-[border-color,box-shadow] duration-150',
                  isSelected
                    ? 'border-primary'
                    : 'border-border/70 group-hover:border-primary/60',
                )}>
                  {isSelected && (
                    <span className="absolute inset-[3px] rounded-full bg-primary" />
                  )}
                </span>
                <input
                  type="radio"
                  className="sr-only"
                  name={fieldProps?.name}
                  value={String(opt.value)}
                  checked={isSelected}
                  disabled={opt.disabled === true}
                  onChange={() => opt.disabled !== true && fieldProps?.onChange?.(opt.value)}
                />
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
FieldRadio.displayName = 'FieldRadio'
export default FieldRadio
