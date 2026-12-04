export const username = {
  len: { min: 3, max: 32 },
  rgx: /^(?=.*[a-z])[a-z0-9](?:[a-z0-9]|_(?=[a-z0-9]))*$/,
} as const
