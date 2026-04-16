import React from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { cn } from '../../utils/cn'
import { inputBase, inputSingle, readText, readEmpty } from '../../utils/fieldVariants'
import type { FieldMode, FieldRenderProps } from '../../schema'

export interface FieldTextProps extends FieldRenderProps {
  text?:      string
  mode?:      FieldMode
  emptyText?: React.ReactNode | false
  className?: string
}

const FieldText = React.forwardRef<HTMLInputElement, FieldTextProps>(
  ({ text, mode, render, formItemRender, fieldProps, emptyText = '-', className }, ref) => {
    if (isReadMode(mode)) {
      const { prefix = '', suffix = '' } = fieldProps ?? {}
      const isEmpty = text == null || text === ''
      const dom = isEmpty
        ? <span className={cn(...readEmpty, className)}>{String(emptyText)}</span>
        : (
          <span className={cn(...readText, className)}>
            {prefix}{text}{suffix}
          </span>
        )
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const dom = (
        <input
          ref={ref}
          type="text"
          className={cn(...inputBase, ...inputSingle, className)}
          placeholder="Enter value…"
          {...fieldProps}
        />
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps }, dom) ?? null) : dom
    }

    return null
  },
)
FieldText.displayName = 'FieldText'
export default FieldText
