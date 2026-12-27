import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { http } from '../lib/http'
import { useQuery } from '../lib/use-query'
import { ConfirmDialog } from './confirm-dialog'
import { formatPrice } from './products'
import { SalesChart } from './sales-chart'
import type { Note, Order, OrderStatus } from './types'

export function OrderPage() {
  const { id } = useParams()
  const { data: order, loading, failed, reload } = useQuery<Order>(`/orders/${id}`)
  const { data: notes } = useQuery<Note[]>(`/orders/${id}/notes`)
  const [confirming, setConfirming] = useState(false)

  if (loading) return <p role="status">Loading order…</p>
  if (failed || !order) return <p role="alert">We could not load this order.</p>

  const changeStatus = async (status: OrderStatus) => {
    setConfirming(false)
    await http.patch<Order>(`/orders/${id}`, { status })
    reload()
  }

  return (
    <>
      <div className="page-header">
        <h1>Order #{order.id}</h1>
        <span className={`badge ${order.status}`}>{order.status}</span>
      </div>
      <p>
        {order.quantity} × {order.product} for {order.customer},{' '}
        {formatPrice(order.quantity * order.unitPrice)}
      </p>

      <div className="toolbar">
        {order.status === 'pending' && (
          <>
            <button onClick={() => changeStatus('paid')}>Mark as paid</button>
            <button className="secondary" onClick={() => setConfirming(true)}>
              Cancel order
            </button>
          </>
        )}
        <Link to={`/orders/${order.id}/invoice`}>View invoice</Link>
      </div>

      <h2>Notes</h2>
      {notes?.length === 0 && <p>No notes yet.</p>}
      <ul aria-label="Notes">
        {notes?.map((note) => (
          <li key={note.id}>{note.text}</li>
        ))}
      </ul>

      <SalesChart product={order.product} />

      {confirming && (
        <ConfirmDialog
          title="Cancel this order?"
          confirmLabel="Yes, cancel it"
          onConfirm={() => changeStatus('cancelled')}
          onClose={() => setConfirming(false)}
        />
      )}
    </>
  )
}
