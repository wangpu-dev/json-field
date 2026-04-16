import React, { useState } from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { cn } from '../../utils/cn'
import { inputBase, inputSingle } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
)
const EyeOffIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
)

const FieldPassword = React.forwardRef<HTMLInputElement, FieldRenderProps & { text?: string }>(
  ({ text, mode, render, formItemRender, fieldProps, emptyText = '-' }, ref) => {
    const [visible, setVisible] = useState(false)

    if (isReadMode(mode)) {
      const dom = (
        <span className="font-mono text-sm tracking-[0.25em] text-muted-foreground select-none">
          {"••••••••"}
        </span>
      )
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const dom = (
        <div className="relative">
          <input
            ref={ref}
            type={visible ? 'text' : 'password'}
            className={cn(...inputBase, ...inputSingle, 'pr-9')}
            placeholder="Enter password…"
            {...fieldProps}
          />
          <button
            type="button"
            onClick={() => setVisible(v => !v)}
            className="absolute inset-y-0 right-2.5 flex items-center text-muted-foreground/60 hover:text-primary transition-colors duration-150 cursor-pointer"
            aria-label={visible ? 'Hide password' : 'Show password'}
            tabIndex={-1}
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </div>
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps }, dom) ?? null) : dom
    }

    return null
  },
)
FieldPassword.displayName = 'FieldPassword'
export default FieldPassword
