import { screenDom, twd, userEvent } from 'twd-js'
import { beforeEach, describe, it } from 'twd-js/runner'

import type { PdfViewerProps } from '../invoice/pdf-viewer'

/** Replaces the pdf.js viewer with two buttons that call its callbacks. */
const FakePdfViewer = ({ url, onLoad, onError }: PdfViewerProps) => (
  <div>
    <p>Fake viewer for {url}</p>
    <button onClick={() => onLoad(12)}>Finish loading</button>
    <button onClick={() => onError()}>Fail</button>
  </div>
)

describe('Invoice', () => {
  beforeEach(() => {
    twd.clearComponentMocks()
  })

  it('shows how many pages the invoice has', async () => {
    twd.mockComponent('PdfViewer', FakePdfViewer)
    await twd.visit('/orders/1/invoice')

    twd.should(await screenDom.findByText('Fake viewer for /samples/invoice.pdf'), 'be.visible')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Finish loading' }))
    twd.should(await screenDom.findByText('12 pages'), 'be.visible')
  })

  it('offers a download when the invoice cannot be shown', async () => {
    twd.mockComponent('PdfViewer', FakePdfViewer)
    await twd.visit('/orders/1/invoice')

    await userEvent.click(await screenDom.findByRole('button', { name: 'Fail' }))
    twd.should(await screenDom.findByText(/This invoice cannot be shown/), 'be.visible')
    twd.should(
      await screenDom.findByRole('link', { name: 'Download it' }),
      'have.attr',
      'href',
      '/samples/invoice.pdf',
    )
  })

  it('opens the real invoice', async () => {
    await twd.visit('/orders/1/invoice')

    twd.should(await screenDom.findByText('2 pages'), 'be.visible')
  })
})
