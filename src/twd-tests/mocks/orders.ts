import { twd } from 'twd-js'

import type { Note, Order } from '../../orders/types'

export const adaOrder: Order = {
  id: 1,
  customer: 'Ada Lovelace',
  product: 'Notebook',
  quantity: 3,
  unitPrice: 12,
  status: 'pending',
}

export const graceOrder: Order = {
  id: 2,
  customer: 'Grace Hopper',
  product: 'Fountain pen',
  quantity: 1,
  unitPrice: 45,
  status: 'paid',
}

export const giftNote: Note = { id: 1, orderId: 1, text: 'Customer asked for a gift receipt.' }

export const mockOrders = (orders: Order[]) =>
  twd.mockRequest('getOrders', { method: 'GET', url: '/api/orders', response: orders })

export const mockOrder = (order: Order) =>
  twd.mockRequest('getOrder', { method: 'GET', url: `/api/orders/${order.id}`, response: order })

export const mockNotes = (orderId: number, notes: Note[]) =>
  twd.mockRequest('getNotes', {
    method: 'GET',
    url: `/api/orders/${orderId}/notes`,
    response: notes,
  })
