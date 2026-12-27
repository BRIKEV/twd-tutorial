// The sample data. json-server keeps it in memory, so restart `npm run api` to reset it.
module.exports = () => ({
  orders: [
    { id: 1, customer: 'Ada Lovelace', product: 'Notebook', quantity: 3, unitPrice: 12, status: 'pending' },
    { id: 2, customer: 'Grace Hopper', product: 'Fountain pen', quantity: 1, unitPrice: 45, status: 'paid' },
    { id: 3, customer: 'Alan Turing', product: 'Desk lamp', quantity: 2, unitPrice: 60, status: 'pending' },
    { id: 4, customer: 'Katherine Johnson', product: 'Notebook', quantity: 10, unitPrice: 12, status: 'cancelled' },
  ],
  notes: [
    { id: 1, orderId: 1, text: 'Leave the parcel at the front desk.' },
    { id: 2, orderId: 1, text: 'Customer asked for a gift receipt.' },
    { id: 3, orderId: 3, text: 'Call before delivery.' },
  ],
})
