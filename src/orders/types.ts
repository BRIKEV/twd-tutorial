export type OrderStatus = 'pending' | 'paid' | 'cancelled'

export type Order = {
  id: number
  customer: string
  product: string
  quantity: number
  unitPrice: number
  status: OrderStatus
}

export type Note = {
  id: number
  orderId: number
  text: string
}
