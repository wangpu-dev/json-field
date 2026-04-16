import React from 'react'
import type {
  ValueTypeInput,
  ValueTypeObject,
  FieldTypeRenderer,
  FieldRenderProps,
} from '../schema'
import FieldText from '../fields/FieldText'
import FieldTextArea from '../fields/FieldTextArea'
import FieldPassword from '../fields/FieldPassword'
import FieldDigit from '../fields/FieldDigit'
import FieldSelect from '../fields/FieldSelect'
import FieldSwitch from '../fields/FieldSwitch'
import FieldRadio from '../fields/FieldRadio'
import FieldCheckbox from '../fields/FieldCheckbox'
import FieldDatePicker from '../fields/FieldDatePicker'
import FieldRangePicker from '../fields/FieldRangePicker'
import FieldMoney from '../fields/FieldMoney'
import FieldPercent from '../fields/FieldPercent'
import FieldProgress from '../fields/FieldProgress'
import FieldCode from '../fields/FieldCode'
import type { FieldRenderText } from './createJsonField'

// ─── Object-form dispatch (progress / money / percent / image) ───────────────
function renderByObject(
  text:      any,
  valueType: ValueTypeObject,
  props:     FieldRenderProps,
): React.ReactNode {
  const { type, ...typeProps } = valueType
  switch (type) {
    case 'progress': return <FieldProgress {...props} text={text} />
    case 'money':    return <FieldMoney    {...props} {...typeProps} text={text} />
    case 'percent':  return <FieldPercent  {...props} {...typeProps} text={text} />
    case 'image':    return (
      <img
        src={String(text)}
        alt=""
        style={{ width: (typeProps as any).width ?? 80 }}
        className="rounded object-cover"
      />
    )
    default:         return text as React.ReactNode
  }
}

// ─── Built-in leaf renderer (shared for read + edit) ──────────────────────────
function renderBuiltin(
  text:      any,
  valueType: string,
  props:     FieldRenderProps,
): React.ReactNode {
  switch (valueType) {
    // Text
    case 'text':     return <FieldText     {...props} text={text} />
    case 'textarea': return <FieldTextArea {...props} text={text} />
    case 'password': return <FieldPassword {...props} text={text} />
    case 'code':     return <FieldCode     {...props} text={text} language="text" />
    case 'jsonCode': return <FieldCode     {...props} text={text} language="json" />
    // Number
    case 'digit':    return <FieldDigit   {...props} text={text} />
    case 'money':    return <FieldMoney   {...props} text={text} />
    case 'percent':  return <FieldPercent {...props} text={text} />
    case 'progress': return <FieldProgress {...props} text={text} />
    // Date
    case 'date':          return <FieldDatePicker {...props} text={text} format="yyyy-MM-dd" />
    case 'dateTime':      return <FieldDatePicker {...props} text={text} format="yyyy-MM-dd HH:mm:ss" showTime />
    case 'dateWeek':      return <FieldDatePicker {...props} text={text} format="yyyy-wo" picker="week" />
    case 'dateMonth':     return <FieldDatePicker {...props} text={text} format="yyyy-MM" picker="month" />
    case 'dateQuarter':   return <FieldDatePicker {...props} text={text} format="yyyy-QQQ" picker="quarter" />
    case 'dateYear':      return <FieldDatePicker {...props} text={text} format="yyyy" picker="year" />
    case 'time':          return <FieldDatePicker {...props} text={text} format="HH:mm:ss" picker="time" />
    case 'fromNow':       return <FieldDatePicker {...props} text={text} fromNow />
    // Date range
    case 'dateRange':        return <FieldRangePicker {...props} text={text} format="yyyy-MM-dd" />
    case 'dateTimeRange':    return <FieldRangePicker {...props} text={text} format="yyyy-MM-dd HH:mm:ss" showTime />
    case 'timeRange':        return <FieldRangePicker {...props} text={text} format="HH:mm:ss" picker="time" />
    // Select / choice
    case 'select':       return <FieldSelect {...props} text={text} />
    case 'radio':        return <FieldRadio  {...props} text={text} radioType="radio" />
    case 'radioButton':  return <FieldRadio  {...props} text={text} radioType="button" />
    case 'checkbox':     return <FieldCheckbox {...props} text={text} />
    case 'switch':       return <FieldSwitch {...props} text={text} />
    case 'segmented':    return <FieldSelect {...props} text={text} segmented />
    // Display only
    case 'avatar': return (
      props.mode === 'read'
        ? <img src={String(text)} alt="" className="w-8 h-8 rounded-full object-cover" />
        : <FieldText {...props} text={text} />
    )
    case 'image': return (
      props.mode === 'read'
        ? <img src={String(text)} alt="" className="max-w-[80px] rounded object-cover" />
        : <FieldText {...props} text={text} placeholder="Image URL" />
    )
    case 'color': return (
      props.mode === 'read'
        ? (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-sm border border-border flex-none" style={{ background: String(text) }} />
            <span className="font-mono text-xs">{String(text)}</span>
          </span>
        )
        : <FieldText {...props} text={text} placeholder="#000000" />
    )
    default: return <FieldText {...props} text={text} />
  }
}

// ─── Invariant ①: empty-value guard in renderRead ────────────────────────────
export const renderRead: FieldRenderText = (
  text, valueType, props, valueTypeMap,
) => {
  const { mode = 'read', emptyText = '-', fieldProps, render } = props

  // Empty guard (not for switch/option which have meaningful falsy values)
  if (
    emptyText !== false &&
    mode === 'read' &&
    valueType !== 'option' &&
    valueType !== 'switch'
  ) {
    const isEmpty =
      typeof text !== 'boolean' &&
      typeof text !== 'number' &&
      !text

    if (isEmpty) {
      if (render) return render(text, { mode, ...fieldProps }, <>{emptyText}</>)
      return <>{emptyText}</>
    }
  }

  // Object-form valueType
  if (typeof valueType === 'object') {
    return renderByObject(text, valueType, props)
  }

  // Custom registered valueType
  const custom = valueTypeMap[valueType as string]
  if (custom?.render) {
    const dom = custom.render(text, { ...props, mode }, <>{text}</>)
    if (props.render) return props.render(text, { ...props, mode }, dom as React.JSX.Element)
    return dom
  }

  return renderBuiltin(text, valueType as string, props)
}

// ─── renderEdit: no empty guard, same dispatch ─────────────────────────────
export const renderEdit: FieldRenderText = (
  text, valueType, props, valueTypeMap,
) => {
  // Object-form
  if (typeof valueType === 'object') {
    return renderByObject(text, valueType, { ...props, mode: 'edit' })
  }

  // Custom registered
  const custom = valueTypeMap[valueType as string]
  if (custom?.formItemRender) {
    const dom = custom.formItemRender(text, props, <>{text}</>)
    if (props.formItemRender) return props.formItemRender(text, props, dom as React.JSX.Element)
    return dom
  }

  return renderBuiltin(text, valueType as string, props)
}
