import React from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { cn } from '../../utils/cn'
import { inputBase, inputMulti } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

function tryFormatJson(text: string): string {
  try { return JSON.stringify(JSON.parse(text), null, 2) }
  catch { return text }
}

const FieldCode = React.forwardRef<HTMLTextAreaElement, FieldRenderProps & { text?: string; language?: 'json' | 'text' }>(
  ({ text, mode, render, formItemRender, fieldProps, emptyText = '-', language = 'text' }, ref) => {
    const code = language === 'json' && typeof text === 'string' ? tryFormatJson(text) : (text ?? '')

    if (isReadMode(mode)) {
      const dom = (
        <pre
          className={cn(
            'rounded-md border border-border/60 bg-card p-3.5 overflow-auto max-h-64',
            'text-xs font-mono text-muted-foreground leading-relaxed',
          )}
          {...fieldProps}
        >
          <code>{code || String(emptyText)}</code>
        </pre>
      )
      return render ? (render(code, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const dom = (
        <textarea
          ref={ref}
          rows={6}
          spellCheck={false}
          className={cn(
            ...inputBase, ...inputMulti,
            'text-xs font-mono',
          )}
          value={code}
          placeholder={language === 'json' ? '{ "key": "value" }' : 'Code…'}
          {...fieldProps}
        />
      )
      return formItemRender ? (formItemRender(code, { mode, ...fieldProps }, dom) ?? null) : dom
    }

    return null
  },
)
FieldCode.displayName = 'FieldCode'
export default FieldCode
