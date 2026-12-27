import { expect, screenDom, screenDomGlobal, twd, userEvent } from 'twd-js'
import { beforeEach, describe, it } from 'twd-js/runner'

import { adaOrder, giftNote, mockNotes, mockOrder } from './mocks/orders'

const mockStatusChange = () =>
  twd.mockRequest('updateOrder', { method: 'PATCH', url: '/api/orders/1', response: adaOrder })

describe('Order', () => {
  beforeEach(() => {
    twd.clearRequestMockRules()
  })

  it('shows the order and its notes', async () => {
    await mockOrder(adaOrder)
    await mockNotes(1, [giftNote])
    await twd.visit('/orders/1')
    await twd.waitForRequests(['getOrder', 'getNotes'])

    twd.should(await screenDom.findByRole('heading', { name: 'Order #1' }), 'be.visible')
    twd.should(await screenDom.findByText(/3 × Notebook for Ada Lovelace/), 'be.visible')
    twd.should(await screenDom.findByText('Customer asked for a gift receipt.'), 'be.visible')
  })

  it('marks the order as paid', async () => {
    await mockOrder(adaOrder)
    await mockNotes(1, [])
    await mockStatusChange()
    await twd.visit('/orders/1')
    const button = await screenDom.findByRole('button', { name: 'Mark as paid' })

    // The page loads the order again after the change, so prepare the new answer first.
    await mockOrder({ ...adaOrder, status: 'paid' })
    await userEvent.click(button)

    const rule = await twd.waitForRequest('updateOrder')
    expect(rule.request).to.deep.equal({ status: 'paid' })
    twd.should(await screenDom.findByText('paid'), 'be.visible')
  })

  it('asks before cancelling the order', async () => {
    await mockOrder(adaOrder)
    await mockNotes(1, [])
    await mockStatusChange()
    await twd.visit('/orders/1')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Cancel order' }))

    // The dialog is rendered in <body>, outside the app root.
    const dialog = await screenDomGlobal.findByRole('dialog', { name: 'Cancel this order?' })
    twd.should(dialog, 'be.visible')

    await mockOrder({ ...adaOrder, status: 'cancelled' })
    await userEvent.click(await screenDomGlobal.findByRole('button', { name: 'Yes, cancel it' }))

    const rule = await twd.waitForRequest('updateOrder')
    expect(rule.request).to.deep.equal({ status: 'cancelled' })
    twd.should(await screenDom.findByText('cancelled'), 'be.visible')
  })
})
