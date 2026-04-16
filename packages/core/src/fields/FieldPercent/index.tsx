import React from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { cn } from '../../utils/cn'
import { inputBase, inputSingle, readEmpty } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

interface FieldPercentProps extends FieldRenderProps {
  text?:       number | string
  showSymbol?: boolean
  showColor?:  boolean
  precision?:  number
}

const FieldPercent = React.forwardRef<HTMLInputElement, FieldPercentProps>(
  ({
    text, mode, render, formItemRender, fieldProps,
    emptyText = '-', showSymbol = true, showColor = false, precision = 2,
  }, ref) => {
    const num     = Number(text)
    const isEmpty = text == null || text === ''

    if (isReadMode(mode)) {
      if (isEmpty) {
        const dom = <span className={cn(...readEmpty)}>{String(emptyText)}</span>
        return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
      }

      const formatted = `${isNaN(num) ? text : num.toFixed(precision)}${showSymbol ? '%' : ''}`
      const colorClass = showColor
        ? num < 0 ? 'text-destructive' : num > 0 ? 'text-success' : 'text-muted-foreground'
        : 'text-foreground'

      const dom = (
        <span className={cn('font-mono text-sm tabular-nums inline-flex items-center gap-0.5', colorClass)}>
          {showColor && !isNaN(num) && num > 0 && (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="m12 4 8 8H4z"/></svg>
          )}
          {showColor && !isNaN(num) && num < 0 && (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="m12 20-8-8h16z"/></svg>
          )}
          {formatted}
        </span>
      )
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const dom = (
        <div className="relative">
          <input
            ref={ref}
            type="number"
            step="0.01"
            className={cn(
              ...inputBase, ...inputSingle,
              'font-mono tabular-nums pr-7',
              '[appearance:textfield]',
              '[&::-webkit-outer-spin-button]:appearance-none',
              '[&::-webkit-inner-spin-button]:appearance-none',
            )}
            placeholder="0.00"
            {...fieldProps}
          />
          <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground text-sm pointer-events-none select-none">
            %
          </span>
        </div>
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps }, dom) ?? null) : dom
    }

    return null
  },
)
FieldPercent.displayName = 'FieldPercent'
export default FieldPercent
