import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductByIdAPI } from '../services/allAPI'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState({})

  useEffect(() => {
    getProduct()
  }, [id])

  const getProduct = async () => {
    const response = await getProductByIdAPI(id)
    setProduct(response.data)
  }

  return (
    <div className="container py-4">
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <div className="row align-items-center">
            <div className="col-md-5 text-center">
              <img
                src={product.image}
                alt={product.name}
                className="img-fluid rounded"
                style={{ maxHeight: '350px' }}
              />
            </div>

            <div className="col-md-7">
              <h2 className="fw-bold mb-3">{product.name}</h2>

              <p className="mb-2">
                <strong>Category:</strong> {product.category}
              </p>

              <h4 className="text-primary mb-3">
                ₹{product.price}
              </h4>

              <p className="mb-2">
                <strong>Stock:</strong> {product.stock}
              </p>

              <p className="mb-2">
                <strong>Rating:</strong> ⭐ {product.rating}
              </p>

              <p className="text-secondary mt-3">
                {product.description}
              </p>

              <div className="d-flex gap-2 mt-3">
                <Link to={`/edit-product/${product.id}`} className="btn btn-dark">
                  Edit Product
                </Link>

                <Link to="/products" className="btn btn-outline-secondary">
                  Back to Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails