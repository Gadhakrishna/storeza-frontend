import React, { useEffect, useState } from 'react'
import { getAllProductsAPI, getAllOrdersAPI } from '../services/allAPI'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'react-chartjs-2'
import { useNavigate } from 'react-router-dom'


ChartJS.register(ArcElement, Tooltip, Legend)

function Dashboard() {
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])


  const navigate = useNavigate()

  

  useEffect(() => {
    getProducts()
    getOrders()
  }, [])

  const getProducts = async () => {
    const response = await getAllProductsAPI()
    setProducts(response.data)
  }

  const getOrders = async () => {
    const response = await getAllOrdersAPI()
    setOrders(response.data)
  }

  const outOfStock = products.filter(
    product => Number(product.stock) === 0
  ).length

  const totalRevenue = orders.reduce(
    (total, order) => total + Number(order.amount), 0
  )
  const topProducts = [...products]
    .sort((a, b) => Number(b.rating) - Number(a.rating))
    .slice(0, 5)

  const monthlyRevenue = {}

  orders.forEach(order => {
    const month = new Date(order.date).toLocaleString('en-US', {
      month: 'long'
    })

    if (monthlyRevenue[month]) {
      monthlyRevenue[month] += Number(order.amount)
    } else {
      monthlyRevenue[month] = Number(order.amount)
    }
  })

  const chartData = {
    labels: Object.keys(monthlyRevenue),
    datasets: [
      {
        data: Object.values(monthlyRevenue),
        backgroundColor: [
            '#C8553D',
            '#D98E04',
            '#8F5B34',
            '#9B4D6C',
            '#6B4C7A',
            '#D4A373'
        ]
      }
    ]
  }

  return (
    <div className="container py-4">
      <div className="mb-4">
        <h1 style={{color:'#241b1ccb'}} className="fw-bold mb-1">Dashboard</h1>
        <p className="text-secondary mb-0">
          Overview of your store performance
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <p className="text-secondary mb-2">Total Products</p>
              <h2 className="fw-bold text-primary mb-2">{products.length}</h2>
              <small className="text-secondary">All products in store</small>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <p className="text-secondary mb-2">Total Orders</p>
              <h2 className="fw-bold text-success mb-2">{orders.length}</h2>
              <small className="text-secondary">All orders received</small>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <p className="text-secondary mb-2">Total Revenue</p>
              <h2 className="fw-bold text-dark mb-2">
                ₹{totalRevenue.toLocaleString('en-IN')}
              </h2>
              <small className="text-secondary">Total revenue earned</small>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <p className="text-secondary mb-2">Out of Stock</p>
              <h2 className="fw-bold text-danger mb-2">{outOfStock}</h2>
              <small className="text-secondary">Products out of stock</small>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mt-2">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
           <div className="card-header bg-white border-0 p-4">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h5 className="fw-bold mb-1">Top 5 Products</h5>
                <small className="text-secondary">
                  Based on product rating
                </small>
              </div>
              <button
                
                className="btn btn-sm btn-outline-dark"
                onClick={() => navigate('/products')}
              >
                View All
              </button>
            </div>
          </div>

            <div className="card-body pt-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Rating</th>
                    </tr>
                  </thead>

                  <tbody>
                    {topProducts.length > 0 ? (
                      topProducts.map((product, index) => (
                        <tr key={product.id}>
                          <td>{index + 1}</td>
                          <td >{product.name}</td>
                          <td>{product.category}</td>
                          <td>⭐ {product.rating}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center py-5">
                          No products found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-1">Monthly Revenue</h5>
              <small className="text-secondary">
                Revenue generated each month
              </small>
            </div>

            <div className="card-body">
              <div style={{ width: '53%', margin: 'auto' }}>
                <Pie
                  data={chartData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        position: 'top'
                      },
                      tooltip: {
                        callbacks: {
                          label: context =>
                            ` ₹${Number(context.raw).toLocaleString('en-IN')}`
                        }
                      }
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard