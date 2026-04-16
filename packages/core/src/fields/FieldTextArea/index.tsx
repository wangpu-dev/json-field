import React from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { cn } from '../../utils/cn'
import { inputBase, inputMulti, readEmpty } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

const FieldTextArea = React.forwardRef<HTMLTextAreaElement, FieldRenderProps & { text?: string; className?: string }>(
  ({ text, mode, render, formItemRender, fieldProps, emptyText = '-', className }, ref) => {
    if (isReadMode(mode)) {
      const isEmpty = text == null || text === ''
      const dom = isEmpty
        ? <span className={cn(...readEmpty, className)}>{String(emptyText)}</span>
        : <pre className={cn('whitespace-pre-wrap text-sm text-foreground font-sans leading-relaxed', className)}>{text}</pre>
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const dom = (
        <textarea
          ref={ref}
          rows={4}
          className={cn(...inputBase, ...inputMulti, 'min-h-[96px]', className)}
          placeholder="Enter text…"
          {...fieldProps}
        />
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps }, dom) ?? null) : dom
    }

    return null
  },
)
FieldTextArea.displayName = 'FieldTextArea'
export default FieldTextArea
