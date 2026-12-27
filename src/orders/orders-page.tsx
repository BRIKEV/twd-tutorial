import type { SubmitEvent } from 'react'
import { Link, useSearchParams } from 'react-router'

import { useQuery } from '../lib/use-query'
import { formatPrice } from './products'
import type { Order } from './types'

export function OrdersPage() {
  const [params, setParams] = useSearchParams()
  const query = params.toString()
  const { data: orders, loading, failed } = useQuery<Order[]>(`/orders${query && `?${query}`}`)

  const filter = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const next = new URLSearchParams()
    if (form.get('q')) next.set('q', String(form.get('q')))
    if (form.get('status')) next.set('status', String(form.get('status')))
    setParams(next)
  }

  return (
    <>
      <div className="page-header">
        <h1>Orders</h1>
        <Link className="button" to="/orders/new">
          New order
        </Link>
      </div>

      <form className="toolbar" onSubmit={filter} key={query}>
        <label>
          Search orders
          <input name="q" type="search" defaultValue={params.get('q') ?? ''} />
        </label>
        <label>
          Status
          <select name="status" defaultValue={params.get('status') ?? ''}>
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </label>
        <button type="submit">Search</button>
        {query && <Link to="/orders">Clear filters</Link>}
      </form>

      {loading && <p role="status">Loading orders…</p>}
      {failed && <p role="alert">We could not load the orders. Try again later.</p>}
      {orders?.length === 0 && <p>No orders found.</p>}
      {orders && orders.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>
                  <Link to={`/orders/${order.id}`}>#{order.id}</Link>
                </td>
                <td>{order.customer}</td>
                <td>
                  {order.quantity} × {order.product}
                </td>
                <td>{formatPrice(order.quantity * order.unitPrice)}</td>
                <td>
                  <span className={`badge ${order.status}`}>{order.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}
