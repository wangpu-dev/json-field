import { FieldDemo, ModeSplitDemo } from '@/components/demo/FieldDemo'
import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'FieldPassword' }

export default function FieldPasswordPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">FieldPassword</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          密码字段。读模式永远显示 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">••••••••</code>，
          编辑模式提供眼睛图标切换明文/密文显示。
        </p>
      </div>

      <FieldDemo
        title="基础用法"
        description="password / read + edit"
        code={`<JsonField valueType="password" mode="read" text="secret123" />

<JsonField
  valueType="password"
  mode="edit"
  fieldProps={{ value: password, onChange: (e) => setPassword(e.target.value) }}
/>`}
      >
        <ModeSplitDemo
          readNode={
            <span className="font-mono text-sm tracking-widest text-muted-foreground">••••••••</span>
          }
          editNode={
            <div className="relative w-44">
              <input
                type="password"
                defaultValue="secret123"
                className="flex h-8 w-full rounded-md border border-input bg-background px-3 pr-10 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button type="button" className="absolute inset-y-0 right-2 flex items-center text-muted-foreground">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </button>
            </div>
          }
        />
      </FieldDemo>

      <Callout variant="tip" title="读模式不暴露长度">
        无论实际密码有多长，读模式一律显示固定 8 个点，不泄漏密码长度信息。
      </Callout>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">表单场景</h2>
        <CodeBlock
          language="tsx"
          code={`// 新建/修改密码表单
<JsonField
  valueType="password"
  mode="edit"
  fieldProps={{
    value:       form.password,
    onChange:    (e) => form.setPassword(e.target.value),
    autoComplete: 'new-password',
    minLength:   8,
  }}
/>`}
        />
      </section>
    </div>
  )
}
