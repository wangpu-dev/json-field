import React from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { formatDigit } from '../../utils/formatters'
import { cn } from '../../utils/cn'
import { inputBase, inputSingle, readMono, readEmpty } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

const FieldDigit = React.forwardRef<HTMLInputElement, FieldRenderProps & { text?: number | string }>(
  ({ text, mode, render, formItemRender, fieldProps, emptyText = '-' }, ref) => {
    const precision = fieldProps?.precision as number | undefined
    const isEmpty   = text == null || text === ''

    if (isReadMode(mode)) {
      const dom = isEmpty
        ? <span className={cn(...readEmpty)}>{String(emptyText)}</span>
        : <span className={cn(...readMono)}>{formatDigit(text!, precision)}</span>
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const dom = (
        <input
          ref={ref}
          type="number"
          min={0}
          className={cn(
            ...inputBase, ...inputSingle,
            'font-mono tabular-nums',
            '[appearance:textfield]',
            '[&::-webkit-outer-spin-button]:appearance-none',
            '[&::-webkit-inner-spin-button]:appearance-none',
          )}
          placeholder="0"
          {...fieldProps}
          onChange={(e) => {
            const val = e.target.value === '' ? undefined : Number(e.target.value)
            fieldProps?.onChange?.(val)
          }}
        />
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps }, dom) ?? null) : dom
    }

    return null
  },
)
FieldDigit.displayName = 'FieldDigit'
export default FieldDigit
