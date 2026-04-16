import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { CodeBlock }  from '@/components/code/CodeBlock'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldRangePicker' }

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 text-muted-foreground flex-none">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
)

export default function FieldRangePickerPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldRangePicker</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          日期范围字段。值为 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">[startDate, endDate]</code> 数组。
          读模式展示格式化后的起止区间，编辑模式渲染两个日期输入框。
        </p>
      </div>

      <FieldDemo title="dateRange（默认）">
        <ModeSplitDemo
          readNode={
            <div className="inline-flex items-center gap-2">
              <span className="font-mono text-sm tabular-nums text-foreground">2026-01-01</span>
              <ArrowIcon />
              <span className="font-mono text-sm tabular-nums text-foreground">2026-12-31</span>
            </div>
          }
          editNode={
            <div className="flex items-center gap-1.5">
              <input type="date" defaultValue="2026-01-01"
                className="flex h-8 rounded-md border border-input bg-background px-2 py-1 text-xs font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <ArrowIcon />
              <input type="date" defaultValue="2026-12-31"
                className="flex h-8 rounded-md border border-input bg-background px-2 py-1 text-xs font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          }
        />
      </FieldDemo>

      <FieldDemo title="dateTimeRange" description="showTime=true">
        <div className="inline-flex items-center gap-2">
          <span className="font-mono text-xs tabular-nums text-foreground">2026-04-01 09:00:00</span>
          <ArrowIcon />
          <span className="font-mono text-xs tabular-nums text-foreground">2026-04-30 18:00:00</span>
        </div>
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">所有 Range 变体</h2>
        <div className="flex flex-wrap gap-2">
          {['dateRange', 'dateTimeRange', 'dateWeekRange', 'dateMonthRange', 'dateYearRange', 'timeRange'].map(vt => (
            <code key={vt} className="font-mono text-xs bg-muted px-2 py-1 rounded-md border border-border/60">{vt}</code>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">受控用法</h2>
        <CodeBlock
          language="tsx"
          code={`const [range, setRange] = useState<[string, string]>(['2026-01-01', '2026-12-31'])

<JsonField
  valueType="dateRange"
  mode="edit"
  text={range}
  fieldProps={{
    value:    range,
    onChange: (val: [string, string]) => setRange(val),
  }}
/>`}
        />
      </section>
    </div>
  )
}
