import React from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { cn } from '../../utils/cn'
import { PROGRESS_COLOR } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

const FieldProgress = React.forwardRef<HTMLDivElement, FieldRenderProps & { text?: number | string; status?: string }>(
  ({ text, mode, render, formItemRender, fieldProps, emptyText = '-', status = 'normal' }, ref) => {
    const raw     = parseFloat(String(text ?? 0))
    const percent = Math.max(0, Math.min(100, isNaN(raw) ? 0 : raw))
    const barGradient = PROGRESS_COLOR[status] ?? PROGRESS_COLOR.normal!

    if (isReadMode(mode)) {
      const dom = (
        <div ref={ref} className="flex items-center gap-2.5 w-full min-w-[120px]">
          {/* Track */}
          <div className="flex-1 h-1.5 bg-border/60 rounded-full overflow-hidden">
            {/* Fill with gradient + glow */}
            <div
              className={cn(
                'h-full rounded-full bg-gradient-to-r transition-all duration-500',
                barGradient,
                status === 'normal' && 'shadow-[0_0_6px_rgba(34,211,238,0.5)]',
                status === 'success' && 'shadow-[0_0_6px_rgba(63,185,80,0.5)]',
                status === 'exception' && 'shadow-[0_0_6px_rgba(248,81,73,0.5)]',
              )}
              style={{ width: `${percent}%` }}
            />
          </div>
          {/* Percentage label */}
          <span className="font-mono text-xs tabular-nums text-muted-foreground w-9 text-right flex-none">
            {percent}%
          </span>
        </div>
      )
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const dom = (
        <div className="space-y-2">
          <input
            type="range"
            min={0}
            max={100}
            className="w-full accent-primary cursor-pointer h-1.5"
            value={percent}
            {...fieldProps}
          />
          {/* Live preview track */}
          <div className="flex items-center gap-2.5">
            <div className="flex-1 h-1.5 bg-border/60 rounded-full overflow-hidden">
              <div
                className={cn('h-full rounded-full bg-gradient-to-r', barGradient)}
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="font-mono text-xs text-muted-foreground w-9 text-right">{percent}%</span>
          </div>
        </div>
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps }, dom) ?? null) : dom
    }

    return null
  },
)
FieldProgress.displayName = 'FieldProgress'
export default FieldProgress
