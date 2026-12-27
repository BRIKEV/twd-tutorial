import { useState, type SubmitEvent } from 'react'
import { useNavigate } from 'react-router'

import { http } from '../lib/http'
import { formatPrice, products } from './products'
import type { Order } from './types'

export function NewOrderPage() {
  const navigate = useNavigate()
  const [customer, setCustomer] = useState('')
  const [product, setProduct] = useState(products[0])
  const [quantity, setQuantity] = useState('1')
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)

  const save = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    setFailed(false)
    try {
      await http.post<Order>('/orders', {
        customer,
        product: product.name,
        quantity: Number(quantity),
        unitPrice: product.price,
        status: 'pending',
      })
      await navigate('/orders')
    } catch {
      setFailed(true)
      setSaving(false)
    }
  }

  return (
    <>
      <h1>New order</h1>
      <form className="stack" onSubmit={save}>
        <label>
          Customer
          <input required value={customer} onChange={(event) => setCustomer(event.target.value)} />
        </label>
        <label>
          Product
          <select
            value={product.name}
            onChange={(event) =>
              setProduct(products.find(({ name }) => name === event.target.value) ?? products[0])
            }
          >
            {products.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          Quantity
          <input
            required
            type="number"
            min="1"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
        </label>
        <p>Total: {formatPrice(Number(quantity) * product.price)}</p>
        {failed && <p role="alert">We could not save the order. Try again.</p>}
        <button type="submit" disabled={saving}>
          Create order
        </button>
      </form>
    </>
  )
}
