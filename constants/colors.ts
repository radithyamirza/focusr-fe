export const Colors = {
  primary: "#7F77DD",
  primaryDark: "#534AB7",
  secondary: "#1D9E75",
  accent: "#378ADD",
  background: "#0F0F0F",
  surface: "#1A1A1A",
  textPrimary: "#F5F5F5",
  textMuted: "#9A9A9A",
} as const;

export type ColorKey = keyof typeof Colors;
