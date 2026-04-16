import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { PropTable }  from '@/components/ui/PropTable'
import { CodeBlock }  from '@/components/code/CodeBlock'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldDatePicker' }

const PICKER_TYPES = [
  { name: 'date',      format: 'yyyy-MM-dd',          description: '日期选择（默认）' },
  { name: 'dateTime',  format: 'yyyy-MM-dd HH:mm:ss', description: '日期时间选择' },
  { name: 'dateWeek',  format: 'yyyy-wo',             description: '按周选择' },
  { name: 'dateMonth', format: 'yyyy-MM',             description: '按月选择' },
  { name: 'dateYear',  format: 'yyyy',                description: '按年选择' },
  { name: 'time',      format: 'HH:mm:ss',            description: '时间选择' },
  { name: 'fromNow',   format: '—',                   description: '相对时间（"3 days ago"）' },
]

const EXTRA_PROPS = [
  { name: 'format',   type: 'string',   default: '"yyyy-MM-dd"', description: '读模式的显示格式（date-fns 格式字符串）。' },
  { name: 'showTime', type: 'boolean',  description: '同时显示时间选择器，格式自动切换为 datetime-local。' },
  { name: 'picker',   type: '"date" | "week" | "month" | "quarter" | "year" | "time"', default: '"date"', description: '选择器粒度。' },
  { name: 'fromNow',  type: 'boolean',  description: '读模式显示相对时间（使用 date-fns formatDistanceToNow）。' },
]

export default function FieldDatePickerPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldDatePicker</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          日期选择字段。读模式用 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">date-fns format</code> 格式化日期，
          编辑模式使用浏览器原生日期输入。
        </p>
      </div>

      <FieldDemo title="date（默认）">
        <ModeSplitDemo
          readNode={<span className="font-mono text-sm tabular-nums">2026-04-17</span>}
          editNode={
            <div className="relative">
              <input type="date" defaultValue="2026-04-17"
                className="flex h-8 rounded-md border border-input bg-background px-3 pr-8 py-1 text-sm font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          }
        />
      </FieldDemo>

      <FieldDemo title="dateTime — 日期 + 时间" description="showTime=true">
        <ModeSplitDemo
          readNode={<span className="font-mono text-sm tabular-nums">2026-04-17 14:30:00</span>}
          editNode={
            <input type="datetime-local" defaultValue="2026-04-17T14:30"
              className="flex h-8 rounded-md border border-input bg-background px-3 py-1 text-sm font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          }
        />
      </FieldDemo>

      <FieldDemo title="fromNow — 相对时间">
        <span className="font-mono text-sm tabular-nums text-foreground">3 days ago</span>
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">所有 valueType 变体</h2>
        <div className="rounded-lg border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/60 border-b border-border">
                <th className="text-left px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">valueType</th>
                <th className="text-left px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">默认格式</th>
                <th className="text-left px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">描述</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {PICKER_TYPES.map(({ name, format, description }) => (
                <tr key={name} className="hover:bg-muted/30">
                  <td className="px-4 py-2.5"><code className="font-mono text-xs text-primary">{name}</code></td>
                  <td className="px-4 py-2.5"><code className="font-mono text-xs text-muted-foreground">{format}</code></td>
                  <td className="px-4 py-2.5 text-muted-foreground text-xs">{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">自定义格式</h2>
        <CodeBlock
          language="tsx"
          code={`// 只显示月份和日期
<JsonField
  valueType="date"
  mode="read"
  text="2026-04-17"
  fieldProps={{ format: 'MM/dd' }}
/>
// → 04/17`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Props</h2>
        <PropTable rows={EXTRA_PROPS} />
      </section>
    </div>
  )
}
