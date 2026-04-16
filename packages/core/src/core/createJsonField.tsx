import React, { useContext } from 'react'
import { JsonFieldContext } from '../context/JsonFieldContext'
import type {
  JsonFieldProps,
  FieldTypeRenderer,
  ValueTypeInput,
  FieldRenderProps,
} from '../schema'

// ─── Render-text function signature (same as ProField's ProFieldRenderText) ──
export type FieldRenderText = (
  text:         any,
  valueType:    ValueTypeInput,
  props:        FieldRenderProps,
  valueTypeMap: Record<string, FieldTypeRenderer>,
) => React.ReactNode

export type FieldDualRender = {
  renderRead: FieldRenderText
  renderEdit: FieldRenderText
}

function isDualRender(r: FieldRenderText | FieldDualRender): r is FieldDualRender {
  return typeof r === 'object' && r !== null && 'renderRead' in r && 'renderEdit' in r
}

/**
 * Factory that produces a ForwardRef JsonField component from a render strategy.
 * Mirrors createProField() in src/field/ProFieldCore.tsx.
 */
export function createJsonField(
  render: FieldRenderText | FieldDualRender,
): React.ForwardRefExoticComponent<JsonFieldProps & React.RefAttributes<any>> {
  const renderRead = isDualRender(render) ? render.renderRead : render
  const renderEdit = isDualRender(render) ? render.renderEdit : render

  const JsonFieldComponent: React.ForwardRefRenderFunction<any, JsonFieldProps> = (
    {
      text,
      value,
      onChange,
      valueType     = 'text',
      mode          = 'read',
      readonly,
      emptyText     = '-',
      fieldProps: restFieldProps,
      ...rest
    },
    ref,
  ) => {
    const ctx = useContext(JsonFieldContext)

    // Merge onChange into fieldProps
    const fieldProps: Record<string, any> | undefined =
      (value !== undefined || restFieldProps)
        ? {
            value,
            ...restFieldProps,
            onChange: (...args: any[]) => {
              restFieldProps?.onChange?.(...args)
              onChange?.(...args)
            },
          }
        : restFieldProps

    // Invariant ②: readonly overrides display, but value still read from original mode
    const effectiveMode = readonly ? 'read' : mode
    const dataValue =
      mode === 'edit' || mode === 'update'
        ? (fieldProps?.value ?? text ?? '')
        : (text ?? fieldProps?.value ?? '')

    const renderFn = effectiveMode === 'edit' || effectiveMode === 'update'
      ? renderEdit
      : renderRead

    const rendered = renderFn(
      dataValue,
      valueType,
      {
        ref,
        mode:     effectiveMode,
        emptyText,
        fieldProps,
        ...rest,
      } as FieldRenderProps,
      ctx.valueTypeMap,
    )

    return <React.Fragment>{rendered}</React.Fragment>
  }

  return React.forwardRef(JsonFieldComponent)
}
