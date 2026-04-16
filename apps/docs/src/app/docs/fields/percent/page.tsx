import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { PropTable }  from '@/components/ui/PropTable'
import { CodeBlock }  from '@/components/code/CodeBlock'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldPercent' }

const EXTRA_PROPS = [
  { name: 'showSymbol', type: 'boolean', default: 'true',  description: '是否在末尾显示 % 符号。' },
  { name: 'showColor',  type: 'boolean', default: 'false', description: '是否根据正负值自动着色（正数绿色，负数红色）。' },
  { name: 'precision',  type: 'number',  default: '2',     description: '小数位数。' },
]

export default function FieldPercentPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldPercent</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          百分比字段。支持正负着色和 % 符号控制，读模式格式化数字，编辑模式右侧固定 % 符号。
        </p>
      </div>

      <FieldDemo title="基础用法">
        <ModeSplitDemo
          readNode={<span className="font-mono text-sm tabular-nums">72.50%</span>}
          editNode={
            <div className="relative w-36">
              <input type="number" step="0.01" defaultValue={72.5}
                className="flex h-8 w-full rounded-md border border-input bg-background pl-3 pr-7 py-1 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
              />
              <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground text-sm pointer-events-none">%</span>
            </div>
          }
        />
      </FieldDemo>

      <FieldDemo title="showColor — 涨跌着色" description="正数绿，负数红"
        code={`<JsonField valueType={{ type: 'percent', showColor: true }} mode="read" text={12.5} />
<JsonField valueType={{ type: 'percent', showColor: true }} mode="read" text={-3.8} />`}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground w-10">+12.5</span>
            <span className="font-mono text-sm tabular-nums text-success">↑12.50%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground w-10">-3.8</span>
            <span className="font-mono text-sm tabular-nums text-destructive">↓-3.80%</span>
          </div>
        </div>
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">对象形式 valueType</h2>
        <CodeBlock
          language="tsx"
          code={`<JsonField
  valueType={{ type: 'percent', showColor: true, precision: 1 }}
  mode="read"
  text={-3.8}
/>`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Props</h2>
        <PropTable rows={EXTRA_PROPS} />
      </section>
    </div>
  )
}
