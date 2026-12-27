import { expect, screenDom, twd, userEvent } from 'twd-js'
import { describe, it } from 'twd-js/runner'

describe('Orders list', () => {
  it('shows every order', async () => {
    await twd.visit('/orders')

    twd.should(await screenDom.findByRole('heading', { name: 'Orders' }), 'be.visible')

    const ada = await screenDom.findByRole('row', { name: /Ada Lovelace/ })
    twd.should(ada, 'contain.text', '3 × Notebook')
    twd.should(ada, 'contain.text', '€36.00')

    const links = await screenDom.findAllByRole('link', { name: /^#/ })
    expect(links).to.have.length(4)
  })

  it('searches by customer', async () => {
    await twd.visit('/orders')

    await userEvent.type(await screenDom.findByLabelText('Search orders'), 'grace')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Search' }))

    await twd.waitFor(() => {
      expect(screenDom.queryByRole('row', { name: /Ada Lovelace/ })).to.equal(null)
    })
    twd.should(await screenDom.findByRole('row', { name: /Grace Hopper/ }), 'be.visible')
    await twd.url().should('contain.url', '/orders?q=grace')
  })
})
