import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Render Override' }

export default function RenderOverridePage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">Render Override</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">render</code> 和{' '}
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">formItemRender</code> prop
          提供了不改变任何协议、只替换最终 DOM 的逃生舱口。
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">render — 覆盖读模式</h2>
        <CodeBlock
          language="tsx"
          code={`// 三个参数: text, props, defaultDom
<JsonField
  valueType="text"
  mode="read"
  text="Active"
  render={(text, props, dom) => (
    // dom 是默认渲染结果，可以包裹或完全替换
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-success/10 text-success text-xs font-medium">
      <span className="w-1.5 h-1.5 rounded-full bg-success" />
      {text}
    </span>
  )}
/>`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">formItemRender — 覆盖编辑模式</h2>
        <CodeBlock
          language="tsx"
          code={`// 在默认 input 外套一层 label
<JsonField
  valueType="text"
  mode="edit"
  formItemRender={(text, props, dom) => (
    <label className="flex flex-col gap-1">
      <span className="text-xs text-muted-foreground">Username</span>
      {dom}
    </label>
  )}
/>`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">关键行为</h2>
        <div className="space-y-3">
          {[
            { title: '协议在上游已完成', desc: '空值守卫、readonly、onChange 注入在调用 render() 之前已完成。render() 收到的是已处理后的数据。' },
            { title: 'dom 参数是默认渲染结果', desc: '第三个参数是 json-field 本来会渲染的节点，可以直接使用或完全替换。' },
            { title: 'render 返回 null 不安全', desc: '如果 render 返回 null，字段将不可见。通常应返回 dom 或自定义节点。' },
          ].map(({ title, desc }) => (
            <div key={title} className="flex gap-3 p-4 rounded-lg border border-border bg-card">
              <span className="text-primary font-bold flex-none">→</span>
              <div>
                <p className="font-semibold text-sm text-foreground">{title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Callout variant="tip">
        需要替换整套渲染逻辑时，用{' '}
        <a href="/docs/advanced/custom-value-type" className="text-primary hover:underline">自定义 valueType</a>；
        只需在现有 DOM 外加装饰时，用 <code>render</code> prop 更简便。
      </Callout>
    </div>
  )
}
