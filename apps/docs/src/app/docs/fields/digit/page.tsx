import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { PropTable }  from '@/components/ui/PropTable'
import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldDigit' }

const EXTRA_PROPS = [
  { name: 'precision', type: 'number', description: '小数位数。读模式格式化小数，编辑模式作为 input 的精度提示（通过 fieldProps 传入）。' },
  { name: 'min',       type: 'number', description: '最小值（通过 fieldProps 传入）。' },
  { name: 'max',       type: 'number', description: '最大值（通过 fieldProps 传入）。' },
  { name: 'step',      type: 'number', description: '步进值（通过 fieldProps 传入）。' },
]

export default function FieldDigitPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldDigit</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          数字字段。读模式使用 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">Intl.NumberFormat</code> 格式化（千分位分隔），
          编辑模式渲染隐藏了浏览器默认 spinner 的 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">input[type=number]</code>。
        </p>
      </div>

      <FieldDemo title="基础用法" description="digit / read + edit">
        <ModeSplitDemo
          readNode={
            <span className="font-mono text-sm tabular-nums text-foreground">1,234,567</span>
          }
          editNode={
            <input
              type="number"
              defaultValue={1234567}
              className="flex h-8 w-36 rounded-md border border-input bg-background px-3 py-1 text-sm font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-ring [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
          }
        />
      </FieldDemo>

      <FieldDemo
        title="小数精度"
        description="precision=2"
        code={`<JsonField valueType="digit" mode="read" text={3.14159} fieldProps={{ precision: 2 }} />`}
      >
        <ModeSplitDemo
          readNode={<span className="font-mono text-sm tabular-nums">3.14</span>}
          editNode={
            <input type="number" step="0.01" defaultValue={3.14159}
              className="flex h-8 w-36 rounded-md border border-input bg-background px-3 py-1 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
          }
        />
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">fieldProps 扩展</h2>
        <PropTable rows={EXTRA_PROPS} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">范围限制</h2>
        <CodeBlock
          language="tsx"
          code={`<JsonField
  valueType="digit"
  mode="edit"
  fieldProps={{
    value:    count,
    onChange: (v) => setCount(v),
    min:      0,
    max:      100,
    step:     1,
  }}
/>`}
        />
      </section>

      <Callout variant="info">
        <code>onChange</code> 回调参数是 <strong>number | undefined</strong>（而非 Event），
        空输入框会传 <code>undefined</code>。
      </Callout>
    </div>
  )
}
