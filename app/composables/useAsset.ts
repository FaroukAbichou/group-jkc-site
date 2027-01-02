/** Turns a picture path from the content into a full address, wherever the site is hosted. */
export function useAsset() {
  const base = useRuntimeConfig().app.baseURL
  return (path?: string | null) => (!path ? undefined : /^https?:/.test(path) ? path : base + path.replace(/^\//, ''))
}
