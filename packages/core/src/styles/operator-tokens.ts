/**
 * Operator Dark — json-field visual system
 *
 * Derived from: Refine K8S dashboard screenshot
 * Aesthetic: Developer tools / data operations dashboard
 * Mood: Precise · Trustworthy · High-information-density
 *
 * Inspiration palette: GitHub dark + Vercel + Linear + Grafana
 */

// ─── Base surfaces ─────────────────────────────────────────────────────────────
export const SURFACE_BASE     = '#0D1117'  // Root background         hsl(216,28%,7%)
export const SURFACE_1        = '#161B22'  // Card / panel            hsl(215,25%,11%)
export const SURFACE_2        = '#1C2333'  // Elevated / selected row hsl(220,29%,15%)
export const SURFACE_3        = '#21262D'  // Hover state             hsl(213,15%,16%)
export const SURFACE_OVERLAY  = '#30363D'  // Tooltip / dropdown      hsl(213,12%,21%)

// ─── Borders ──────────────────────────────────────────────────────────────────
export const BORDER_SUBTLE    = '#21262D'  // Table row separator     hsl(213,15%,16%)
export const BORDER_DEFAULT   = '#30363D'  // Input border            hsl(213,12%,21%)
export const BORDER_EMPHASIS  = '#484F58'  // Focused border          hsl(215,9%,31%)

// ─── Primary — Operator Cyan  ─────────────────────────────────────────────────
// Extracted from: logo, active nav item, chart area fill, hyperlinks, sparklines
export const CYAN_1           = '#0A3D4A'  // Cyan muted bg           hsl(192,70%,17%)
export const CYAN_2           = '#0C7792'  // Cyan dim                hsl(192,83%,30%)
export const CYAN_3           = '#22D3EE'  // Primary cyan            hsl(188,86%,53%)
export const CYAN_4           = '#67E8F9'  // Cyan highlight          hsl(187,92%,69%)
export const CYAN_5           = '#CFFAFE'  // Cyan ghost              hsl(186,97%,91%)

// ─── Text ────────────────────────────────────────────────────────────────────
export const TEXT_PRIMARY     = '#E6EDF3'  // Table values            hsl(212,38%,94%)
export const TEXT_SECONDARY   = '#8B949E'  // Column headers / muted  hsl(213,8%,59%)
export const TEXT_TERTIARY    = '#484F58'  // Disabled / placeholder  hsl(215,9%,31%)
export const TEXT_INVERSE     = '#0D1117'  // Text on bright bg

// ─── Semantic ─────────────────────────────────────────────────────────────────
// "Running" green in the screenshot
export const SUCCESS_MUTED    = '#0D3324'  // hsl(150,60%,12%)
export const SUCCESS_DEFAULT  = '#3FB950'  // hsl(127,50%,48%)
export const SUCCESS_BRIGHT   = '#56D364'  // hsl(127,57%,58%)

// Error/Danger
export const DANGER_MUTED     = '#3D0C0C'  // hsl(0,64%,14%)
export const DANGER_DEFAULT   = '#F85149'  // hsl(2,93%,63%)
export const DANGER_BRIGHT    = '#FF7B72'  // hsl(4,100%,73%)

// Warning
export const WARNING_MUTED    = '#2E1C02'  // hsl(38,90%,9%)
export const WARNING_DEFAULT  = '#D29922'  // hsl(40,72%,48%)
export const WARNING_BRIGHT   = '#E3B341'  // hsl(41,74%,57%)

// ─── Interactive link — matches cyan hyperlinks in screenshot ─────────────────
export const LINK_DEFAULT     = '#22D3EE'
export const LINK_HOVER       = '#67E8F9'

// ─── Chart / sparkline ────────────────────────────────────────────────────────
// Extracted from the teal area chart in the screenshot
export const CHART_PRIMARY    = '#22D3EE'
export const CHART_FILL_FROM  = 'rgba(34,211,238,0.25)'
export const CHART_FILL_TO    = 'rgba(34,211,238,0.00)'
export const CHART_GRID       = 'rgba(139,148,158,0.12)'

// ─── Light mode counterparts ──────────────────────────────────────────────────
// For users who prefer light theme — inspired by GitHub light
export const LIGHT_BG         = '#FFFFFF'
export const LIGHT_SURFACE_1  = '#F6F8FA'
export const LIGHT_SURFACE_2  = '#EFF1F3'
export const LIGHT_BORDER     = '#D0D7DE'
export const LIGHT_FG         = '#1F2328'
export const LIGHT_FG_MUTED   = '#656D76'
export const LIGHT_PRIMARY    = '#0969DA'   // GitHub blue (cyan reads poorly on white)
export const LIGHT_RING       = '#0969DA'

// ─── Semantic token map ───────────────────────────────────────────────────────
export const OperatorTokens = {
  dark: {
    background:          SURFACE_BASE,
    foreground:          TEXT_PRIMARY,
    card:                SURFACE_1,
    cardForeground:      TEXT_PRIMARY,
    popover:             SURFACE_OVERLAY,
    popoverForeground:   TEXT_PRIMARY,
    primary:             CYAN_3,
    primaryForeground:   TEXT_INVERSE,
    secondary:           SURFACE_3,
    secondaryForeground: TEXT_PRIMARY,
    muted:               SURFACE_3,
    mutedForeground:     TEXT_SECONDARY,
    accent:              CYAN_3,
    accentForeground:    TEXT_INVERSE,
    destructive:         DANGER_DEFAULT,
    destructiveForeground: '#FFFFFF',
    success:             SUCCESS_DEFAULT,
    successForeground:   '#FFFFFF',
    warning:             WARNING_DEFAULT,
    warningForeground:   '#FFFFFF',
    border:              BORDER_SUBTLE,
    input:               BORDER_DEFAULT,
    ring:                CYAN_3,
  },
  light: {
    background:          LIGHT_BG,
    foreground:          LIGHT_FG,
    card:                LIGHT_SURFACE_1,
    cardForeground:      LIGHT_FG,
    popover:             LIGHT_BG,
    popoverForeground:   LIGHT_FG,
    primary:             LIGHT_PRIMARY,
    primaryForeground:   '#FFFFFF',
    secondary:           LIGHT_SURFACE_2,
    secondaryForeground: LIGHT_FG,
    muted:               LIGHT_SURFACE_1,
    mutedForeground:     LIGHT_FG_MUTED,
    accent:              LIGHT_PRIMARY,
    accentForeground:    '#FFFFFF',
    destructive:         '#CF222E',
    destructiveForeground: '#FFFFFF',
    success:             '#1A7F37',
    successForeground:   '#FFFFFF',
    warning:             '#9A6700',
    warningForeground:   '#FFFFFF',
    border:              LIGHT_BORDER,
    input:               LIGHT_BORDER,
    ring:                LIGHT_PRIMARY,
  },
} as const
