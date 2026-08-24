import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function ProductForm({ product, onSubmit, buttonText = 'Add Product' }) {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    rating: '',
    description: '',
    image: ''
  })

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        category: product.category || '',
        price: product.price || '',
        stock: product.stock || '',
        rating: product.rating || '',
        description: product.description || '',
        image: product.image || ''
      })
    }
  }, [product])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Product Name</label>
        <input
          type="text"
          name="name"
          className="form-control"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Category</label>
        <select
          name="category"
          className="form-select"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="">Select Category</option>
          <option value="Cameras">Cameras</option>
          <option value="Wearables">Wearables</option>
          <option value="Computer Accessories">Computer Accessories</option>
          <option value="Gaming">Gaming</option>
          <option value="Mobile Accessories">Mobile Accessories</option>
          <option value="Smart Home">Smart Home</option>
          <option value="Audio">Audio</option>
          <option value="Electronics">Electronics</option>
        </select>
      </div>

      <div className="row">
        <div className="col-md-4 mb-3">
          <label className="form-label">Price</label>
          <input
            type="number"
            name="price"
            className="form-control"
            value={formData.price}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4 mb-3">
          <label className="form-label">Stock</label>
          <input
            type="number"
            name="stock"
            className="form-control"
            value={formData.stock}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4 mb-3">
          <label className="form-label">Rating</label>
          <input
            type="number"
            step="0.1"
            max="5"
            name="rating"
            className="form-control"
            value={formData.rating}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea
          name="description"
          className="form-control"
          rows="4"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Image URL</label>
        <input
          type="text"
          name="image"
          className="form-control"
          value={formData.image}
          onChange={handleChange}
        />
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-dark">
          {buttonText}
        </button>

        <Link to="/products" className="btn btn-outline-secondary">
          Back to Products
        </Link>
      </div>
    </form>
  )
}

export default ProductForm