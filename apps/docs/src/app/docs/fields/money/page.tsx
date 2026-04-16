import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { PropTable }  from '@/components/ui/PropTable'
import { CodeBlock }  from '@/components/code/CodeBlock'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldMoney' }

const EXTRA_PROPS = [
  { name: 'moneySymbol', type: 'string | boolean', default: '"¥"', description: '货币符号。传 false 不显示符号。' },
  { name: 'locale',      type: 'string',           default: '"zh-CN"', description: '数字格式化 locale（影响千分位符号等）。' },
  { name: 'precision',   type: 'number',           default: '2',  description: '小数位数。' },
]

export default function FieldMoneyPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldMoney</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          金额字段。读模式展示货币符号 + 千分位格式化数字，编辑模式左侧固定显示货币符号。
        </p>
      </div>

      <FieldDemo title="基础用法 — CNY" description="moneySymbol='¥' (default)">
        <ModeSplitDemo
          readNode={<span className="font-mono text-sm tabular-nums">¥ 12,580.50</span>}
          editNode={
            <div className="relative w-44">
              <span className="absolute inset-y-0 left-3 flex items-center text-muted-foreground text-sm">¥</span>
              <input type="number" step="0.01" defaultValue={12580.5}
                className="flex h-8 w-full rounded-md border border-input bg-background pl-7 pr-3 py-1 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
          }
        />
      </FieldDemo>

      <FieldDemo title="USD" description="moneySymbol='$', locale='en-US'"
        code={`<JsonField
  valueType="money"
  mode="read"
  text={12580.50}
  moneySymbol="$"
  locale="en-US"
/>`}
      >
        <span className="font-mono text-sm tabular-nums">$ 12,580.50</span>
      </FieldDemo>

      <FieldDemo title="隐藏符号" description="moneySymbol={false}"
        code={`<JsonField valueType="money" mode="read" text={12580.50} moneySymbol={false} />`}
      >
        <span className="font-mono text-sm tabular-nums">12,580.50</span>
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">对象形式 valueType</h2>
        <CodeBlock
          language="tsx"
          code={`// 通过对象形式传入 money 配置
<JsonField
  valueType={{ type: 'money', moneySymbol: '€', locale: 'de-DE', precision: 2 }}
  mode="read"
  text={9999.99}
/>
// → € 9.999,99`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Props</h2>
        <PropTable rows={EXTRA_PROPS} />
      </section>
    </div>
  )
}
