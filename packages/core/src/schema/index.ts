import { z } from 'zod'

// ─── Mode ──────────────────────────────────────────────────────────────────────
export const FieldModeSchema = z.enum(['read', 'edit', 'update'])
export type FieldMode = z.infer<typeof FieldModeSchema>

// ─── ValueEnum item ────────────────────────────────────────────────────────────
export const ValueEnumStatusSchema = z.enum(['success', 'warning', 'error', 'default', 'processing'])
export type ValueEnumStatus = z.infer<typeof ValueEnumStatusSchema>

export const ValueEnumItemSchema = z.object({
  text:     z.any(),
  status:   ValueEnumStatusSchema.optional(),
  color:    z.string().optional(),
  disabled: z.boolean().optional(),
})
export type ValueEnumItem = z.infer<typeof ValueEnumItemSchema>

// Static enum — Record or Map
export const ValueEnumStaticSchema = z.union([
  z.record(z.string(), z.union([z.string(), z.number(), ValueEnumItemSchema])),
  z.instanceof(Map),
])
export type ValueEnumStatic = z.infer<typeof ValueEnumStaticSchema>

/**
 * Remote enum config — fetch options from a URL without writing a full request() fn.
 *
 * @example
 * valueEnum={{
 *   type:      'remote',
 *   url:       '/api/dict/status',
 *   method:    'GET',                     // optional, default 'GET'
 *   params:    { category: 'order' },     // optional query / body params
 *   headers:   { Authorization: token },  // optional extra headers
 *   transform: (data) => data.items,      // optional: reshape raw response
 *   labelKey:  'name',                    // optional: field name for label  (default 'label')
 *   valueKey:  'code',                    // optional: field name for value  (default 'value')
 *   statusKey: 'tag',                     // optional: field name for status (default 'status')
 *   cacheKey:  'order-status',            // optional: SWR cache key
 * }}
 */
export const ValueEnumRemoteConfigSchema = z.object({
  type:       z.literal('remote'),
  url:        z.string(),
  method:     z.enum(['GET', 'POST']).default('GET'),
  params:     z.record(z.string(), z.any()).optional(),
  headers:    z.record(z.string(), z.string()).optional(),
  transform:  z.function().args(z.any()).returns(z.any()).optional(),
  labelKey:   z.string().default('label'),
  valueKey:   z.string().default('value'),
  statusKey:  z.string().optional(),
  colorKey:   z.string().optional(),
  cacheKey:   z.string().optional(),
})
export type ValueEnumRemoteConfig = z.infer<typeof ValueEnumRemoteConfigSchema>

/**
 * Lazy async loader — returns a static ValueEnum after resolution.
 * Useful when you already have a fetch utility.
 *
 * @example
 * valueEnum={async () => {
 *   const res = await fetch('/api/dict/status')
 *   return res.json()  // Record<string, ValueEnumItem | string>
 * }}
 */
export const ValueEnumLazySchema = z.function()
  .args(z.record(z.string(), z.any()).optional())
  .returns(z.promise(ValueEnumStaticSchema))
export type ValueEnumLazy = z.infer<typeof ValueEnumLazySchema>

// Union of all accepted forms
export const ValueEnumSchema = z.union([
  ValueEnumStaticSchema,
  ValueEnumRemoteConfigSchema,
  ValueEnumLazySchema,
])
export type ValueEnumType = z.infer<typeof ValueEnumSchema>

// ─── Object-form valueType (progress / money / percent / image) ────────────────
export const ValueTypeObjectSchema = z.discriminatedUnion('type', [
  z.object({
    type:   z.literal('progress'),
    status: z.enum(['normal', 'active', 'success', 'exception']).optional(),
  }),
  z.object({
    type:        z.literal('money'),
    locale:      z.string().optional(),
    moneySymbol: z.boolean().optional(),
    precision:   z.number().optional(),
  }),
  z.object({
    type:       z.literal('percent'),
    showSymbol: z.union([z.boolean(), z.function().returns(z.boolean())]).optional(),
    showColor:  z.boolean().optional(),
    precision:  z.number().optional(),
  }),
  z.object({
    type:  z.literal('image'),
    width: z.number().optional(),
  }),
])
export type ValueTypeObject = z.infer<typeof ValueTypeObjectSchema>

// ─── Built-in string valueTypes ────────────────────────────────────────────────
export const BuiltinValueTypeSchema = z.enum([
  // Text
  'text', 'textarea', 'password', 'code', 'jsonCode',
  // Number
  'digit', 'digitRange', 'money', 'percent', 'second', 'progress', 'rate', 'slider',
  // Date
  'date', 'dateWeek', 'dateMonth', 'dateQuarter', 'dateYear', 'dateTime', 'fromNow',
  // Date range
  'dateRange', 'dateWeekRange', 'dateMonthRange', 'dateQuarterRange', 'dateYearRange', 'dateTimeRange',
  // Time
  'time', 'timeRange',
  // Select/Choice
  'select', 'checkbox', 'radio', 'radioButton', 'switch', 'cascader', 'treeSelect', 'segmented',
  // Display
  'image', 'avatar', 'color', 'option', 'index', 'indexBorder',
])
export type BuiltinValueType = z.infer<typeof BuiltinValueTypeSchema>

// ─── Full valueType input (string | object | custom string) ───────────────────
export const ValueTypeInputSchema = z.union([
  BuiltinValueTypeSchema,
  ValueTypeObjectSchema,
  z.string(),
])
export type ValueTypeInput = z.infer<typeof ValueTypeInputSchema>

// ─── Remote request options ────────────────────────────────────────────────────
export const RequestOptionSchema = z.object({
  label:      z.any(),
  value:      z.union([z.string(), z.number(), z.boolean()]).optional(),
  disabled:   z.boolean().optional(),
  optionType: z.enum(['optGroup', 'option']).optional(),
  options:    z.array(z.any()).optional(),
}).passthrough()
export type RequestOption = z.infer<typeof RequestOptionSchema>

export const RequestFnSchema = z.function()
  .args(z.record(z.string(), z.any()), z.any())
  .returns(z.promise(z.array(RequestOptionSchema)))
export type RequestFn = z.infer<typeof RequestFnSchema>

// ─── FieldTypeRenderer — extension slot ───────────────────────────────────────
export interface FieldRenderProps {
  mode?:          FieldMode
  fieldProps?:    Record<string, any>
  [key: string]:  any
}

export interface FieldTypeRenderer {
  render?:          (text: any, props: FieldRenderProps, dom: React.JSX.Element) => React.JSX.Element
  formItemRender?:  (text: any, props: FieldRenderProps, dom: React.JSX.Element) => React.JSX.Element
}

// ─── Main JsonField props ──────────────────────────────────────────────────────
export const JsonFieldPropsSchema = z.object({
  // Value
  text:           z.any().optional(),
  value:          z.any().optional(),
  onChange:       z.function().optional(),
  // Type & mode
  valueType:      ValueTypeInputSchema.default('text'),
  mode:           FieldModeSchema.default('read'),
  readonly:       z.boolean().optional(),
  // Appearance
  emptyText:      z.union([z.string(), z.literal(false)]).default('-'),
  className:      z.string().optional(),
  // Field-level props (pass-through to underlying UI component)
  fieldProps:     z.record(z.string(), z.any()).optional(),
  // Enum / request
  valueEnum:      ValueEnumSchema.optional(),
  request:        RequestFnSchema.optional(),
  params:         z.record(z.string(), z.any()).optional(),
  debounceTime:   z.number().default(0),
  proFieldKey:    z.string().optional(),
  // Render overrides
  render:         z.function().optional(),
  formItemRender: z.function().optional(),
  // Light mode
  light:          z.boolean().optional(),
  label:          z.any().optional(),
})
export type JsonFieldProps = z.infer<typeof JsonFieldPropsSchema>
