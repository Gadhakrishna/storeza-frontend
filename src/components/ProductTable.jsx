import React from 'react'
import { MdVisibility,MdEdit, MdDelete } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'



function ProductTable({ products, deleteProduct }) {
  return (
    <div className="card border-0 shadow-sm">
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Rating</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.length > 0 ? (
              products.map((product, index) => (
                <tr key={product.id}>
                  <td>{index + 1}</td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>₹{product.price}</td>
                  <td>{product.stock}</td>
                  <td>⭐ {product.rating}</td>
                  <td>
                  <Link  to={`/products/${product.id}`}>
                    <MdVisibility
                      className="text-primary me-3"
                      size={20}
                      role="button"
                    />
                  </Link>
                  <Link to={`/edit-product/${product.id}`}>
                     <MdEdit
                    className="text-warning me-3"
                    size={20}
                    role="button"
                    />
                  </Link>  
                   
                    <MdDelete
                      className="text-danger"
                      size={20}
                      role="button"
                      onClick={() => deleteProduct(product.id)}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ProductTable