import React from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { formatDate } from '../../utils/formatters'
import { cn } from '../../utils/cn'
import { inputBase, inputSingle, readMono } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 flex-none text-muted-foreground/50">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
)

interface FieldRangePickerProps extends FieldRenderProps {
  text?:     string[]
  format?:   string
  showTime?: boolean
  picker?:   'date' | 'week' | 'month' | 'quarter' | 'year' | 'time'
}

const FieldRangePicker = React.forwardRef<HTMLDivElement, FieldRangePickerProps>(
  ({ text, mode, render, formItemRender, fieldProps, emptyText = '-',
    format = 'yyyy-MM-dd', showTime, picker = 'date' }, ref) => {

    const [startVal, endVal] = Array.isArray(text) ? text : []
    const fmt       = showTime ? 'yyyy-MM-dd HH:mm:ss' : format
    const startText = startVal ? formatDate(startVal, fmt) : '-'
    const endText   = endVal   ? formatDate(endVal, fmt)   : '-'

    if (isReadMode(mode)) {
      const dom = (
        <div ref={ref} className="inline-flex items-center gap-2">
          <span className={cn(...readMono)}>{startText}</span>
          <ArrowIcon />
          <span className={cn(...readMono)}>{endText}</span>
        </div>
      )
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const inputType = showTime ? 'datetime-local' : 'date'
      const [startFP, endFP] = (fieldProps?.value ?? [undefined, undefined]) as [string | undefined, string | undefined]

      const inputCls = cn(...inputBase, ...inputSingle, 'font-mono w-auto')

      const dom = (
        <div className="flex items-center gap-2">
          <input
            type={inputType}
            className={inputCls}
            value={startFP ?? ''}
            onChange={(e) => fieldProps?.onChange?.([e.target.value, endFP])}
            {...(fieldProps?.startProps ?? {})}
          />
          <ArrowIcon />
          <input
            type={inputType}
            className={inputCls}
            value={endFP ?? ''}
            onChange={(e) => fieldProps?.onChange?.([startFP, e.target.value])}
            {...(fieldProps?.endProps ?? {})}
          />
        </div>
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps }, dom) ?? null) : dom
    }

    return null
  },
)
FieldRangePicker.displayName = 'FieldRangePicker'
export default FieldRangePicker
