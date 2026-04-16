import React, { createContext, useContext, useMemo } from 'react'
import type { FieldTypeRenderer } from '../schema'

export interface JsonFieldContextType {
  valueTypeMap: Record<string, FieldTypeRenderer>
  locale:       string
  emptyText:    string
}

const DEFAULT_CONTEXT: JsonFieldContextType = {
  valueTypeMap: {},
  locale:       'en-US',
  emptyText:    '-',
}

export const JsonFieldContext = createContext<JsonFieldContextType>(DEFAULT_CONTEXT)

export interface JsonFieldProviderProps {
  children:      React.ReactNode
  valueTypeMap?: Record<string, FieldTypeRenderer>
  locale?:       string
  emptyText?:    string
}

export const JsonFieldProvider: React.FC<JsonFieldProviderProps> = ({
  children,
  valueTypeMap = {},
  locale       = 'en-US',
  emptyText    = '-',
}) => {
  const value = useMemo<JsonFieldContextType>(
    () => ({ valueTypeMap, locale, emptyText }),
    [valueTypeMap, locale, emptyText],
  )
  return (
    <JsonFieldContext.Provider value={value}>
      {children}
    </JsonFieldContext.Provider>
  )
}

export const useJsonFieldContext = (): JsonFieldContextType =>
  useContext(JsonFieldContext)
