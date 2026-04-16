import React from 'react'
import type { ValueEnumType, ValueEnumStatic, ValueEnumItem } from '../schema'

/** Convert Record | Map → unified Map (only for static enums) */
export function toMap(valueEnum: ValueEnumStatic | ValueEnumType | undefined): Map<any, any> {
  if (!valueEnum) return new Map()
  // Remote config and lazy functions can't be converted synchronously
  if (typeof valueEnum === 'function') return new Map()
  if (typeof valueEnum === 'object' && 'type' in valueEnum && (valueEnum as any).type === 'remote') return new Map()
  if (valueEnum instanceof Map) return valueEnum
  return new Map(Object.entries(valueEnum as Record<string, any>))
}

/** Status → Tailwind dot class */
const STATUS_DOT: Record<string, string> = {
  success:    'bg-green-500',
  warning:    'bg-yellow-500',
  error:      'bg-red-500',
  default:    'bg-gray-400',
  processing: 'bg-blue-500',
  // Capitalised aliases
  Success:    'bg-green-500',
  Warning:    'bg-yellow-500',
  Error:      'bg-red-500',
  Default:    'bg-gray-400',
  Processing: 'bg-blue-500',
}

function renderSingle(
  value: any,
  map:   Map<any, any>,
  key?:  React.Key,
): React.ReactNode {
  const entry = map.get(value) ?? map.get(String(value))

  if (entry == null) {
    return <React.Fragment key={key}>{(value as any)?.label ?? value}</React.Fragment>
  }

  if (typeof entry === 'string' || typeof entry === 'number') {
    return <React.Fragment key={key}>{entry}</React.Fragment>
  }

  const item = entry as ValueEnumItem
  const dot  = item.status && STATUS_DOT[item.status]
  const node = (
    <span key={key} className="inline-flex items-center gap-1.5">
      {dot && <span className={`inline-block w-1.5 h-1.5 rounded-full flex-none ${dot}`} />}
      {item.color && !dot && (
        <span
          className="inline-block w-1.5 h-1.5 rounded-full flex-none"
          style={{ backgroundColor: item.color }}
        />
      )}
      <span>{item.text}</span>
    </span>
  )
  return node
}

/** Parse text(s) via valueEnum → decorated ReactNode */
export function parseValueEnum(
  text:      any,
  valueEnum: ValueEnumType | undefined,
): React.ReactNode {
  const map = toMap(valueEnum)

  if (Array.isArray(text)) {
    return (
      <span className="inline-flex flex-wrap gap-1">
        {text.map((v, i) => renderSingle(v, map, i))}
      </span>
    )
  }

  return renderSingle(text, map)
}

/** valueEnum → [{label, value, disabled?}] options array (static only) */
export function valueEnumToOptions(valueEnum: ValueEnumStatic): Array<{
  label:     React.ReactNode
  value:     string | number | boolean
  disabled?: boolean
}> {
  const map = toMap(valueEnum)
  const result: ReturnType<typeof valueEnumToOptions> = []

  map.forEach((entry, key) => {
    if (typeof entry === 'string' || typeof entry === 'number') {
      result.push({ label: String(entry), value: key })
    } else {
      const item = entry as ValueEnumItem
      result.push({
        label:    item.text,
        value:    key,
        disabled: item.disabled,
      })
    }
  })

  return result
}
