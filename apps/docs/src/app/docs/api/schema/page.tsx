import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Zod Schema' }

export default function SchemaPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">Zod Schema</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          json-field 的所有公共类型都由 Zod schema 定义，可用于运行时校验、推断 TypeScript 类型，以及生成 JSON Schema 文档。
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">导出一览</h2>
        <CodeBlock
          language="ts"
          code={`import {
  // Schemas
  FieldModeSchema,           // z.enum(['read', 'edit', 'update'])
  ValueEnumSchema,           // Record | Map | RemoteConfig | LazyFn
  ValueEnumStaticSchema,     // Record | Map
  ValueEnumRemoteConfigSchema, // { type: 'remote', url, ... }
  ValueEnumLazySchema,       // async (params?) => ValueEnumStatic
  ValueEnumItemSchema,       // { text, status?, color?, disabled? }
  ValueTypeObjectSchema,     // { type: 'progress'|'money'|'percent'|'image', ... }
  BuiltinValueTypeSchema,    // z.enum([...25+ types])
  ValueTypeInputSchema,      // BuiltinValueType | ValueTypeObject | string
  RequestOptionSchema,       // { label, value, disabled?, ... }
  JsonFieldPropsSchema,      // Full component props schema

  // Types (inferred from schemas)
  type FieldMode,
  type ValueEnumType,
  type ValueEnumStatic,
  type ValueEnumRemoteConfig,
  type ValueEnumLazy,
  type ValueEnumItem,
  type ValueEnumStatus,
  type ValueTypeInput,
  type ValueTypeObject,
  type BuiltinValueType,
  type RequestOption,
  type RequestFn,
  type FieldRenderProps,
  type FieldTypeRenderer,
  type JsonFieldProps,
} from "@json-field/core"`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">运行时校验</h2>
        <CodeBlock
          language="ts"
          code={`import { JsonFieldPropsSchema } from "@json-field/core"

// 校验外部传入的配置
const result = JsonFieldPropsSchema.safeParse(untrustedConfig)
if (!result.success) {
  console.error(result.error.issues)
} else {
  console.log(result.data.valueType) // 已类型安全
}`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">ValueEnumRemoteConfig 完整类型</h2>
        <CodeBlock
          language="ts"
          code={`type ValueEnumRemoteConfig = {
  type:       "remote"
  url:        string
  method?:    "GET" | "POST"     // default: "GET"
  params?:    Record<string, any>
  headers?:   Record<string, string>
  transform?: (raw: any) => any
  labelKey?:  string             // default: "label"
  valueKey?:  string             // default: "value"
  statusKey?: string
  colorKey?:  string
  cacheKey?:  string
}`}
        />
      </section>

      <Callout variant="tip" title="JSON Schema 生成">
        可以使用 <code>zod-to-json-schema</code> 包将这些 Zod schema 转换为 JSON Schema，
        用于 OpenAPI 文档或配置校验。
      </Callout>
    </div>
  )
}
