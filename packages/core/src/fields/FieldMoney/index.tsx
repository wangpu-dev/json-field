import React from 'react'
import { isReadMode, isEditOrUpdateMode } from '../../internal/fieldMode'
import { formatMoney } from '../../utils/formatters'
import { cn } from '../../utils/cn'
import { inputBase, inputSingle, readMono, readEmpty } from '../../utils/fieldVariants'
import type { FieldRenderProps } from '../../schema'

interface FieldMoneyProps extends FieldRenderProps {
  text?:        number | string
  moneySymbol?: string | boolean
  locale?:      string
  precision?:   number
}

const FieldMoney = React.forwardRef<HTMLInputElement, FieldMoneyProps>(
  ({
    text, mode, render, formItemRender, fieldProps,
    emptyText = '-', moneySymbol = '¥', locale = 'zh-CN', precision = 2,
  }, ref) => {
    const symbol  = moneySymbol === false ? '' : (typeof moneySymbol === 'string' ? moneySymbol : '¥')
    const isEmpty = text == null || text === ''

    if (isReadMode(mode)) {
      const dom = isEmpty
        ? <span className={cn(...readEmpty)}>{String(emptyText)}</span>
        : <span className={cn(...readMono)}>{formatMoney(text!, symbol, precision, locale)}</span>
      return render ? (render(text, { mode, ...fieldProps }, dom) ?? <>{emptyText}</>) : dom
    }

    if (isEditOrUpdateMode(mode)) {
      const dom = (
        <div className="relative">
          {symbol && (
            <span className="absolute inset-y-0 left-3 flex items-center text-muted-foreground text-sm pointer-events-none select-none">
              {symbol}
            </span>
          )}
          <input
            ref={ref}
            type="number"
            step="0.01"
            className={cn(
              ...inputBase, ...inputSingle,
              'font-mono tabular-nums',
              '[appearance:textfield]',
              '[&::-webkit-outer-spin-button]:appearance-none',
              '[&::-webkit-inner-spin-button]:appearance-none',
              symbol ? 'pl-7 pr-3' : '',
            )}
            placeholder="0.00"
            {...fieldProps}
          />
        </div>
      )
      return formItemRender ? (formItemRender(text, { mode, ...fieldProps }, dom) ?? null) : dom
    }

    return null
  },
)
FieldMoney.displayName = 'FieldMoney'
export default FieldMoney
