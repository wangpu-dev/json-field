import { CodeBlock }    from '@/components/code/CodeBlock'
import { Callout }      from '@/components/ui/Callout'
import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Quick Start' }

export default function QuickStartPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">Quick Start</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Get a field rendering in under a minute.
        </p>
      </div>

      {/* Basic usage */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Minimal example</h2>
        <CodeBlock
          language="tsx"
          filename="App.tsx"
          code={`import { JsonField } from "@json-field/core"

export default function App() {
  return (
    <JsonField
      valueType="text"
      mode="read"
      text="Hello, world!"
    />
  )
}`}
        />

        <FieldDemo title="Output" description="text / read mode">
          <span className="text-sm text-foreground">Hello, world!</span>
        </FieldDemo>
      </section>

      {/* Mode toggle */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Switching modes</h2>
        <p className="text-sm text-muted-foreground">
          The <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">mode</code> prop controls
          how the field renders. The same component handles all three modes.
        </p>
        <CodeBlock
          language="tsx"
          code={`// Read — displays formatted value
<JsonField valueType="money" mode="read" text={12580.50} />

// Edit — renders interactive input
<JsonField
  valueType="money"
  mode="edit"
  fieldProps={{ value: 12580.50, onChange: (v) => console.log(v) }}
/>

// Update — same as edit for most fields
<JsonField valueType="money" mode="update" ... />`}
        />

        <FieldDemo title="money field">
          <ModeSplitDemo
            readNode={<span className="font-mono text-sm tabular-nums">¥ 12,580.50</span>}
            editNode={
              <div className="relative w-44">
                <span className="absolute inset-y-0 left-3 flex items-center text-muted-foreground text-sm pointer-events-none">¥</span>
                <input
                  type="number"
                  defaultValue={12580.5}
                  className="flex h-8 w-full rounded-md border border-input bg-background pl-7 pr-3 py-1 text-sm font-mono"
                />
              </div>
            }
          />
        </FieldDemo>
      </section>

      {/* ValueEnum */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">ValueEnum</h2>
        <p className="text-sm text-muted-foreground">
          Pass a <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">valueEnum</code> to
          any select/radio/checkbox field to define its options and display labels.
        </p>
        <CodeBlock
          language="tsx"
          code={`const STATUS_ENUM = {
  active:  { text: 'Active',  status: 'success'  },
  pending: { text: 'Pending', status: 'warning'  },
  closed:  { text: 'Closed',  status: 'error'    },
} as const

<JsonField
  valueType="select"
  mode="read"
  text="active"
  valueEnum={STATUS_ENUM}
/>`}
        />

        <FieldDemo title="select / read with status badges">
          <span className="inline-flex items-center gap-1.5 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Active
          </span>
        </FieldDemo>
      </section>

      {/* Provider */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Custom field types</h2>
        <CodeBlock
          language="tsx"
          code={`import { JsonFieldProvider, createJsonField } from "@json-field/core"
import type { FieldTypeRenderer } from "@json-field/core"

// 1. Define your renderer
const StarRating: FieldTypeRenderer = {
  render: (text) => (
    <span>{"★".repeat(Number(text))}{"☆".repeat(5 - Number(text))}</span>
  ),
  formItemRender: (text, props) => (
    <input type="range" min={1} max={5} {...props.fieldProps} />
  ),
}

// 2. Register globally
export default function App() {
  return (
    <JsonFieldProvider valueTypeMap={{ rating: StarRating }}>
      <JsonField valueType="rating" text={4} mode="read" />
    </JsonFieldProvider>
  )
}`}
        />
      </section>

      <Callout variant="info" title="Next step">
        Browse the <a href="/docs/fields/text" className="text-primary hover:underline">Fields</a> section
        to see every built-in valueType with live demos and full prop tables.
      </Callout>
    </div>
  )
}
