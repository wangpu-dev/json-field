import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldSwitch' }

export default function FieldSwitchPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldSwitch</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          布尔开关字段。读模式显示 On/Off 状态（带颜色圆点），编辑模式渲染无障碍 toggle 按钮。
        </p>
      </div>

      <FieldDemo title="基础用法">
        <ModeSplitDemo
          readNode={
            <span className="inline-flex items-center gap-1.5 text-sm text-success">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              On
            </span>
          }
          editNode={
            <button type="button" role="switch" aria-checked="true"
              className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-primary transition-colors duration-200"
            >
              <span className="inline-block h-4 w-4 rounded-full bg-background shadow-lg transform translate-x-4 transition duration-200" />
            </button>
          }
        />
      </FieldDemo>

      <FieldDemo title="关闭状态">
        <ModeSplitDemo
          readNode={
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
              Off
            </span>
          }
          editNode={
            <button type="button" role="switch" aria-checked="false"
              className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-input transition-colors duration-200"
            >
              <span className="inline-block h-4 w-4 rounded-full bg-background shadow-lg transform translate-x-0 transition duration-200" />
            </button>
          }
        />
      </FieldDemo>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">自定义标签</h2>
        <CodeBlock
          language="tsx"
          code={`<JsonField
  valueType="switch"
  mode="read"
  text={true}
  fieldProps={{
    checkedChildren:   '启用',
    unCheckedChildren: '禁用',
  }}
/>`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">编辑模式绑定</h2>
        <CodeBlock
          language="tsx"
          code={`const [enabled, setEnabled] = useState(false)

<JsonField
  valueType="switch"
  mode="edit"
  fieldProps={{
    checked:  enabled,
    onChange: (val: boolean) => setEnabled(val),
  }}
/>`}
        />
      </section>

      <Callout variant="info" title="editOrUpdateMode">
        Switch 同时响应 <code>edit</code> 和 <code>update</code> 模式（不需要严格 editOnlyMode 门控）。
      </Callout>
    </div>
  )
}
