import { createJsonField } from './core/createJsonField'
import { renderRead, renderEdit } from './core/renderPipeline'

/**
 * JsonField — the main field-rendering component.
 *
 * Drop-in equivalent of ProField from @ant-design/pro-components,
 * re-built on shadcn/ui + Tailwind CSS + Zod protocol.
 *
 * @example
 * // Read mode
 * <JsonField text="hello" valueType="text" mode="read" />
 *
 * @example
 * // Edit mode with enum
 * <JsonField
 *   valueType="select"
 *   mode="edit"
 *   valueEnum={{ active: { text: 'Active', status: 'success' }, idle: 'Idle' }}
 *   fieldProps={{ value: 'active', onChange: (v) => console.log(v) }}
 * />
 *
 * @example
 * // Custom valueType via JsonFieldProvider
 * <JsonFieldProvider valueTypeMap={{ rating: { render: ..., formItemRender: ... } }}>
 *   <JsonField valueType="rating" text={4} mode="read" />
 * </JsonFieldProvider>
 */
export const JsonField = createJsonField({ renderRead, renderEdit })

export default JsonField
