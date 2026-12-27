import { useEffect, useRef } from 'react'

import { hourlySales } from './hourly-sales'

const HEIGHT = 80

/** Five years of sales of a product, redrawn when the window changes size. */
export function SalesChart({ product }: { product: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const sales = hourlySales(product)

    const draw = () => {
      const target = canvas.current
      const context = target?.getContext('2d')
      if (!target || !context) return
      target.width = target.clientWidth
      target.height = HEIGHT
      context.strokeStyle = '#2f5d8a'
      context.beginPath()
      for (let x = 0; x < target.width; x++) {
        const { units } = sales[Math.floor((x / target.width) * sales.length)]
        context.lineTo(x, HEIGHT - units)
      }
      context.stroke()
    }

    draw()
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [product])

  return (
    <>
      <h2>Sales of this product</h2>
      <canvas ref={canvas} className="chart" role="img" aria-label={`Sales of ${product}`} />
    </>
  )
}
