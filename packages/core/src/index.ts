// ─── Main component ────────────────────────────────────────────────────────────
export { JsonField, default } from './JsonField'
export { createJsonField } from './core/createJsonField'
export { renderRead, renderEdit } from './core/renderPipeline'

// ─── Context / Provider ────────────────────────────────────────────────────────
export {
  JsonFieldProvider,
  JsonFieldContext,
  useJsonFieldContext,
} from './context/JsonFieldContext'

// ─── Field components (individually importable) ───────────────────────────────
export { default as FieldText }        from './fields/FieldText'
export { default as FieldTextArea }    from './fields/FieldTextArea'
export { default as FieldPassword }    from './fields/FieldPassword'
export { default as FieldDigit }       from './fields/FieldDigit'
export { default as FieldMoney }       from './fields/FieldMoney'
export { default as FieldPercent }     from './fields/FieldPercent'
export { default as FieldProgress }    from './fields/FieldProgress'
export { default as FieldSelect }      from './fields/FieldSelect'
export { default as FieldSwitch }      from './fields/FieldSwitch'
export { default as FieldRadio }       from './fields/FieldRadio'
export { default as FieldCheckbox }    from './fields/FieldCheckbox'
export { default as FieldDatePicker }  from './fields/FieldDatePicker'
export { default as FieldRangePicker } from './fields/FieldRangePicker'
export { default as FieldCode }        from './fields/FieldCode'

// ─── Utilities ─────────────────────────────────────────────────────────────────
export { parseValueEnum, valueEnumToOptions, toMap } from './utils/parseValueEnum'
export { pickFieldProps }  from './utils/pickFieldProps'
export { cn }              from './utils/cn'
export * from './utils/formatters'
export {
  inputBase, inputSingle, inputMulti,
  readText, readMono, readEmpty,
  badgeBase, badgeVariants,
  STATUS_BADGE,
  PROGRESS_COLOR,
} from './utils/fieldVariants'
export type { BadgeVariant } from './utils/fieldVariants'

// ─── Internal mode helpers ─────────────────────────────────────────────────────
export { isReadMode, isEditOrUpdateMode, isEditOnlyMode } from './internal/fieldMode'

// ─── Hooks ─────────────────────────────────────────────────────────────────────
export { useFieldFetchData } from './hooks/useFieldFetchData'

// ─── Types & Schemas (Zod) ─────────────────────────────────────────────────────
export type {
  FieldMode,
  ValueEnumType,
  ValueEnumStatic,
  ValueEnumItem,
  ValueEnumStatus,
  ValueEnumRemoteConfig,
  ValueEnumLazy,
  ValueTypeInput,
  ValueTypeObject,
  BuiltinValueType,
  RequestOption,
  RequestFn,
  FieldRenderProps,
  FieldTypeRenderer,
  JsonFieldProps,
} from './schema'

export {
  FieldModeSchema,
  ValueEnumSchema,
  ValueEnumStaticSchema,
  ValueEnumRemoteConfigSchema,
  ValueEnumLazySchema,
  ValueEnumItemSchema,
  ValueTypeObjectSchema,
  BuiltinValueTypeSchema,
  ValueTypeInputSchema,
  RequestOptionSchema,
  JsonFieldPropsSchema,
} from './schema'
