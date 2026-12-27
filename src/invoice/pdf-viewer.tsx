import * as pdfjs from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { useEffect, useEffectEvent, useRef } from 'react'

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

export type PdfViewerProps = {
  url: string
  /** Called with the number of pages once the first one is drawn. */
  onLoad: (pages: number) => void
  onError: () => void
}

/** Draws the first page of a PDF on a canvas, with pdf.js. */
export function PdfViewer({ url, onLoad, onError }: PdfViewerProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const loaded = useEffectEvent(onLoad)
  const failed = useEffectEvent(onError)

  useEffect(() => {
    let cancelled = false
    const task = pdfjs.getDocument({ url })

    const open = async () => {
      const pdf = await task.promise
      const page = await pdf.getPage(1)
      const target = canvas.current
      if (cancelled || !target) return
      const viewport = page.getViewport({ scale: 1.5 })
      target.width = viewport.width
      target.height = viewport.height
      await page.render({ canvas: target, viewport }).promise
      if (!cancelled) loaded(pdf.numPages)
    }

    open().catch(() => {
      if (!cancelled) failed()
    })

    return () => {
      cancelled = true
      void task.destroy()
    }
  }, [url])

  return <canvas ref={canvas} className="pdf" role="img" aria-label="Invoice, page 1" />
}
