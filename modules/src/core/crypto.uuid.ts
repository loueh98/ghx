const version = 4
const variant = "89ab"

const rgxSource = new RegExp(
  `[0-9a-f]{8}-[0-9a-f]{4}-${version}[0-9a-f]{3}-[${variant}][0-9a-f]{3}-[0-9a-f]{12}`
)

export const uuid = {
  version,
  variant,
  source: rgxSource,
  exact: new RegExp(`^${rgxSource.source}$`),
  glob:
    `[0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]-` +
    `[0-9a-f][0-9a-f][0-9a-f][0-9a-f]-${version}[0-9a-f][0-9a-f][0-9a-f]-` +
    `[${variant}][0-9a-f][0-9a-f][0-9a-f]-[0-9a-f][0-9a-f][0-9a-f][0-9a-f]` +
    `[0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]`,
} as const
