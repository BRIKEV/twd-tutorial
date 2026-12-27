export const products = [
  { name: 'Notebook', price: 12 },
  { name: 'Fountain pen', price: 45 },
  { name: 'Desk lamp', price: 60 },
]

const euros = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })

export const formatPrice = (amount: number) => euros.format(amount)
