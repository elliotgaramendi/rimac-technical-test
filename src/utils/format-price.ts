const PEN_FORMATTER = new Intl.NumberFormat('es-PE', {
  currency: 'PEN',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
  style: 'currency',
})

export function formatPrice(price: number) {
  return PEN_FORMATTER.format(price)
}
