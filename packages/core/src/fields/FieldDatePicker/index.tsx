import React from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { formatDate, formatFromNow } from '../../utils/formatters'
import { cn } from '../../utils/cn'
import { inputBase, inputSingle, readMono, readEmpty } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5 flex-none text-muted-foreground/60">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8"  y1="2" x2="8"  y2="6"/>
    <line x1="3"  y1="10" x2="21" y2="10"/>
  </svg>
)

interface FieldDatePickerProps extends FieldRenderProps {
  text?:     string | number
  format?:   string
  showTime?: boolean
  picker?:   'date' | 'week' | 'month' | 'quarter' | 'year' | 'time'
  fromNow?:  boolean
}

const PICKER_INPUT_TYPE: Record<string, string> = {
  date:    'date',
  month:   'month',
  year:    'number',
  time:    'time',
  default: 'date',
}

const FieldDatePicker = React.forwardRef<HTMLInputElement, FieldDatePickerProps>(
  ({ text, mode, render, formItemRender, fieldProps, emptyText = '-',
    format = 'yyyy-MM-dd', showTime, picker = 'date', fromNow }, ref) => {

    if (isReadMode(mode)) {
      const isEmpty     = text == null || text === ''
      const displayText = fromNow
        ? formatFromNow(text)
        : formatDate(text, showTime ? 'yyyy-MM-dd HH:mm:ss' : format)

      const dom = isEmpty || displayText === '-'
        ? <span className={cn(...readEmpty)}>{String(emptyText)}</span>
        : (
          <span className={cn(...readMono, 'inline-flex items-center gap-1.5')}>
            <CalendarIcon />
            {displayText}
          </span>
        )
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const inputType = showTime ? 'datetime-local' : (PICKER_INPUT_TYPE[picker] ?? 'date')
      const dom = (
        <div className="relative">
          <input
            ref={ref}
            type={inputType}
            className={cn(...inputBase, ...inputSingle, 'font-mono pr-8')}
            {...fieldProps}
          />
          <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center">
            <CalendarIcon />
          </div>
        </div>
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps }, dom) ?? null) : dom
    }

    return null
  },
)
FieldDatePicker.displayName = 'FieldDatePicker'
export default FieldDatePicker
