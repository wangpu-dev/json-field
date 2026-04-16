import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldRadio' }

const STATUS_ENUM = { active: { text: 'Active' }, pending: { text: 'Pending' }, closed: { text: 'Closed' } }

export default function FieldRadioPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldRadio</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          单选字段。支持 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">radio</code>（圆形单选）
          和 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">radioButton</code>（按钮组）两种外观。
          遵循 <strong>editOnlyMode</strong> 门控——仅在 <code>mode="edit"</code> 下显示交互控件。
        </p>
      </div>

      <FieldDemo title="radio — 圆形单选">
        <ModeSplitDemo
          readNode={<span className="text-sm text-foreground">Active</span>}
          editNode={
            <div className="flex gap-4">
              {(['Active', 'Pending', 'Closed'] as const).map((label, i) => (
                <label key={label} className="inline-flex items-center gap-2 cursor-pointer">
                  <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${i === 0 ? 'border-primary' : 'border-input'}`}>
                    {i === 0 && <span className="w-2 h-2 rounded-full bg-primary" />}
                  </span>
                  <span className="text-sm text-foreground">{label}</span>
                </label>
              ))}
            </div>
          }
        />
      </FieldDemo>

      <FieldDemo title="radioButton — 按钮组"
        code={`<JsonField
  valueType="radioButton"
  mode="edit"
  valueEnum={STATUS_ENUM}
  fieldProps={{ value: 'active', onChange: setValue }}
/>`}
      >
        <div className="inline-flex rounded-md border border-input overflow-hidden">
          {(['Active', 'Pending', 'Closed'] as const).map((label, i) => (
            <button key={label} type="button"
              className={`px-3 py-1 text-sm border-l border-input first:border-l-0 transition-colors ${i === 0 ? 'bg-primary text-primary-foreground' : 'bg-background text-foreground hover:bg-muted'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">带 status 的 valueEnum</h2>
        <CodeBlock
          language="tsx"
          code={`const STATUS = {
  active:  { text: 'Active',  status: 'success' },
  pending: { text: 'Pending', status: 'warning' },
  closed:  { text: 'Closed',  status: 'error'   },
}

<JsonField valueType="radio" mode="edit" valueEnum={STATUS}
  fieldProps={{ value: 'active', onChange: setValue }}
/>`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">远端加载选项</h2>
        <CodeBlock
          language="tsx"
          code={`<JsonField
  valueType="radio"
  mode="edit"
  valueEnum={{ type: 'remote', url: '/api/dict/status' }}
  fieldProps={{ value: selected, onChange: setSelected }}
/>`}
        />
      </section>

      <Callout variant="warning" title="editOnlyMode">
        Radio 只在 <code>mode="edit"</code> 下渲染交互控件，<code>mode="update"</code> 时返回 null。
        读模式统一显示 valueEnum 中对应的 text。
      </Callout>
    </div>
  )
}
