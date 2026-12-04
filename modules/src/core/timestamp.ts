export const unixTime = {
  range: { min: 1, max: 10_000_000_000 },
  oneHour: 60 * 60,
  oneWeek: 7 * 24 * 60 * 60,
  now: () => Math.floor(Date.now() / 1_000),
  date: (t: number) => new Date(t * 1_000),
} as const
