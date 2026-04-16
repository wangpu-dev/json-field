import { CodeBlock } from '@/components/code/CodeBlock'
import { Callout }   from '@/components/ui/Callout'
import { FieldDemo } from '@/components/demo/FieldDemo'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Custom valueType' }

export default function CustomValueTypePage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">Custom valueType</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Register your own field types by providing a <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">valueTypeMap</code> to{' '}
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">JsonFieldProvider</code>.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">1. Define the renderer</h2>
        <CodeBlock
          language="tsx"
          filename="fields/StarRating.tsx"
          code={`import type { FieldTypeRenderer } from "@json-field/core"

export const StarRating: FieldTypeRenderer = {
  // read mode
  render: (text, _props, _dom) => {
    const score = Math.max(0, Math.min(5, Number(text)))
    return (
      <span className="text-yellow-400 text-base tracking-wide">
        {"★".repeat(score)}
        <span className="text-muted-foreground">{"☆".repeat(5 - score)}</span>
      </span>
    )
  },

  // edit mode
  formItemRender: (text, props, _dom) => {
    const score = Number(props.fieldProps?.value ?? text ?? 0)
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => props.fieldProps?.onChange?.(star)}
            className={star <= score ? "text-yellow-400" : "text-muted-foreground"}
          >
            ★
          </button>
        ))}
      </div>
    )
  },
}`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">2. Register with JsonFieldProvider</h2>
        <CodeBlock
          language="tsx"
          filename="App.tsx"
          code={`import { JsonFieldProvider, JsonField } from "@json-field/core"
import { StarRating } from "./fields/StarRating"

export default function App() {
  return (
    <JsonFieldProvider valueTypeMap={{ rating: StarRating }}>
      {/* Read mode */}
      <JsonField valueType="rating" mode="read" text={4} />

      {/* Edit mode */}
      <JsonField
        valueType="rating"
        mode="edit"
        fieldProps={{ value: 4, onChange: (v) => console.log(v) }}
      />
    </JsonFieldProvider>
  )
}`}
        />
      </section>

      <FieldDemo title="StarRating demo" description="Custom valueType preview">
        <div className="space-y-3">
          <div className="space-y-1">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">read</p>
            <span className="text-yellow-400 text-base tracking-wide">
              ★★★★<span className="text-muted-foreground">☆</span>
            </span>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">edit</p>
            <div className="flex gap-1 text-xl cursor-pointer">
              {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} className={s <= 4 ? 'text-yellow-400' : 'text-muted-foreground/40'}>★</span>
              ))}
            </div>
          </div>
        </div>
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">3. Using createJsonField() for full control</h2>
        <p className="text-sm text-muted-foreground">
          If you need to produce a completely standalone field component (not through the standard pipeline),
          use <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">createJsonField()</code> directly.
        </p>
        <CodeBlock
          language="tsx"
          code={`import { createJsonField, renderRead, renderEdit } from "@json-field/core"

// Build a custom pipeline that handles "rating" and falls back to the default
export const MyField = createJsonField({
  renderRead: (text, valueType, props, map) => {
    if (valueType === 'rating') return <StarRatingRead text={text} />
    return renderRead(text, valueType, props, map)
  },
  renderEdit: (text, valueType, props, map) => {
    if (valueType === 'rating') return <StarRatingEdit {...props} />
    return renderEdit(text, valueType, props, map)
  },
})`}
        />
      </section>

      <Callout variant="warning" title="Invariant preservation">
        Custom renderers must still respect the six protocol invariants.
        In particular: handle empty values in read mode, and honor the <code>readonly</code> prop.
      </Callout>
    </div>
  )
}
