import { expect, screenDom, twd, userEvent } from 'twd-js'
import { beforeEach, describe, it } from 'twd-js/runner'

import { adaOrder, graceOrder, mockOrders } from './mocks/orders'

describe('New order', () => {
  beforeEach(() => {
    twd.clearRequestMockRules()
  })

  it('updates the total when the product or the quantity changes', async () => {
    await twd.visit('/orders/new')
    twd.should(await screenDom.findByText('Total: €12.00'), 'be.visible')

    await userEvent.selectOptions(await screenDom.findByLabelText('Product'), 'Desk lamp')
    const quantity = await screenDom.findByLabelText('Quantity')
    await userEvent.clear(quantity)
    await userEvent.type(quantity, '2')

    twd.should(await screenDom.findByText('Total: €120.00'), 'be.visible')
  })

  it('creates an order and shows it in the list', async () => {
    await twd.mockRequest('createOrder', {
      method: 'POST',
      url: '/api/orders',
      status: 201,
      response: adaOrder,
    })
    // The list as the API returns it once the order exists.
    await mockOrders([adaOrder, graceOrder])
    await twd.visit('/orders/new')

    await userEvent.type(await screenDom.findByLabelText('Customer'), 'Ada Lovelace')
    const quantity = await screenDom.findByLabelText('Quantity')
    await userEvent.clear(quantity)
    await userEvent.type(quantity, '3')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Create order' }))

    const rule = await twd.waitForRequest('createOrder')
    expect(rule.request).to.deep.equal({
      customer: 'Ada Lovelace',
      product: 'Notebook',
      quantity: 3,
      unitPrice: 12,
      status: 'pending',
    })
    twd.should(await screenDom.findByRole('row', { name: /Ada Lovelace/ }), 'be.visible')
    await twd.url().should('contain.url', '/orders')
  })

  it('sends the order once when the button is clicked twice', async () => {
    await twd.mockRequest('createOrder', {
      method: 'POST',
      url: '/api/orders',
      status: 201,
      response: adaOrder,
      delay: 200,
    })
    await mockOrders([adaOrder])
    await twd.visit('/orders/new')

    await userEvent.type(await screenDom.findByLabelText('Customer'), 'Ada Lovelace')
    await userEvent.dblClick(await screenDom.findByRole('button', { name: 'Create order' }))
    await screenDom.findByRole('heading', { name: 'Orders' })

    await twd.waitFor(() => {
      expect(twd.getRequestCount('createOrder')).to.equal(1)
    })
  })

  it('keeps the form when the order cannot be saved', async () => {
    await twd.mockRequest('createOrder', {
      method: 'POST',
      url: '/api/orders',
      status: 500,
      response: { message: 'Something went wrong' },
    })
    await twd.visit('/orders/new')

    const customer = await screenDom.findByLabelText('Customer')
    await userEvent.type(customer, 'Ada Lovelace')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Create order' }))

    twd.should(
      await screenDom.findByRole('alert'),
      'have.text',
      'We could not save the order. Try again.',
    )
    twd.should(customer, 'have.value', 'Ada Lovelace')
    twd.should(await screenDom.findByRole('button', { name: 'Create order' }), 'be.enabled')
  })
})
