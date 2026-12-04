const local = /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*/
const domain = /(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}/

const rgx = new RegExp(
  `^(?=.{6,254}$)(?=[^@]{1,64}@)${local.source}@${domain.source}$`
)

export const email = {
  len: { min: 6, max: 254 },
  rgx,
  glob: "*@*.*",
} as const
