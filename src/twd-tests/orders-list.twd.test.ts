import { expect, screenDom, twd, userEvent } from 'twd-js'
import { beforeEach, describe, it } from 'twd-js/runner'

import { adaOrder, graceOrder, mockOrders } from './mocks/orders'

describe('Orders list', () => {
  beforeEach(() => {
    twd.clearRequestMockRules()
  })

  it('shows every order', async () => {
    await mockOrders([adaOrder, graceOrder])
    await twd.visit('/orders')

    twd.should(await screenDom.findByRole('heading', { name: 'Orders' }), 'be.visible')

    const ada = await screenDom.findByRole('row', { name: /Ada Lovelace/ })
    twd.should(ada, 'contain.text', '3 × Notebook')
    twd.should(ada, 'contain.text', '€36.00')

    const links = await screenDom.findAllByRole('link', { name: /^#/ })
    expect(links).to.have.length(2)
  })

  it('searches by customer', async () => {
    await mockOrders([adaOrder, graceOrder])
    await twd.visit('/orders')
    await screenDom.findByRole('row', { name: /Ada Lovelace/ })

    // The same alias replaces the first mock, so only the search URL is answered now.
    await twd.mockRequest('getOrders', {
      method: 'GET',
      url: '/api/orders?q=grace',
      response: [graceOrder],
    })
    await userEvent.type(await screenDom.findByLabelText('Search orders'), 'grace')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Search' }))
    await twd.waitForRequest('getOrders')

    await twd.waitFor(() => {
      expect(screenDom.queryByRole('row', { name: /Ada Lovelace/ })).to.equal(null)
    })
    twd.should(await screenDom.findByRole('row', { name: /Grace Hopper/ }), 'be.visible')
    await twd.url().should('contain.url', '/orders?q=grace')
  })

  it('says when there are no orders', async () => {
    await mockOrders([])
    await twd.visit('/orders')

    twd.should(await screenDom.findByText('No orders found.'), 'be.visible')
  })

  it('shows an error when the API fails', async () => {
    await twd.mockRequest('getOrders', {
      method: 'GET',
      url: '/api/orders',
      status: 500,
      response: { message: 'Something went wrong' },
    })
    await twd.visit('/orders')

    twd.should(
      await screenDom.findByRole('alert'),
      'have.text',
      'We could not load the orders. Try again later.',
    )
  })

  it('shows a loading message while the API answers', async () => {
    await twd.mockRequest('getOrders', {
      method: 'GET',
      url: '/api/orders',
      response: [adaOrder],
      delay: 500,
    })
    await twd.visit('/orders')

    twd.should(await screenDom.findByText('Loading orders…'), 'be.visible')
    twd.should(await screenDom.findByRole('row', { name: /Ada Lovelace/ }), 'be.visible')
  })

  it('filters by status', async () => {
    await mockOrders([adaOrder, graceOrder])
    await twd.visit('/orders')
    await screenDom.findByRole('row', { name: /Ada Lovelace/ })

    await twd.mockRequest('getOrders', {
      method: 'GET',
      url: '/api/orders?status=paid',
      response: [graceOrder],
    })
    await userEvent.selectOptions(await screenDom.findByLabelText('Status'), 'paid')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Search' }))
    await twd.waitForRequest('getOrders')

    await twd.waitFor(() => {
      expect(screenDom.queryByRole('row', { name: /Ada Lovelace/ })).to.equal(null)
    })
    twd.should(await screenDom.findByRole('row', { name: /Grace Hopper/ }), 'be.visible')
    await twd.url().should('contain.url', '/orders?status=paid')
  })

  it('reads the filters from the URL', async () => {
    await twd.mockRequest('getOrders', {
      method: 'GET',
      url: '/api/orders?q=grace&status=paid',
      response: [graceOrder],
    })
    await twd.visit('/orders?q=grace&status=paid')

    twd.should(await screenDom.findByRole('row', { name: /Grace Hopper/ }), 'be.visible')
    twd.should(await screenDom.findByLabelText('Search orders'), 'have.value', 'grace')
    twd.should(await screenDom.findByLabelText('Status'), 'have.value', 'paid')
  })

  it('clears the filters', async () => {
    await twd.mockRequest('getOrders', {
      method: 'GET',
      url: '/api/orders?q=grace',
      response: [graceOrder],
    })
    await twd.visit('/orders?q=grace')
    await screenDom.findByRole('row', { name: /Grace Hopper/ })

    await mockOrders([adaOrder, graceOrder])
    await userEvent.click(await screenDom.findByRole('link', { name: 'Clear filters' }))

    twd.should(await screenDom.findByRole('row', { name: /Ada Lovelace/ }), 'be.visible')
    twd.should(await screenDom.findByLabelText('Search orders'), 'have.value', '')
    expect(screenDom.queryByRole('link', { name: 'Clear filters' })).to.equal(null)
  })
})
