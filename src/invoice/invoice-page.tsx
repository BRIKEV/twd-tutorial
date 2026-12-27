import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { MockedComponent } from 'twd-js/ui'

import { PdfViewer } from './pdf-viewer'

const INVOICE_URL = '/samples/invoice.pdf'

export function InvoicePage() {
  const { id } = useParams()
  const [pages, setPages] = useState<number>()
  const [broken, setBroken] = useState(false)

  return (
    <>
      <div className="page-header">
        <h1>Invoice for order #{id}</h1>
        <Link to={`/orders/${id}`}>Back to the order</Link>
      </div>
      {pages !== undefined && <p>{pages === 1 ? '1 page' : `${pages} pages`}</p>}
      {broken ? (
        <p role="alert">
          This invoice cannot be shown. <a href={INVOICE_URL}>Download it</a> instead.
        </p>
      ) : (
        <MockedComponent name="PdfViewer">
          <PdfViewer url={INVOICE_URL} onLoad={setPages} onError={() => setBroken(true)} />
        </MockedComponent>
      )}
    </>
  )
}
