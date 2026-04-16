import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Light Mode' }

export default function LightModePage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">Light Mode</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">light</code> prop 触发紧凑变体，
          适合表格行内筛选等空间受限场景。在 light 模式下，字段以 label 作为触发器，点击后展开编辑控件。
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">用法</h2>
        <CodeBlock
          language="tsx"
          code={`<JsonField
  valueType="select"
  mode="edit"
  light
  label="状态"
  valueEnum={{
    active:  { text: 'Active',  status: 'success' },
    pending: { text: 'Pending', status: 'warning' },
  }}
  fieldProps={{ value: 'active', onChange: setValue }}
/>`}
        />
      </section>

      <Callout variant="info" title="当前状态">
        Light mode 在 v0.1 中为预留协议 prop，完整 popover 实现将在 v0.2 中随 Floating UI 集成一起发布。
        目前 <code>light=true</code> 会被忽略，字段正常渲染。
      </Callout>
    </div>
  )
}
