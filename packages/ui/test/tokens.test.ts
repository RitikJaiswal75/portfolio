import { color } from "../src/tokens";

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe.each(["light", "dark"] as const)("%s theme meets WCAG AA", (theme) => {
  const c = color[theme];
  it.each([
    ["text", "bg"], ["text", "surface"], ["text", "surface-sunken"], ["text", "accent-soft"],
    ["text-muted", "bg"], ["text-muted", "surface"], ["text-muted", "surface-sunken"],
    ["accent", "bg"], ["accent", "surface"], ["on-accent", "accent"], ["on-accent", "accent-hover"],
    ["signal-text", "signal-soft"],
  ] as const)("%s on %s", (fg, bg) => expect(contrast(c[fg], c[bg])).toBeGreaterThanOrEqual(4.5));

  it("control borders are visible (3:1)", () => {
    expect(contrast(c["border-strong"], c.bg)).toBeGreaterThanOrEqual(3);
  });
});
