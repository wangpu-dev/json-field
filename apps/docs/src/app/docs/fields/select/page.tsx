import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { PropTable }  from '@/components/ui/PropTable'
import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldSelect' }

const STATUS_EXTRA_PROPS = [
  { name: 'valueEnum',    type: 'ValueEnumType',          description: 'Enum map for display label lookup and dropdown options.' },
  { name: 'request',      type: 'RequestFn',              description: 'Async function that returns [{label, value}] options.' },
  { name: 'params',       type: 'Record<string, any>',    description: 'Extra params forwarded to request(). Key changes trigger re-fetch.' },
  { name: 'debounceTime', type: 'number', default: '0',   description: 'Debounce delay (ms) for keyword-triggered request calls.' },
  { name: 'proFieldKey',  type: 'string',                 description: 'SWR cache key for sharing remote fetch state.' },
]

export default function FieldSelectPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldSelect</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          Dropdown select backed by <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">valueEnum</code> or
          a remote <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">request</code>.
          In read mode, the enum entry's label (with status dot) is displayed.
        </p>
      </div>

      {/* Static enum */}
      <FieldDemo
        title="Static valueEnum"
        description="Read shows status badge, Edit shows native select"
        code={`const STATUS = {
  active:  { text: 'Active',  status: 'success' },
  pending: { text: 'Pending', status: 'warning' },
  closed:  { text: 'Closed',  status: 'error'   },
}

<JsonField valueType="select" mode="read" text="active" valueEnum={STATUS} />
<JsonField valueType="select" mode="edit" valueEnum={STATUS}
  fieldProps={{ value: 'active', onChange: console.log }} />`}
      >
        <ModeSplitDemo
          readNode={
            <span className="inline-flex items-center gap-1.5 text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Active
            </span>
          }
          editNode={
            <div className="relative w-44">
              <select className="flex h-8 w-full appearance-none rounded-md border border-input bg-background pl-3 pr-8 py-1 text-sm">
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="closed">Closed</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 opacity-50">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </div>
            </div>
          }
        />
      </FieldDemo>

      {/* Remote request */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Remote options</h2>
        <CodeBlock
          language="tsx"
          code={`<JsonField
  valueType="select"
  mode="edit"
  request={async (params) => {
    const res = await fetch(\`/api/users?q=\${params.keywords ?? ''}\`)
    return res.json() // [{ label: 'Alice', value: 'alice' }, ...]
  }}
  debounceTime={300}
  proFieldKey="user-select"
  fieldProps={{ value: currentUser, onChange: setUser }}
/>`}
        />
        <Callout variant="tip" title="SWR caching">
          Remote options are cached by SWR using <code>[proFieldKey, params, keywords]</code> as the key.
          Use the same <code>proFieldKey</code> on multiple fields to share the same fetched list.
        </Callout>
      </section>

      {/* ValueEnum status colors */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Status variants</h2>
        <div className="flex flex-wrap gap-3 p-4 rounded-lg border border-border bg-card">
          {[
            { label: 'success',    color: 'bg-green-500' },
            { label: 'warning',    color: 'bg-yellow-500' },
            { label: 'error',      color: 'bg-red-500' },
            { label: 'processing', color: 'bg-blue-500' },
            { label: 'default',    color: 'bg-gray-400' },
          ].map(({ label, color }) => (
            <span key={label} className="inline-flex items-center gap-1.5 text-sm">
              <span className={`w-1.5 h-1.5 rounded-full ${color}`} />
              <span className="capitalize text-foreground">{label}</span>
            </span>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Extra props</h2>
        <PropTable rows={STATUS_EXTRA_PROPS} />
      </section>
    </div>
  )
}
