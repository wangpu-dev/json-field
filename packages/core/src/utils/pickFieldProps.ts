/**
 * Keys that belong to the json-field protocol layer and must NOT be forwarded
 * to underlying UI components (e.g. shadcn Input / Select).
 * Mirrors ProField's `pickProProps` exclusion list.
 */
const FIELD_PROTOCOL_KEYS = new Set([
  'valueType', 'request', 'formItemRender', 'render', 'text',
  'formItemProps', 'valueEnum', 'fieldProps', 'isDefaultDom',
  'groupProps', 'contentRender', 'submitterProps', 'submitter',
  'emptyText', 'proFieldKey', 'mode', 'readonly', 'light', 'label',
  'params', 'debounceTime',
])

export function pickFieldProps(
  props:           Record<string, any>,
  allowAllKeys     = false,
): Record<string, any> {
  if (allowAllKeys) return { ...props }

  const result: Record<string, any> = {}
  for (const key of Object.keys(props)) {
    if (!FIELD_PROTOCOL_KEYS.has(key)) {
      result[key] = props[key]
    }
  }
  return result
}
