import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldCheckbox' }

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-2.5 h-2.5 text-primary-foreground">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

export default function FieldCheckboxPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldCheckbox</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          多选字段。值为字符串数组，读模式展示所有选中项的 label，编辑模式渲染勾选框组。
          遵循 <strong>editOnlyMode</strong> 门控。
        </p>
      </div>

      <FieldDemo title="基础用法">
        <ModeSplitDemo
          readNode={
            <span className="inline-flex flex-wrap gap-1 text-sm">
              <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500"/><span>Active</span></span>
              <span className="text-muted-foreground">,</span>
              <span>Pending</span>
            </span>
          }
          editNode={
            <div className="flex gap-4">
              {[{ label: 'Active', checked: true }, { label: 'Pending', checked: true }, { label: 'Closed', checked: false }].map(({ label, checked }) => (
                <label key={label} className="inline-flex items-center gap-2 cursor-pointer">
                  <span className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-none transition-colors ${checked ? 'bg-primary border-primary' : 'bg-background border-input'}`}>
                    {checked && <CheckIcon />}
                  </span>
                  <span className="text-sm text-foreground">{label}</span>
                </label>
              ))}
            </div>
          }
        />
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">受控用法</h2>
        <CodeBlock
          language="tsx"
          code={`const [selected, setSelected] = useState<string[]>(['active', 'pending'])

<JsonField
  valueType="checkbox"
  mode="edit"
  text={selected}
  valueEnum={{
    active:  { text: 'Active',  status: 'success' },
    pending: { text: 'Pending', status: 'warning' },
    closed:  { text: 'Closed',  status: 'error'   },
  }}
  fieldProps={{
    value:    selected,
    onChange: (vals: string[]) => setSelected(vals),
  }}
/>`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">远端选项</h2>
        <CodeBlock
          language="tsx"
          code={`<JsonField
  valueType="checkbox"
  mode="edit"
  valueEnum={{ type: 'remote', url: '/api/permissions', cacheKey: 'perm-list' }}
  fieldProps={{ value: selectedPerms, onChange: setSelectedPerms }}
/>`}
        />
      </section>

      <Callout variant="warning" title="editOnlyMode">
        Checkbox 只在 <code>mode="edit"</code> 时渲染，不响应 <code>mode="update"</code>。
      </Callout>
    </div>
  )
}
