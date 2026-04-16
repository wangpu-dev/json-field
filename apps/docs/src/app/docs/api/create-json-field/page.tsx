import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'createJsonField' }

export default function CreateJsonFieldPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">createJsonField()</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          工厂函数，从渲染策略生成一个 ForwardRef 字段组件。
          等价于 ProField 中的 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">createProField()</code>。
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">签名</h2>
        <CodeBlock
          language="ts"
          code={`// 双管道形式（读/写分离）
createJsonField(render: { renderRead: FieldRenderText; renderEdit: FieldRenderText })

// 单管道形式（读写共用同一函数）
createJsonField(render: FieldRenderText)

type FieldRenderText = (
  text:         any,
  valueType:    ValueTypeInput,
  props:        FieldRenderProps,
  valueTypeMap: Record<string, FieldTypeRenderer>,
) => React.ReactNode`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">使用默认管道（推荐）</h2>
        <CodeBlock
          language="tsx"
          code={`import { createJsonField, renderRead, renderEdit } from "@json-field/core"

// 基于内置管道，只拦截特定 valueType
export const MyField = createJsonField({
  renderRead: (text, valueType, props, map) => {
    if (valueType === 'rating') return <StarRatingRead text={text} />
    return renderRead(text, valueType, props, map)   // fallback 到内置
  },
  renderEdit: (text, valueType, props, map) => {
    if (valueType === 'rating') return <StarRatingEdit {...props} />
    return renderEdit(text, valueType, props, map)
  },
})`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">完全自定义管道</h2>
        <CodeBlock
          language="tsx"
          code={`// 白板模式：完全控制 valueType 路由
export const LightField = createJsonField((text, valueType, props) => {
  // props.mode 告诉你当前模式
  if (props.mode === 'read') {
    return <span className="text-sm">{text ?? props.emptyText}</span>
  }
  return <input value={text} {...props.fieldProps} />
})`}
        />
      </section>

      <Callout variant="warning" title="六条协议不变量">
        工厂函数在调用你的渲染函数之前已完成：空值守卫、readonly 覆盖、onChange 注入。
        你的渲染函数收到的 <code>props.mode</code> 已是最终生效的模式。
      </Callout>
    </div>
  )
}
