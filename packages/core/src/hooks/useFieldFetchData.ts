import { useState, useMemo, useRef } from 'react'
import useSWR from 'swr'
import type {
  RequestFn,
  ValueEnumType,
  ValueEnumStatic,
  ValueEnumRemoteConfig,
  ValueEnumLazy,
  RequestOption,
} from '../schema'
import { valueEnumToOptions } from '../utils/parseValueEnum'

// ─── Type guards ──────────────────────────────────────────────────────────────

function isRemoteConfig(v: unknown): v is ValueEnumRemoteConfig {
  return typeof v === 'object' && v !== null && (v as any).type === 'remote'
}

function isLazyFn(v: unknown): v is ValueEnumLazy {
  return typeof v === 'function' && !(v as any).type
}

function isStaticEnum(v: unknown): v is ValueEnumStatic {
  return (
    (typeof v === 'object' && v !== null && !isRemoteConfig(v)) ||
    v instanceof Map
  )
}

// ─── Remote config fetcher ────────────────────────────────────────────────────

async function fetchRemoteConfig(
  cfg:     ValueEnumRemoteConfig,
  params?: Record<string, any>,
): Promise<OptionItem[]> {
  const mergedParams = { ...cfg.params, ...params }

  let url = cfg.url
  const init: RequestInit = {
    method:  cfg.method,
    headers: { 'Content-Type': 'application/json', ...(cfg.headers ?? {}) },
  }

  if (cfg.method === 'GET') {
    const qs = new URLSearchParams(mergedParams as any).toString()
    if (qs) url = `${url}?${qs}`
  } else {
    init.body = JSON.stringify(mergedParams)
  }

  const res  = await fetch(url, init)
  if (!res.ok) throw new Error(`[json-field] Remote valueEnum fetch failed: ${res.status} ${url}`)
  const raw  = await res.json()

  // Optional transform (reshape raw response)
  const data: any[] = cfg.transform ? cfg.transform(raw) : (Array.isArray(raw) ? raw : Object.values(raw))

  const labelKey  = cfg.labelKey  ?? 'label'
  const valueKey  = cfg.valueKey  ?? 'value'
  const statusKey = cfg.statusKey
  const colorKey  = cfg.colorKey

  return data.map((item: any) => ({
    label:  item[labelKey] ?? item.label ?? String(item[valueKey]),
    value:  item[valueKey] ?? item.value,
    status: statusKey ? item[statusKey] : undefined,
    color:  colorKey  ? item[colorKey]  : undefined,
  }))
}

// ─── Types ────────────────────────────────────────────────────────────────────

type OptionItem = Omit<RequestOption, 'options'> & { label: any; value: any }

interface UseFieldFetchDataOptions {
  valueEnum?:    ValueEnumType
  request?:      RequestFn
  params?:       Record<string, any>
  proFieldKey?:  string
  debounceTime?: number
  fieldProps?:   Record<string, any>
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useFieldFetchData(opts: UseFieldFetchDataOptions): [
  loading:    boolean,
  options:    OptionItem[],
  fetchData:  (keyword?: string) => void,
  resetData:  () => void,
] {
  const { valueEnum, request, params, proFieldKey, debounceTime = 0 } = opts

  const [keywords, setKeywords]   = useState<string | undefined>()
  const timerRef                   = useRef<ReturnType<typeof setTimeout>>()

  // ── Derive stable SWR key ────────────────────────────────────────────────
  const swrMode: 'none' | 'request' | 'remote' | 'lazy' =
    request               ? 'request'
    : isRemoteConfig(valueEnum) ? 'remote'
    : isLazyFn(valueEnum)       ? 'lazy'
    : 'none'

  const cacheKey = useMemo(() => {
    if (swrMode === 'none') return null
    const base = proFieldKey ?? (
      swrMode === 'remote'
        ? (valueEnum as ValueEnumRemoteConfig).url
        : swrMode === 'request'
        ? 'request-fn'
        : 'lazy-fn'
    )
    return [base, params, keywords]
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swrMode, proFieldKey, params, keywords])

  // ── Fetcher function ────────────────────────────────────────────────────
  const fetcher = useMemo(() => {
    if (swrMode === 'request') {
      return ([, p, kw]: [string, Record<string, any> | undefined, string | undefined]) =>
        (request as RequestFn)({ ...(p ?? {}), keywords: kw }, opts) as Promise<OptionItem[]>
    }
    if (swrMode === 'remote') {
      return ([, p]: [string, Record<string, any> | undefined, string | undefined]) =>
        fetchRemoteConfig(valueEnum as ValueEnumRemoteConfig, p)
    }
    if (swrMode === 'lazy') {
      return ([, p]: [string, Record<string, any> | undefined, string | undefined]) =>
        (valueEnum as ValueEnumLazy)(p ?? {}).then((staticEnum) =>
          valueEnumToOptions(staticEnum) as OptionItem[],
        )
    }
    return null
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swrMode])

  // ── SWR fetch ───────────────────────────────────────────────────────────
  const { data, isValidating, mutate } = useSWR<OptionItem[]>(
    cacheKey,
    fetcher as any,
    {
      revalidateIfStale:     true,
      revalidateOnFocus:     false,
      revalidateOnReconnect: false,
      shouldRetryOnError:    false,
    },
  )

  // ── Static options from plain valueEnum ─────────────────────────────────
  const staticOptions = useMemo<OptionItem[]>(() => {
    if (!valueEnum || !isStaticEnum(valueEnum)) return []
    return valueEnumToOptions(valueEnum) as OptionItem[]
  }, [valueEnum])

  // ── Actions ─────────────────────────────────────────────────────────────
  const fetchData = (keyword?: string) => {
    if (debounceTime > 0) {
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setKeywords(keyword), debounceTime)
    } else {
      setKeywords(keyword)
    }
  }

  const resetData = () => {
    setKeywords(undefined)
    void mutate([], false)
  }

  const options = swrMode === 'none'
    ? staticOptions
    : ((data as OptionItem[] | undefined) ?? [])

  return [isValidating, options, fetchData, resetData]
}
