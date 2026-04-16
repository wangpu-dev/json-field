import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { PropTable }  from '@/components/ui/PropTable'
import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldText' }

const EXTRA_PROPS = [
  { name: 'prefix', type: 'React.ReactNode', description: 'Rendered before the text value in read mode (via fieldProps).' },
  { name: 'suffix', type: 'React.ReactNode', description: 'Rendered after the text value in read mode (via fieldProps).' },
]

export default function FieldTextPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldText</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          The most basic valueType. Renders a plain text string in read mode and a native{' '}
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">input[type=text]</code> in edit mode.
        </p>
      </div>

      {/* Basic demo */}
      <FieldDemo
        title="Basic"
        description="text / read + edit"
        code={`<JsonField valueType="text" mode="read" text="Hello, world!" />

<JsonField
  valueType="text"
  mode="edit"
  fieldProps={{ placeholder: 'Enter value…' }}
/>`}
      >
        <ModeSplitDemo
          readNode={<span className="text-sm text-foreground">Hello, world!</span>}
          editNode={
            <input
              type="text"
              defaultValue="Hello, world!"
              className="flex h-8 w-44 rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground"
            />
          }
        />
      </FieldDemo>

      {/* Prefix / suffix */}
      <FieldDemo
        title="Prefix & Suffix"
        description="Extra decorators in read mode"
        code={`<JsonField
  valueType="text"
  mode="read"
  text="42"
  fieldProps={{ prefix: 'Count: ', suffix: ' items' }}
/>`}
      >
        <span className="text-sm text-foreground">Count: 42 items</span>
      </FieldDemo>

      {/* Empty state */}
      <FieldDemo
        title="Empty state"
        description="Null/undefined triggers emptyText"
        code={`<JsonField valueType="text" mode="read" text={undefined} />
<JsonField valueType="text" mode="read" text={null} emptyText="N/A" />`}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-sm">
            <span className="text-muted-foreground w-20 text-xs">default:</span>
            <span className="text-muted-foreground">-</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-muted-foreground w-20 text-xs">emptyText="N/A":</span>
            <span className="text-muted-foreground">N/A</span>
          </div>
        </div>
      </FieldDemo>

      {/* render override */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Render override</h2>
        <CodeBlock
          language="tsx"
          code={`<JsonField
  valueType="text"
  mode="read"
  text="Active"
  render={(text, _props, dom) => (
    <span className="font-semibold text-success">{dom}</span>
  )}
/>`}
        />
      </section>

      {/* Extra props */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">fieldProps extras</h2>
        <PropTable rows={EXTRA_PROPS} />
      </section>

      <Callout variant="info">
        All standard HTML <code>input</code> attributes (e.g. <code>disabled</code>, <code>maxLength</code>,
        <code>autoFocus</code>) can be passed via <code>fieldProps</code> and are forwarded to the input element.
      </Callout>
    </div>
  )
}
