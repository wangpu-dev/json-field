import React from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { useFieldFetchData } from '../../hooks/useFieldFetchData'
import { parseValueEnum } from '../../utils/parseValueEnum'
import { cn } from '../../utils/cn'
import { inputBase, inputSingle, readText, readEmpty } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

const ChevronIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 flex-none text-muted-foreground/60">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
)

interface FieldSelectProps extends FieldRenderProps {
  text?:      string | string[]
  segmented?: boolean
}

const FieldSelect = React.forwardRef<HTMLSelectElement, FieldSelectProps>(
  ({ text, mode, render, formItemRender, fieldProps, valueEnum, request, params,
    debounceTime, proFieldKey, emptyText = '-', segmented }, ref) => {

    const [, options] = useFieldFetchData({ valueEnum, request, params, debounceTime, proFieldKey, fieldProps })

    if (isReadMode(mode)) {
      const isEmpty = text == null || text === '' || (Array.isArray(text) && text.length === 0)
      const dom = isEmpty
        ? <span className={cn(...readEmpty)}>{String(emptyText)}</span>
        : (
          <span className={cn(...readText)}>
            {parseValueEnum(text, valueEnum)}
            {!valueEnum && String(text)}
          </span>
        )
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const dom = (
        <div className="relative">
          <select
            ref={ref}
            className={cn(
              ...inputBase, ...inputSingle,
              'appearance-none pr-8 cursor-pointer',
              // native option bg in dark mode via CSS variable fallback
              '[&>option]:bg-card [&>option]:text-foreground',
            )}
            {...fieldProps}
          >
            <option value="" disabled>Select option…</option>
            {options.map((opt) => (
              <option
                key={String(opt.value)}
                value={String(opt.value)}
                disabled={opt.disabled === true}
              >
                {typeof opt.label === 'string' ? opt.label : String(opt.value)}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center">
            <ChevronIcon />
          </div>
        </div>
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps, options }, dom) ?? null) : dom
    }

    return null
  },
)
FieldSelect.displayName = 'FieldSelect'
export default FieldSelect
