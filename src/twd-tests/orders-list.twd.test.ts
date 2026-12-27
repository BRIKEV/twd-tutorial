import { twd } from 'twd-js'
import { describe, it } from 'twd-js/runner'

describe('Orders list', () => {
  it('opens the orders page', async () => {
    await twd.visit('/orders')
  })
})
