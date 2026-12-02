/** Single source of truth. `npm run tokens` turns this into src/styles/tokens.css. */
export const color = {
  light: {
    bg: "#F4F6FA",
    surface: "#FFFFFF",
    "surface-sunken": "#E9EDF5",
    text: "#14213D",
    "text-muted": "#4A5673",
    border: "#D3DAE8",
    "border-strong": "#7A86A3",
    accent: "#2547D0",
    "accent-hover": "#1B37A8",
    "accent-soft": "#E3E8FB",
    "on-accent": "#FFFFFF",
    signal: "#F2A900",
    "signal-text": "#855A00",
    "signal-soft": "#FDF0CC",
    success: "#2F6B4F",
  },
  dark: {
    bg: "#0E1628",
    surface: "#16213A",
    "surface-sunken": "#0A101F",
    text: "#E9EDF7",
    "text-muted": "#A9B4CF",
    border: "#2A3857",
    "border-strong": "#6B7AA1",
    accent: "#93A9FF",
    "accent-hover": "#B3C2FF",
    "accent-soft": "#1F2D55",
    "on-accent": "#0E1628",
    signal: "#FFC233",
    "signal-text": "#FFCF5C",
    "signal-soft": "#3A2E0E",
    success: "#7FCBA4",
  },
} as const;

export type ColorToken = keyof typeof color.light;

export const font = {
  display: "'Bricolage Grotesque Variable', 'Instrument Sans Variable', system-ui, sans-serif",
  body: "'Instrument Sans Variable', system-ui, sans-serif",
  mono: "'JetBrains Mono Variable', ui-monospace, monospace",
} as const;

/** 1.25 ratio, fluid at the top end. */
export const text = {
  xs: "0.8125rem",
  sm: "0.9375rem",
  md: "1.0625rem",
  lg: "1.3125rem",
  xl: "1.625rem",
  "2xl": "clamp(1.875rem, 1.4rem + 2vw, 2.75rem)",
  "3xl": "clamp(2.25rem, 1.2rem + 5vw, 4.75rem)",
} as const;

export const space = {
  "1": "0.25rem", "2": "0.5rem", "3": "0.75rem", "4": "1rem", "5": "1.5rem",
  "6": "2rem", "7": "3rem", "8": "4rem", "9": "6rem",
} as const;

export const radius = { sm: "4px", md: "10px", lg: "20px", pill: "999px" } as const;

export const shadow = { raised: "0 18px 40px -24px rgb(20 33 61 / 0.35)" } as const;

export const motion = { fast: "120ms", base: "220ms", slow: "520ms", ease: "cubic-bezier(.2,.7,.2,1)" } as const;
