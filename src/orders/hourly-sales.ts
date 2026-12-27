export type HourlySales = { at: number; units: number }

const HOUR = 60 * 60 * 1000
const FIVE_YEARS = 5 * 365 * 24

/** Made-up sales, one entry per hour. The same product always gives the same numbers. */
export function hourlySales(product: string): HourlySales[] {
  const start = Date.UTC(2022, 0, 1)
  return Array.from({ length: FIVE_YEARS }, (_, hour) => ({
    at: start + hour * HOUR,
    units: 40 + 30 * Math.sin(hour / 1500 + product.length),
  }))
}
