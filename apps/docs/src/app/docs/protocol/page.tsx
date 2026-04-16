import { CodeBlock } from '@/components/code/CodeBlock'
import { Callout }   from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Protocol Design' }

export default function ProtocolPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">Protocol Design</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          json-field is a port of the ProField rendering protocol from{' '}
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">@ant-design/pro-components</code>,
          rebuilt without Ant Design. This page documents the invariants every field must honor.
        </p>
      </div>

      {/* Core concepts */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-foreground">Core concepts</h2>

        <div className="space-y-4">
          {[
            {
              title: 'valueType',
              desc: 'A string (or object) that determines which leaf renderer handles the value. Built-in types are registered in renderPipeline.tsx. Custom types are injected via JsonFieldProvider.',
            },
            {
              title: 'mode',
              desc: '"read" displays the formatted value. "edit" renders an interactive control. "update" behaves like edit for most fields but some (Radio, Checkbox, Cascader) only activate in strict edit mode via the isEditOnlyMode gate.',
            },
            {
              title: 'fieldProps',
              desc: 'Props forwarded to the underlying UI component (e.g. shadcn Input). Internal protocol keys are stripped by pickFieldProps() before forwarding.',
            },
            {
              title: 'render / formItemRender',
              desc: 'Escape hatches that receive (text, props, defaultDom) and return a JSX.Element. They replace the default DOM but all protocol invariants (emptyText guard, mode resolution) still apply upstream.',
            },
          ].map(({ title, desc }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                <code className="font-mono text-primary">{title}</code>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Six invariants */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Six protocol invariants</h2>
        <p className="text-sm text-muted-foreground">
          These must be preserved in all custom field implementations.
        </p>

        <div className="space-y-3">
          {[
            {
              id: '①',
              title: 'Empty-value guard',
              code: `if (mode === 'read' && !text && text !== 0 && text !== false) {
  return render ? render(text, props, <>{emptyText}</>) : <>{emptyText}</>
}`,
            },
            {
              id: '②',
              title: 'readonly override',
              code: `const effectiveMode = readonly ? 'read' : mode`,
            },
            {
              id: '③',
              title: 'fieldProps passthrough filtering',
              code: `// pickFieldProps() strips these keys:
const FIELD_PROTOCOL_KEYS = new Set([
  'valueType', 'request', 'formItemRender', 'render', 'text',
  'valueEnum', 'fieldProps', 'mode', 'readonly', 'light', ...
])`,
            },
            {
              id: '④',
              title: 'onChange/value injection',
              code: `// value + onChange merged into fieldProps
const fieldProps = { value, ...restFieldProps, onChange: (...args) => {
  restFieldProps?.onChange?.(...args)
  onChange?.(...args)
}}`,
            },
            {
              id: '⑤',
              title: 'editOnlyMode gate',
              code: `// Radio / Checkbox / Cascader / TreeSelect
if (isEditOnlyMode(mode)) {  // mode === 'edit' only
  return <FieldRadio ... />
}
return null  // no update-mode render`,
            },
            {
              id: '⑥',
              title: 'render override preservation',
              code: `// render() wraps the DOM; invariants apply BEFORE calling it
if (render) {
  return render(text, { mode, ...fieldProps }, defaultDom)
}
return defaultDom`,
            },
          ].map(({ id, title, code }) => (
            <div key={id} className="rounded-xl border border-border overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3 bg-muted/50 border-b border-border">
                <span className="text-primary font-mono font-bold">{id}</span>
                <span className="font-semibold text-sm text-foreground">{title}</span>
              </div>
              <pre className="p-4 text-xs font-mono text-muted-foreground leading-relaxed overflow-x-auto">
                <code>{code}</code>
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* createJsonField */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">createJsonField()</h2>
        <p className="text-sm text-muted-foreground">
          The factory function that produces a field component from a render strategy.
          Mirrors <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">createProField()</code> in ProField.
        </p>
        <CodeBlock
          language="ts"
          code={`import { createJsonField } from "@json-field/core"

// Provide separate read/edit renderers
export const JsonField = createJsonField({ renderRead, renderEdit })

// Or a single renderer for both modes
export const JsonField = createJsonField((text, valueType, props, valueTypeMap) => {
  // implement dispatch here
})`}
        />
      </section>

      <Callout variant="tip" title="Design reference">
        The protocol was extracted from{' '}
        <code className="font-mono text-xs">src/field/ProFieldCore.tsx</code> in{' '}
        <code className="font-mono text-xs">@ant-design/pro-components</code>.
        RFC: <code className="font-mono text-xs">docs/rfc/2026-04-profield-dedup-and-bundle-size.md</code>.
      </Callout>
    </div>
  )
}
