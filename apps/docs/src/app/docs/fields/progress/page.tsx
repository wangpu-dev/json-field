import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { PropTable }  from '@/components/ui/PropTable'
import { CodeBlock }  from '@/components/code/CodeBlock'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldProgress' }

const EXTRA_PROPS = [
  { name: 'status', type: '"normal" | "active" | "success" | "exception"', default: '"normal"', description: '进度条颜色语义。' },
]

export default function FieldProgressPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldProgress</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          进度字段。读模式渲染进度条 + 百分比文字，编辑模式渲染 range slider。
          值范围 0–100。
        </p>
      </div>

      <FieldDemo title="基础用法">
        <ModeSplitDemo
          readNode={
            <div className="flex items-center gap-2 w-44">
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: '72%' }} />
              </div>
              <span className="font-mono text-xs tabular-nums text-muted-foreground w-9 text-right">72%</span>
            </div>
          }
          editNode={
            <div className="w-44 space-y-1">
              <input type="range" min={0} max={100} defaultValue={72} className="w-full accent-primary" />
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{ width: '72%' }} />
                </div>
                <span className="font-mono text-xs text-muted-foreground">72%</span>
              </div>
            </div>
          }
        />
      </FieldDemo>

      <FieldDemo title="status 变体">
        <div className="space-y-3 w-52">
          {[
            { label: 'normal',    color: 'bg-primary',     val: 60 },
            { label: 'success',   color: 'bg-success',     val: 100 },
            { label: 'exception', color: 'bg-destructive', val: 35 },
            { label: 'active',    color: 'bg-blue-400',    val: 75 },
          ].map(({ label, color, val }) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground w-20">{label}</span>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${color}`} style={{ width: `${val}%` }} />
              </div>
              <span className="font-mono text-xs tabular-nums text-muted-foreground w-8 text-right">{val}%</span>
            </div>
          ))}
        </div>
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">对象形式 valueType</h2>
        <CodeBlock
          language="tsx"
          code={`<JsonField
  valueType={{ type: 'progress', status: 'success' }}
  mode="read"
  text={100}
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
