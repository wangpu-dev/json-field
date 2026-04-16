import { CodeBlock }  from '@/components/code/CodeBlock'
import { PropTable }  from '@/components/ui/PropTable'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Hooks' }

const FETCH_OPTS = [
  { name: 'valueEnum',    type: 'ValueEnumType',       description: '静态 enum、远端配置对象或懒加载函数。' },
  { name: 'request',      type: 'RequestFn',            description: '原始 request prop，支持 keyword 搜索。' },
  { name: 'params',       type: 'Record<string, any>',  description: '传入 request / remote config 的额外参数，变化时自动重新请求。' },
  { name: 'proFieldKey',  type: 'string',               description: 'SWR 缓存 key。' },
  { name: 'debounceTime', type: 'number', default: '0', description: '防抖延迟（ms）。' },
]

export default function HooksPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">Hooks</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          json-field 内部 hook，也可在自定义字段组件中复用。
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">useFieldFetchData</h2>
        <p className="text-sm text-muted-foreground">
          统一的数据加载 hook，自动识别 valueEnum 的三种形式（静态 / 远端配置 / 懒加载函数）和
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">request</code> prop，
          通过 SWR 管理缓存。
        </p>

        <CodeBlock
          language="ts"
          code={`import { useFieldFetchData } from "@json-field/core"

const [loading, options, fetchData, resetData] = useFieldFetchData({
  valueEnum,
  request,
  params,
  proFieldKey,
  debounceTime,
})

// loading    — 是否正在加载
// options    — OptionItem[]，包含 { label, value, disabled?, status?, color? }
// fetchData  — (keyword?: string) => void，触发关键字搜索
// resetData  — () => void，清空并重置`}
        />

        <PropTable rows={FETCH_OPTS} />

        <Callout variant="info" title="返回值格式">
          <code>options</code> 的每一项为：
          <code>{`{ label: any; value: string | number | boolean; disabled?: boolean; status?: string; color?: string }`}</code>
        </Callout>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">在自定义字段中使用</h2>
        <CodeBlock
          language="tsx"
          code={`import { useFieldFetchData } from "@json-field/core"
import type { FieldRenderProps } from "@json-field/core"

export const MyCombobox: React.FC<FieldRenderProps> = ({
  mode, text, fieldProps, valueEnum, request, params, debounceTime, proFieldKey,
}) => {
  const [loading, options, fetchData] = useFieldFetchData({
    valueEnum, request, params, debounceTime, proFieldKey,
  })

  return (
    <div>
      {loading && <Spinner />}
      {options.map(opt => (
        <button key={String(opt.value)} onClick={() => fieldProps?.onChange?.(opt.value)}>
          {opt.label}
        </button>
      ))}
    </div>
  )
}`}
        />
      </section>
    </div>
  )
}
