import { CodeBlock } from '@/components/code/CodeBlock'
import { Callout }   from '@/components/ui/Callout'
import { PropTable } from '@/components/ui/PropTable'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Remote valueEnum' }

const CONFIG_PROPS = [
  { name: 'type',       type: '"remote"',          required: true,  description: '标识符，必须为字面量 "remote"' },
  { name: 'url',        type: 'string',            required: true,  description: '接口地址，支持相对路径和绝对路径' },
  { name: 'method',     type: '"GET" | "POST"',    default: '"GET"', description: 'HTTP 方法。GET 时 params 拼入 query string，POST 时作为 JSON body' },
  { name: 'params',     type: 'Record<string,any>',description: '额外参数，与组件 params prop 合并后发送' },
  { name: 'headers',    type: 'Record<string,string>', description: '额外请求头，如 Authorization' },
  { name: 'transform',  type: '(raw: any) => any[]', description: '原始响应 → 条目数组。不提供时直接使用响应（需为数组或对象的 values）' },
  { name: 'labelKey',   type: 'string',            default: '"label"',  description: '条目中作为显示文本的字段名' },
  { name: 'valueKey',   type: 'string',            default: '"value"',  description: '条目中作为选项值的字段名' },
  { name: 'statusKey',  type: 'string',            description: '条目中作为状态标记（success/warning/error…）的字段名' },
  { name: 'colorKey',   type: 'string',            description: '条目中作为自定义颜色点的字段名' },
  { name: 'cacheKey',   type: 'string',            description: 'SWR 缓存 key。相同 key 的请求共享缓存' },
]

export default function RemoteValueEnumPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">Remote valueEnum</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">valueEnum</code> 除了接受静态 Record/Map，
          还支持两种远端加载方式：<strong>配置对象</strong>（无需写 fetch 代码）和<strong>懒加载函数</strong>（完全控制）。
        </p>
      </div>

      {/* Method 1: Remote config */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">方式一：配置对象 <code className="font-mono text-sm text-primary">type: "remote"</code></h2>
        <p className="text-sm text-muted-foreground">最简单，不需要写任何 fetch 代码，json-field 内部使用 SWR 缓存。</p>

        <CodeBlock
          language="tsx"
          filename="基础用法"
          code={`<JsonField
  valueType="select"
  mode="edit"
  valueEnum={{
    type: 'remote',
    url:  '/api/dict/order-status',
  }}
  fieldProps={{ value: status, onChange: setStatus }}
/>`}
        />

        <CodeBlock
          language="tsx"
          filename="带参数 + 自定义字段名"
          code={`<JsonField
  valueType="select"
  mode="edit"
  valueEnum={{
    type:      'remote',
    url:       '/api/dict',
    params:    { category: 'order' },     // 追加到 query string
    labelKey:  'name',                    // 响应中 name 字段作为显示文本
    valueKey:  'code',                    // 响应中 code 字段作为选项值
    statusKey: 'tag',                     // 响应中 tag 字段映射到 status 点
    cacheKey:  'order-status',            // 多处复用同一份缓存
  }}
/>`}
        />

        <CodeBlock
          language="tsx"
          filename="POST + 鉴权 + 响应变换"
          code={`<JsonField
  valueType="select"
  mode="edit"
  valueEnum={{
    type:      'remote',
    url:       '/api/v2/enum/search',
    method:    'POST',
    headers:   { Authorization: \`Bearer \${token}\` },
    params:    { type: 'city', pageSize: 100 },
    transform: (raw) => raw.data.list,    // 取 data.list 作为条目数组
    labelKey:  'cityName',
    valueKey:  'cityCode',
  }}
/>`}
        />

        <Callout variant="info" title="响应格式">
          接口返回 <code>[]</code>（数组）或 <code>{"{}"}</code>（对象，取 values）均可。
          复杂响应使用 <code>transform</code> 映射到数组后再处理。
        </Callout>
      </section>

      {/* Method 2: Lazy function */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">方式二：懒加载函数</h2>
        <p className="text-sm text-muted-foreground">
          传入一个返回 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">Promise&lt;ValueEnumStatic&gt;</code> 的函数，
          适合已有封装好的请求工具。
        </p>

        <CodeBlock
          language="tsx"
          code={`import { request } from '@/utils/http'

<JsonField
  valueType="select"
  mode="edit"
  valueEnum={async (params) => {
    const res = await request.get('/api/dict/status', { params })
    // 返回标准 ValueEnum 静态格式
    return Object.fromEntries(
      res.data.map((item: any) => [item.code, {
        text:   item.name,
        status: item.tag as ValueEnumStatus,
      }])
    )
  }}
  params={{ module: 'order' }}   // params 会作为参数传入函数
  proFieldKey="order-status"     // 共享 SWR 缓存
/>`}
        />
      </section>

      {/* Method 3: Classic request (still supported) */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">方式三：request prop（仍然支持）</h2>
        <p className="text-sm text-muted-foreground">
          原始 <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">request</code> prop 不受影响，
          返回 <code>RequestOption[]</code> 格式，支持 keyword 搜索。
        </p>

        <CodeBlock
          language="tsx"
          code={`<JsonField
  valueType="select"
  mode="edit"
  request={async ({ keywords, ...params }) => {
    const res = await fetch(\`/api/users?q=\${keywords ?? ''}\`)
    return res.json()  // [{ label: 'Alice', value: 'alice' }]
  }}
  debounceTime={300}
/>`}
        />

        <Callout variant="tip" title="如何选择？">
          <ul className="space-y-1 list-none">
            <li>· 简单枚举接口 → 用 <code>valueEnum</code> 配置对象</li>
            <li>· 已有 HTTP 工具 → 用 <code>valueEnum</code> 懒加载函数</li>
            <li>· 需要 keyword 搜索 / 无限滚动 → 用 <code>request</code> prop</li>
          </ul>
        </Callout>
      </section>

      {/* Config reference */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">RemoteValueEnumConfig 属性</h2>
        <PropTable rows={CONFIG_PROPS} />
      </section>

      {/* SWR caching */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">SWR 缓存策略</h2>
        <CodeBlock
          language="tsx"
          code={`// 相同 cacheKey 的多个字段共享一次请求
<JsonField
  valueType="select"
  valueEnum={{ type: 'remote', url: '/api/dict/status', cacheKey: 'order-status' }}
  mode="read" text="active"
/>
<JsonField
  valueType="radio"
  valueEnum={{ type: 'remote', url: '/api/dict/status', cacheKey: 'order-status' }}
  mode="edit"
  fieldProps={{ value: 'active', onChange: setValue }}
/>
// ↑ 只发一次网络请求，两个字段共用缓存数据`}
        />
      </section>
    </div>
  )
}
