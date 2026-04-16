import { PropTable }  from '@/components/ui/PropTable'
import { Callout }    from '@/components/ui/Callout'
import { CodeBlock }  from '@/components/code/CodeBlock'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'JsonField API' }

const PROPS = [
  { name: 'text',           type: 'any',                      description: 'Value to display in read mode. Ignored in edit/update unless fieldProps.value is absent.' },
  { name: 'value',          type: 'any',                      description: 'Alias for text in edit mode. Merged into fieldProps.value.' },
  { name: 'onChange',       type: '(...args: any[]) => void', description: 'Alias for fieldProps.onChange. Merged before other fieldProps.' },
  { name: 'valueType',      type: 'ValueTypeInput',           default: '"text"',  description: 'Determines which field component to render. Can be a built-in string, an object form (progress/money/percent/image), or a custom registered key.' },
  { name: 'mode',           type: '"read" | "edit" | "update"', default: '"read"', description: 'Controls rendering mode. read: display only. edit: full interactive control. update: same as edit for most fields (some use editOnlyMode gate).' },
  { name: 'readonly',       type: 'boolean',                  description: 'Forces read-mode display. Overrides mode.' },
  { name: 'emptyText',      type: 'React.ReactNode | false',  default: '"-"',    description: 'What to render when text is nullish/empty in read mode. Pass false to disable the guard.' },
  { name: 'fieldProps',     type: 'Record<string, any>',      description: 'Props forwarded to the underlying UI component after protocol keys are filtered out.' },
  { name: 'valueEnum',      type: 'ValueEnumType',            description: 'Map of value → {text, status?, color?, disabled?}. Used by select/radio/checkbox/segmented.' },
  { name: 'request',        type: 'RequestFn',                description: 'Async function that returns options array. Powers remote select/radio/checkbox.' },
  { name: 'params',         type: 'Record<string, any>',      description: 'Extra params passed to request(). Changes trigger re-fetch via SWR.' },
  { name: 'debounceTime',   type: 'number',                   default: '0',      description: 'Debounce delay (ms) for request keyword searches.' },
  { name: 'proFieldKey',    type: 'string',                   description: 'SWR cache key. Useful for sharing fetch state across multiple fields.' },
  { name: 'render',         type: '(text, props, dom) => JSX.Element', description: 'Override the read-mode DOM. Receives the default DOM as the third argument.' },
  { name: 'formItemRender', type: '(text, props, dom) => JSX.Element', description: 'Override the edit-mode DOM. Receives the default DOM as the third argument.' },
  { name: 'light',          type: 'boolean',                  description: 'Enables "light mode" — a compact variant where the label acts as the display trigger.' },
  { name: 'label',          type: 'React.ReactNode',          description: 'Label shown in light mode display.' },
  { name: 'className',      type: 'string',                   description: 'Extra CSS class applied to the outermost element.' },
]

export default function JsonFieldApiPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">JsonField</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          The primary field-rendering component. A single component handles read, edit, and update modes
          for all 25+ built-in valueTypes.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Import</h2>
        <CodeBlock language="ts" code={`import { JsonField } from "@json-field/core"`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Type signature</h2>
        <CodeBlock
          language="ts"
          code={`type JsonFieldProps = {
  text?:           any
  value?:          any
  onChange?:       (...args: any[]) => void
  valueType?:      ValueTypeInput            // default: 'text'
  mode?:           'read' | 'edit' | 'update' // default: 'read'
  readonly?:       boolean
  emptyText?:      React.ReactNode | false   // default: '-'
  fieldProps?:     Record<string, any>
  valueEnum?:      ValueEnumType
  request?:        RequestFn
  params?:         Record<string, any>
  debounceTime?:   number                    // default: 0
  proFieldKey?:    string
  render?:         (text, props, dom) => JSX.Element
  formItemRender?: (text, props, dom) => JSX.Element
  light?:          boolean
  label?:          React.ReactNode
  className?:      string
}`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Props</h2>
        <PropTable rows={PROPS} />
      </section>

      <Callout variant="warning" title="fieldProps filtering">
        Protocol-internal keys (<code>valueType</code>, <code>request</code>, <code>render</code>, <code>formItemRender</code>, etc.)
        are stripped before <code>fieldProps</code> is forwarded to the underlying UI component.
        Custom registered fields receive unfiltered props.
      </Callout>
    </div>
  )
}
