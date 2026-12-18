/**
 * LCP image priority hint.
 *
 * React 18 does not forward the camelCase `fetchPriority` prop to the DOM — it
 * logs "React does not recognize the `fetchPriority` prop" and drops the hint,
 * so the browser never sees it. Spreading the lowercase attribute passes it
 * through as a real HTML attribute with no warning.
 *
 * Usage: `<img src={...} {...highPriority} />`
 */
export const highPriority = { fetchpriority: "high" } as Record<string, string>;
