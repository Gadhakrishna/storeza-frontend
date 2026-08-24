import React, { useEffect, useState } from 'react'
import { getAllOrdersAPI } from '../services/allAPI'

function Orders() {
  const [orders, setOrders] = useState([])
  const [status, setStatus] = useState('')

  useEffect(() => {
    getOrders()
  }, [])

  const getOrders = async () => {
    const response = await getAllOrdersAPI()
    setOrders(response.data)
  }

  const filteredOrders = orders.filter(order =>
    status ? order.status === status : true
  )

  const totalAmount = orders.reduce(
    (total, order) => total + Number(order.amount),
    0
  )

  return (
    <div className="container py-4">

      <div className="mb-4">
        <h2 className="fw-bold mb-1">Orders</h2>
        <p className="text-secondary mb-2">
          Manage your store orders
        </p>

        <h4 className="mb-0">
          <strong>Total Amount:</strong> ₹{totalAmount.toLocaleString('en-IN')}
        </h4>
      </div>

      <div className="d-flex justify-content-end mb-3">
        <select
          className="form-select"
          style={{ width: '200px' }}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
        </select>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order, index) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.product}</td>
                    <td>₹{order.amount}</td>
                    <td>{order.status}</td>
                    <td>{order.date}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-4">
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default Orders