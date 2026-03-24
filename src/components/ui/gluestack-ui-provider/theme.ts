const SCALE_KEYS = [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

type ColorScale = Record<(typeof SCALE_KEYS)[number], string>;

const hexToRgbString = (hexColor: string): string => {
  const sanitizedHex = hexColor.replace("#", "");
  const red = Number.parseInt(sanitizedHex.slice(0, 2), 16);
  const green = Number.parseInt(sanitizedHex.slice(2, 4), 16);
  const blue = Number.parseInt(sanitizedHex.slice(4, 6), 16);

  return `${red} ${green} ${blue}`;
};

const buildScale = (hexValues: readonly string[]): ColorScale => {
  return Object.fromEntries(
    SCALE_KEYS.map((scale, index) => [scale, hexValues[index]])
  ) as ColorScale;
};

/**
 * Brand Colors
 * Primary: #2563EB (clear action blue)
 * Accent: #F59E0B (warm emphasis)
 * Background Dark: #08111F (deep navy background)
 */
const PRIMARY_DARK: readonly string[] = [
  "#0b1630",
  "#0f1d3f",
  "#132856",
  "#17336c",
  "#1b3e83",
  "#1e4a99",
  "#1d4ed8",
  "#2563eb",
  "#3b82f6",
  "#60a5fa",
  "#93c5fd",
  "#dbeafe",
] as const;

const PRIMARY_LIGHT: readonly string[] = [
  "#eff6ff",
  "#dbeafe",
  "#bfdbfe",
  "#93c5fd",
  "#60a5fa",
  "#3b82f6",
  "#2563eb",
  "#1d4ed8",
  "#1e40af",
  "#1e3a8a",
  "#172554",
  "#0f172a",
] as const;

const SECONDARY_DARK: readonly string[] = [
  "#08111f",
  "#0d1628",
  "#111e31",
  "#16253b",
  "#1c2d46",
  "#243854",
  "#2e4666",
  "#3b587c",
  "#56719b",
  "#748cb4",
  "#a4b6d3",
  "#d7e0f0",
] as const;

const SECONDARY_LIGHT: readonly string[] = [
  "#ffffff",
  "#f8fafc",
  "#f1f5f9",
  "#e2e8f0",
  "#cbd5e1",
  "#94a3b8",
  "#64748b",
  "#475569",
  "#334155",
  "#1e293b",
  "#0f172a",
  "#020617",
] as const;

const TERTIARY_DARK: readonly string[] = [
  "#1b0c02",
  "#241003",
  "#341608",
  "#4a220b",
  "#65300d",
  "#7c3e10",
  "#9a5b16",
  "#c97a1a",
  "#f59e0b",
  "#fdba4d",
  "#fcd34d",
  "#fef3c7",
] as const;

const TERTIARY_LIGHT: readonly string[] = [
  "#fafaf9",
  "#f5f5f4",
  "#e7e5e4",
  "#d6d3d1",
  "#a8a29e",
  "#78716c",
  "#57534e",
  "#44403c",
  "#292524",
  "#1c1917",
  "#0c0a09",
  "#0a0806",
] as const;

const ERROR_DARK: readonly string[] = [
  "#450a0a",
  "#651515",
  "#7f1d1d",
  "#991b1b",
  "#b91c1c",
  "#dc2626",
  "#f87171",
  "#fca5a5",
  "#fecaca",
  "#fee2e2",
  "#fef2f2",
  "#fff5f5",
] as const;

const ERROR_LIGHT: readonly string[] = [
  "#fef2f2",
  "#fee2e2",
  "#fecaca",
  "#fca5a5",
  "#f87171",
  "#ef4444",
  "#dc2626",
  "#b91c1c",
  "#991b1b",
  "#7f1d1d",
  "#651515",
  "#450a0a",
] as const;

const SUCCESS_DARK: readonly string[] = [
  "#052e16",
  "#124126",
  "#14532d",
  "#166534",
  "#15803d",
  "#16a34a",
  "#4ade80",
  "#86efac",
  "#bbf7d0",
  "#dcfce7",
  "#f0fdf4",
  "#f7fff9",
] as const;

const SUCCESS_LIGHT: readonly string[] = [
  "#f0fdf4",
  "#dcfce7",
  "#bbf7d0",
  "#86efac",
  "#4ade80",
  "#22c55e",
  "#16a34a",
  "#15803d",
  "#166534",
  "#14532d",
  "#124126",
  "#052e16",
] as const;

const WARNING_DARK: readonly string[] = [
  "#451a03",
  "#5f2f10",
  "#78350f",
  "#92400e",
  "#b45309",
  "#d97706",
  "#fbbf24",
  "#fcd34d",
  "#fde68a",
  "#fef3c7",
  "#fffbeb",
  "#fffdf5",
] as const;

const WARNING_LIGHT: readonly string[] = [
  "#fffbeb",
  "#fef3c7",
  "#fde68a",
  "#fcd34d",
  "#fbbf24",
  "#f59e0b",
  "#d97706",
  "#b45309",
  "#92400e",
  "#78350f",
  "#5f2f10",
  "#451a03",
] as const;

const INFO_DARK: readonly string[] = [
  "#082f49",
  "#0b3c5c",
  "#0c4a6e",
  "#075985",
  "#0369a1",
  "#0284c7",
  "#38bdf8",
  "#7dd3fc",
  "#bae6fd",
  "#e0f2fe",
  "#f0f9ff",
  "#f7fcff",
] as const;

const INFO_LIGHT: readonly string[] = [
  "#f0f9ff",
  "#e0f2fe",
  "#bae6fd",
  "#7dd3fc",
  "#38bdf8",
  "#0ea5e9",
  "#0284c7",
  "#0369a1",
  "#075985",
  "#0c4a6e",
  "#0b3c5c",
  "#082f49",
] as const;

const TYPOGRAPHY_DARK: readonly string[] = [
  "#08111f",
  "#0d1628",
  "#16253b",
  "#243854",
  "#3b587c",
  "#56719b",
  "#748cb4",
  "#a4b6d3",
  "#c4d0e3",
  "#dde5f0",
  "#f5f7fb",
  "#ffffff",
] as const;

const TYPOGRAPHY_LIGHT: readonly string[] = [
  "#f8fafc",
  "#f1f5f9",
  "#e2e8f0",
  "#cbd5e1",
  "#94a3b8",
  "#64748b",
  "#475569",
  "#334155",
  "#1e293b",
  "#0f172a",
  "#020617",
  "#121616",
] as const;

const OUTLINE_DARK: readonly string[] = [
  "#08111f",
  "#0d1628",
  "#16253b",
  "#1c2d46",
  "#243854",
  "#2e4666",
  "#3b587c",
  "#56719b",
  "#748cb4",
  "#94a3b8",
  "#bcc7da",
  "#e2e8f0",
] as const;

const OUTLINE_LIGHT: readonly string[] = [
  "#f8fafc",
  "#f1f5f9",
  "#e2e8f0",
  "#cbd5e1",
  "#94a3b8",
  "#64748b",
  "#475569",
  "#334155",
  "#1e293b",
  "#0f172a",
  "#020617",
  "#121616",
] as const;

const BACKGROUND_DARK: readonly string[] = [
  "#08111f",
  "#0d1628",
  "#111e31",
  "#16253b",
  "#1c2d46",
  "#243854",
  "#2e4666",
  "#3b587c",
  "#56719b",
  "#748cb4",
  "#a4b6d3",
  "#d7e0f0",
] as const;

const BACKGROUND_LIGHT: readonly string[] = [
  "#f8fafc",
  "#ffffff",
  "#f1f5f9",
  "#e2e8f0",
  "#cbd5e1",
  "#94a3b8",
  "#64748b",
  "#475569",
  "#334155",
  "#1e293b",
  "#0f172a",
  "#020617",
] as const;

/**
 * Semantic theme values for the app
 * Used by navigation and other JS-based consumers
 */
export const APP_THEME = {
  dark: {
    background: "#08111F",
    border: "#1C2D46",
    primary: "#2563EB",
    surface: "#0D1628",
    textMuted: "#94A3B8",
    textStrong: "#FFFFFF",
  },
  light: {
    background: "#F8FAFC",
    border: "#CBD5E1",
    primary: "#2563EB",
    surface: "#ffffff",
    textMuted: "#64748B",
    textStrong: "#0F172A",
  },
} as const;

/**
 * Type for Gluestack theme tokens
 */
type ThemeTokens = {
  // Primary scale
  '--color-primary-0': string;
  '--color-primary-50': string;
  '--color-primary-100': string;
  '--color-primary-200': string;
  '--color-primary-300': string;
  '--color-primary-400': string;
  '--color-primary-500': string;
  '--color-primary-600': string;
  '--color-primary-700': string;
  '--color-primary-800': string;
  '--color-primary-900': string;
  '--color-primary-950': string;
  // Secondary scale
  '--color-secondary-0': string;
  '--color-secondary-50': string;
  '--color-secondary-100': string;
  '--color-secondary-200': string;
  '--color-secondary-300': string;
  '--color-secondary-400': string;
  '--color-secondary-500': string;
  '--color-secondary-600': string;
  '--color-secondary-700': string;
  '--color-secondary-800': string;
  '--color-secondary-900': string;
  '--color-secondary-950': string;
  // Tertiary scale
  '--color-tertiary-50': string;
  '--color-tertiary-100': string;
  '--color-tertiary-200': string;
  '--color-tertiary-300': string;
  '--color-tertiary-400': string;
  '--color-tertiary-500': string;
  '--color-tertiary-600': string;
  '--color-tertiary-700': string;
  '--color-tertiary-800': string;
  '--color-tertiary-900': string;
  '--color-tertiary-950': string;
  // Error scale
  '--color-error-0': string;
  '--color-error-50': string;
  '--color-error-100': string;
  '--color-error-200': string;
  '--color-error-300': string;
  '--color-error-400': string;
  '--color-error-500': string;
  '--color-error-600': string;
  '--color-error-700': string;
  '--color-error-800': string;
  '--color-error-900': string;
  '--color-error-950': string;
  // Success scale
  '--color-success-0': string;
  '--color-success-50': string;
  '--color-success-100': string;
  '--color-success-200': string;
  '--color-success-300': string;
  '--color-success-400': string;
  '--color-success-500': string;
  '--color-success-600': string;
  '--color-success-700': string;
  '--color-success-800': string;
  '--color-success-900': string;
  '--color-success-950': string;
  // Warning scale
  '--color-warning-0': string;
  '--color-warning-50': string;
  '--color-warning-100': string;
  '--color-warning-200': string;
  '--color-warning-300': string;
  '--color-warning-400': string;
  '--color-warning-500': string;
  '--color-warning-600': string;
  '--color-warning-700': string;
  '--color-warning-800': string;
  '--color-warning-900': string;
  '--color-warning-950': string;
  // Info scale
  '--color-info-0': string;
  '--color-info-50': string;
  '--color-info-100': string;
  '--color-info-200': string;
  '--color-info-300': string;
  '--color-info-400': string;
  '--color-info-500': string;
  '--color-info-600': string;
  '--color-info-700': string;
  '--color-info-800': string;
  '--color-info-900': string;
  '--color-info-950': string;
  // Typography scale
  '--color-typography-0': string;
  '--color-typography-50': string;
  '--color-typography-100': string;
  '--color-typography-200': string;
  '--color-typography-300': string;
  '--color-typography-400': string;
  '--color-typography-500': string;
  '--color-typography-600': string;
  '--color-typography-700': string;
  '--color-typography-800': string;
  '--color-typography-900': string;
  '--color-typography-950': string;
  // Outline scale
  '--color-outline-0': string;
  '--color-outline-50': string;
  '--color-outline-100': string;
  '--color-outline-200': string;
  '--color-outline-300': string;
  '--color-outline-400': string;
  '--color-outline-500': string;
  '--color-outline-600': string;
  '--color-outline-700': string;
  '--color-outline-800': string;
  '--color-outline-900': string;
  '--color-outline-950': string;
  // Background scale
  '--color-background-0': string;
  '--color-background-50': string;
  '--color-background-100': string;
  '--color-background-200': string;
  '--color-background-300': string;
  '--color-background-400': string;
  '--color-background-500': string;
  '--color-background-600': string;
  '--color-background-700': string;
  '--color-background-800': string;
  '--color-background-900': string;
  '--color-background-950': string;
  // Special tokens
  '--color-indicator-primary': string;
  '--color-indicator-info': string;
  '--color-indicator-error': string;
  '--color-background-error': string;
  '--color-background-info': string;
  '--color-background-muted': string;
  '--color-background-success': string;
  '--color-background-warning': string;
};

/**
 * Build CSS variable tokens for Gluestack/NativeWind
 */
const buildThemeTokens = (
  primary: readonly string[],
  secondary: readonly string[],
  tertiary: readonly string[],
  error: readonly string[],
  success: readonly string[],
  warning: readonly string[],
  info: readonly string[],
  typography: readonly string[],
  outline: readonly string[],
  background: readonly string[]
): ThemeTokens => {
  const primaryScale = buildScale(primary);
  const secondaryScale = buildScale(secondary);
  const tertiaryScale = buildScale(tertiary);
  const errorScale = buildScale(error);
  const successScale = buildScale(success);
  const warningScale = buildScale(warning);
  const infoScale = buildScale(info);
  const typographyScale = buildScale(typography);
  const outlineScale = buildScale(outline);
  const backgroundScale = buildScale(background);

  return {
    ...Object.fromEntries(
      Object.entries(primaryScale).map(([key, value]) => [
        `--color-primary-${key}`,
        hexToRgbString(value),
      ])
    ),
    ...Object.fromEntries(
      Object.entries(secondaryScale).map(([key, value]) => [
        `--color-secondary-${key}`,
        hexToRgbString(value),
      ])
    ),
    ...Object.fromEntries(
      Object.entries(tertiaryScale).map(([key, value]) => [
        `--color-tertiary-${key}`,
        hexToRgbString(value),
      ])
    ),
    ...Object.fromEntries(
      Object.entries(errorScale).map(([key, value]) => [
        `--color-error-${key}`,
        hexToRgbString(value),
      ])
    ),
    ...Object.fromEntries(
      Object.entries(successScale).map(([key, value]) => [
        `--color-success-${key}`,
        hexToRgbString(value),
      ])
    ),
    ...Object.fromEntries(
      Object.entries(warningScale).map(([key, value]) => [
        `--color-warning-${key}`,
        hexToRgbString(value),
      ])
    ),
    ...Object.fromEntries(
      Object.entries(infoScale).map(([key, value]) => [
        `--color-info-${key}`,
        hexToRgbString(value),
      ])
    ),
    ...Object.fromEntries(
      Object.entries(typographyScale).map(([key, value]) => [
        `--color-typography-${key}`,
        hexToRgbString(value),
      ])
    ),
    ...Object.fromEntries(
      Object.entries(outlineScale).map(([key, value]) => [
        `--color-outline-${key}`,
        hexToRgbString(value),
      ])
    ),
    ...Object.fromEntries(
      Object.entries(backgroundScale).map(([key, value]) => [
        `--color-background-${key}`,
        hexToRgbString(value),
      ])
    ),
    // Special indicator tokens
    "--color-indicator-primary": hexToRgbString(primary[6]), // 600 - brand color
    "--color-indicator-info": hexToRgbString(info[6]),
    "--color-indicator-error": hexToRgbString(error[6]),
    // Background semantic tokens
    "--color-background-error": hexToRgbString(error[1]), // 50
    "--color-background-info": hexToRgbString(info[1]),
    "--color-background-muted": hexToRgbString(background[1]),
    "--color-background-success": hexToRgbString(success[1]),
    "--color-background-warning": hexToRgbString(warning[1]),
  } as ThemeTokens;
};

/**
 * Tokens for GluestackUIProvider
 * These are injected as CSS variables via nativewind vars()
 */
export const GLUESTACK_THEME_TOKENS: { dark: ThemeTokens; light: ThemeTokens } = {
  dark: buildThemeTokens(
    PRIMARY_DARK,
    SECONDARY_DARK,
    TERTIARY_DARK,
    ERROR_DARK,
    SUCCESS_DARK,
    WARNING_DARK,
    INFO_DARK,
    TYPOGRAPHY_DARK,
    OUTLINE_DARK,
    BACKGROUND_DARK
  ),
  light: buildThemeTokens(
    PRIMARY_LIGHT,
    SECONDARY_LIGHT,
    TERTIARY_LIGHT,
    ERROR_LIGHT,
    SUCCESS_LIGHT,
    WARNING_LIGHT,
    INFO_LIGHT,
    TYPOGRAPHY_LIGHT,
    OUTLINE_LIGHT,
    BACKGROUND_LIGHT
  ),
};

/**
 * Get tab bar palette for React Navigation
 */
export const getTabBarPalette = (mode: "light" | "dark") => {
  const theme = APP_THEME[mode];

  return {
    activeTintColor: theme.primary,
    backgroundColor: theme.surface,
    borderTopColor: theme.border,
    inactiveTintColor: theme.textMuted,
    sceneBackgroundColor: theme.background,
  };
};
