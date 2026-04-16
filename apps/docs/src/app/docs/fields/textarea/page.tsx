import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldTextArea' }

export default function FieldTextAreaPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldTextArea</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          多行文本字段。读模式用 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">&lt;pre&gt;</code> 保留换行，
          编辑模式渲染可调节高度的 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">textarea</code>。
        </p>
      </div>

      <FieldDemo
        title="基础用法"
        description="textarea / read + edit"
        code={`<JsonField valueType="textarea" mode="read" text={"Line 1\\nLine 2\\nLine 3"} />

<JsonField
  valueType="textarea"
  mode="edit"
  fieldProps={{ rows: 4, placeholder: 'Enter text…' }}
/>`}
      >
        <ModeSplitDemo
          readNode={
            <pre className="whitespace-pre-wrap text-sm text-foreground font-sans leading-relaxed">
              {`Line 1\nLine 2\nLine 3`}
            </pre>
          }
          editNode={
            <textarea
              rows={4}
              defaultValue={`Line 1\nLine 2\nLine 3`}
              className="flex w-44 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground resize-y focus:outline-none focus:ring-2 focus:ring-ring"
            />
          }
        />
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">fieldProps</h2>
        <CodeBlock
          language="tsx"
          code={`<JsonField
  valueType="textarea"
  mode="edit"
  fieldProps={{
    rows:        6,
    maxLength:   500,
    placeholder: 'Max 500 chars…',
    value:       content,
    onChange:    (e) => setContent(e.target.value),
  }}
/>`}
        />
      </section>

      <Callout variant="info">
        所有原生 <code>textarea</code> 属性（<code>maxLength</code>、<code>autoFocus</code>、<code>disabled</code> 等）
        均可通过 <code>fieldProps</code> 传入。
      </Callout>
    </div>
  )
}
