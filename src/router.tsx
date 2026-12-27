import { createBrowserRouter, Navigate } from 'react-router'

import { AccountPage } from './auth/account-page'
import { Layout } from './layout/layout'
import { NewOrderPage } from './orders/new-order-page'
import { OrderPage } from './orders/order-page'
import { OrdersPage } from './orders/orders-page'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/orders" replace /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: 'orders/new', element: <NewOrderPage /> },
      { path: 'orders/:id', element: <OrderPage /> },
      {
        path: 'orders/:id/invoice',
        // Loaded on demand, because pdf.js is large.
        lazy: async () => ({ Component: (await import('./invoice/invoice-page')).InvoicePage }),
      },
      { path: 'account', element: <AccountPage /> },
    ],
  },
])
