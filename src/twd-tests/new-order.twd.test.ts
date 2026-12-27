import { screenDom, twd, userEvent } from 'twd-js'
import { describe, it } from 'twd-js/runner'

describe('New order', () => {
  it('updates the total when the product or the quantity changes', async () => {
    await twd.visit('/orders/new')
    twd.should(await screenDom.findByText('Total: €12.00'), 'be.visible')

    await userEvent.selectOptions(await screenDom.findByLabelText('Product'), 'Desk lamp')
    const quantity = await screenDom.findByLabelText('Quantity')
    await userEvent.clear(quantity)
    await userEvent.type(quantity, '2')

    twd.should(await screenDom.findByText('Total: €120.00'), 'be.visible')
  })
})
