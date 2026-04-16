import { format, formatDistanceToNow } from 'date-fns'
import { enUS, zhCN, type Locale } from 'date-fns/locale'

const LOCALE_MAP: Record<string, Locale> = {
  'en-US': enUS,
  'zh-CN': zhCN,
}

export function getLocale(locale = 'en-US'): Locale {
  return LOCALE_MAP[locale] ?? enUS
}

export function formatDate(value: any, fmt = 'yyyy-MM-dd', locale?: string): string {
  if (!value) return '-'
  try {
    return format(new Date(value), fmt, { locale: getLocale(locale) })
  } catch {
    return String(value)
  }
}

export function formatFromNow(value: any, locale?: string): string {
  if (!value) return '-'
  try {
    return formatDistanceToNow(new Date(value), {
      addSuffix: true,
      locale: getLocale(locale),
    })
  } catch {
    return String(value)
  }
}

export function formatDigit(value: any, precision?: number): string {
  const num = Number(value)
  if (isNaN(num)) return String(value ?? '')
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  }).format(num)
}

export function formatMoney(
  value:     any,
  symbol     = '¥',
  precision  = 2,
  locale     = 'zh-CN',
): string {
  const num = Number(value)
  if (isNaN(num)) return String(value ?? '')
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  }).format(num)
  return symbol ? `${symbol} ${formatted}` : formatted
}

export function formatPercent(value: any, precision = 2, showSymbol = true): string {
  const num = Number(value)
  if (isNaN(num)) return String(value ?? '')
  const str = precision != null
    ? num.toFixed(precision)
    : String(num)
  return showSymbol ? `${str}%` : str
}

export function formatSecond(value: any): string {
  const sec = Number(value)
  if (isNaN(sec)) return String(value ?? '')
  const h   = Math.floor(sec / 3600)
  const m   = Math.floor((sec % 3600) / 60)
  const s   = sec % 60
  if (h > 0) return `${h}h ${m}m ${s}s`
  if (m > 0) return `${m}m ${s}s`
  return `${s}s`
}
