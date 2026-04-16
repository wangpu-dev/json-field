import type { FieldMode } from '../schema'

/** mode === 'read' */
export const isReadMode = (mode: FieldMode | undefined): boolean =>
  mode === 'read'

/** mode === 'edit' || mode === 'update' — most interactive fields */
export const isEditOrUpdateMode = (mode: FieldMode | undefined): boolean =>
  mode === 'edit' || mode === 'update'

/**
 * mode === 'edit' only — strict edit gate.
 * Radio / Checkbox / Cascader / TreeSelect do NOT respond to 'update'
 * to preserve editable-table row-update semantics.
 */
export const isEditOnlyMode = (mode: FieldMode | undefined): boolean =>
  mode === 'edit'
