import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldCode' }

const SAMPLE_JSON = `{
  "id": 1,
  "name": "Alice",
  "roles": ["admin", "user"]
}`

export default function FieldCodePage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldCode</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          代码/JSON 字段。读模式在带滚动的 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">&lt;pre&gt;</code> 中展示，
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">jsonCode</code> 变体会自动 pretty-print JSON。
          编辑模式渲染等宽字体 textarea。
        </p>
      </div>

      <FieldDemo title="code — 纯文本">
        <pre className="rounded-md border border-border bg-card p-4 text-xs font-mono text-muted-foreground leading-relaxed max-h-40 overflow-auto w-full">
          <code>{`const greet = (name: string) => \`Hello, \${name}!\``}</code>
        </pre>
      </FieldDemo>

      <FieldDemo title="jsonCode — 自动 pretty-print"
        code={`// 传入压缩 JSON，自动格式化
<JsonField
  valueType="jsonCode"
  mode="read"
  text={'{"id":1,"name":"Alice","roles":["admin","user"]}'}
/>`}
      >
        <pre className="rounded-md border border-border bg-card p-4 text-xs font-mono text-muted-foreground leading-relaxed overflow-auto w-full">
          <code>{SAMPLE_JSON}</code>
        </pre>
      </FieldDemo>

      <FieldDemo title="编辑模式 — JSON 编辑器"
        code={`<JsonField
  valueType="jsonCode"
  mode="edit"
  fieldProps={{
    rows:     8,
    value:    jsonText,
    onChange: (e) => setJsonText(e.target.value),
  }}
/>`}
      >
        <textarea
          rows={5}
          defaultValue={SAMPLE_JSON}
          spellCheck={false}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-y"
        />
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">valueType 变体</h2>
        <div className="flex gap-3">
          <code className="font-mono text-xs bg-muted px-2 py-1 rounded border border-border/60">code</code>
          <code className="font-mono text-xs bg-muted px-2 py-1 rounded border border-border/60">jsonCode</code>
        </div>
        <p className="text-sm text-muted-foreground">
          两者只有一个区别：<code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">jsonCode</code> 在读模式会
          尝试 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">JSON.parse → JSON.stringify(null, 2)</code>，
          parse 失败时原样显示。
        </p>
      </section>

      <Callout variant="tip" title="语法高亮">
        当前版本使用原生 <code>&lt;pre&gt;&lt;code&gt;</code>，无需引入任何高亮库。
        如需语法着色，通过 <code>render</code> prop 替换为 <code>shiki</code> 或 <code>prism</code> 渲染的结果。
      </Callout>
    </div>
  )
}
