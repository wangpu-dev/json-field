/**
 * Blueprint Design System v5 color tokens
 * Source: https://blueprintjs.com/docs/#core/colors
 *
 * These are the canonical hex values that are mapped to Tailwind CSS variables
 * in globals.css. Update here when Blueprint releases new token values.
 */

// ─── Core Blues ───────────────────────────────────────────────────────────────
export const BLUE1 = '#184A90'
export const BLUE2 = '#215DB0'
export const BLUE3 = '#2D72D2' // Primary interactive
export const BLUE4 = '#4C90F0'
export const BLUE5 = '#8ABBFF'

// ─── Greens ───────────────────────────────────────────────────────────────────
export const GREEN1 = '#165A36'
export const GREEN2 = '#1C6E42'
export const GREEN3 = '#238551' // Success
export const GREEN4 = '#32A467'
export const GREEN5 = '#72CA9B'

// ─── Reds ─────────────────────────────────────────────────────────────────────
export const RED1 = '#8E292C'
export const RED2 = '#AC2F33'
export const RED3 = '#CD4246' // Destructive / Error
export const RED4 = '#E76A6E'
export const RED5 = '#FA999C'

// ─── Oranges ──────────────────────────────────────────────────────────────────
export const ORANGE1 = '#77450D'
export const ORANGE2 = '#935610'
export const ORANGE3 = '#C87619' // Warning
export const ORANGE4 = '#EC9A3C'
export const ORANGE5 = '#FBB360'

// ─── Violets ──────────────────────────────────────────────────────────────────
export const VIOLET1 = '#5C255C'
export const VIOLET2 = '#7C3D7C'
export const VIOLET3 = '#9D3F9D' // Accent
export const VIOLET4 = '#BD6BBD'
export const VIOLET5 = '#D69FD6'

// ─── Dark Grays (Dark theme backgrounds) ─────────────────────────────────────
export const DARK_GRAY1 = '#1C2127' // Dark background base
export const DARK_GRAY2 = '#252A31' // Dark elevation 1 (card)
export const DARK_GRAY3 = '#2F343C' // Dark elevation 2
export const DARK_GRAY4 = '#383E47' // Dark elevation 3
export const DARK_GRAY5 = '#404854' // Dark elevation 4

// ─── Grays ────────────────────────────────────────────────────────────────────
export const GRAY1 = '#5F6B7C' // Muted foreground dark
export const GRAY2 = '#738091'
export const GRAY3 = '#8F99A8' // Muted foreground
export const GRAY4 = '#ABB3BF'
export const GRAY5 = '#C5CBD3' // Border light

// ─── Light Grays (Light theme backgrounds) ───────────────────────────────────
export const LIGHT_GRAY1 = '#D3D8DE' // Border
export const LIGHT_GRAY2 = '#DCE0E5'
export const LIGHT_GRAY3 = '#E5E8EB'
export const LIGHT_GRAY4 = '#EDEFF2' // Muted background
export const LIGHT_GRAY5 = '#F6F7F9' // Light background

// ─── Whites ───────────────────────────────────────────────────────────────────
export const WHITE = '#FFFFFF'

// ─── Semantic token map ───────────────────────────────────────────────────────
export const BlueprintTokens = {
  // Light mode
  light: {
    background:          WHITE,
    foreground:          DARK_GRAY1,
    card:                LIGHT_GRAY5,
    cardForeground:      DARK_GRAY1,
    popover:             WHITE,
    popoverForeground:   DARK_GRAY1,
    primary:             BLUE3,
    primaryForeground:   WHITE,
    secondary:           LIGHT_GRAY4,
    secondaryForeground: DARK_GRAY1,
    muted:               LIGHT_GRAY4,
    mutedForeground:     GRAY3,
    accent:              VIOLET3,
    accentForeground:    WHITE,
    destructive:         RED3,
    destructiveForeground: WHITE,
    success:             GREEN3,
    successForeground:   WHITE,
    warning:             ORANGE3,
    warningForeground:   WHITE,
    border:              LIGHT_GRAY1,
    input:               LIGHT_GRAY1,
    ring:                BLUE3,
  },
  // Dark mode
  dark: {
    background:          DARK_GRAY1,
    foreground:          LIGHT_GRAY5,
    card:                DARK_GRAY2,
    cardForeground:      LIGHT_GRAY5,
    popover:             DARK_GRAY2,
    popoverForeground:   LIGHT_GRAY5,
    primary:             BLUE4,
    primaryForeground:   WHITE,
    secondary:           DARK_GRAY3,
    secondaryForeground: LIGHT_GRAY5,
    muted:               DARK_GRAY3,
    mutedForeground:     GRAY2,
    accent:              VIOLET4,
    accentForeground:    WHITE,
    destructive:         RED4,
    destructiveForeground: WHITE,
    success:             GREEN4,
    successForeground:   WHITE,
    warning:             ORANGE4,
    warningForeground:   WHITE,
    border:              DARK_GRAY4,
    input:               DARK_GRAY4,
    ring:                BLUE4,
  },
} as const
