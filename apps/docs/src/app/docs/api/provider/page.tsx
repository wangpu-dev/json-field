import { CodeBlock }  from '@/components/code/CodeBlock'
import { PropTable }  from '@/components/ui/PropTable'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'JsonFieldProvider' }

const PROPS = [
  { name: 'valueTypeMap', type: 'Record<string, FieldTypeRenderer>', description: '自定义 valueType → 渲染函数映射，注册后所有子树中的 JsonField 均可识别。' },
  { name: 'locale',       type: 'string', default: '"en-US"', description: '全局 locale，影响数字/日期格式化。' },
  { name: 'emptyText',    type: 'string', default: '"-"',     description: '全局默认空值占位文本，可被单个字段的 emptyText prop 覆盖。' },
  { name: 'children',     type: 'React.ReactNode', required: true, description: '' },
]

export default function ProviderPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">JsonFieldProvider</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          全局配置上下文。在应用顶层挂载一次，所有子树中的 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">JsonField</code> 实例均会继承其配置。
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Import</h2>
        <CodeBlock language="ts" code={`import { JsonFieldProvider } from "@json-field/core"`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">基础用法</h2>
        <CodeBlock
          language="tsx"
          code={`// _app.tsx 或 layout.tsx
import { JsonFieldProvider } from "@json-field/core"

export default function RootLayout({ children }) {
  return (
    <JsonFieldProvider
      locale="zh-CN"
      emptyText="暂无数据"
      valueTypeMap={{
        rating:    StarRatingRenderer,
        colorPick: ColorPickerRenderer,
      }}
    >
      {children}
    </JsonFieldProvider>
  )
}`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Props</h2>
        <PropTable rows={PROPS} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">useJsonFieldContext</h2>
        <p className="text-sm text-muted-foreground">在自定义字段内部读取全局配置：</p>
        <CodeBlock
          language="tsx"
          code={`import { useJsonFieldContext } from "@json-field/core"

function MyCustomField() {
  const { locale, emptyText, valueTypeMap } = useJsonFieldContext()
  // ...
}`}
        />
      </section>

      <Callout variant="info">
        Provider 是可选的。不挂载时所有字段使用默认值：<code>locale="en-US"</code>，<code>emptyText="-"</code>，<code>valueTypeMap={'{}'}</code>。
      </Callout>
    </div>
  )
}
