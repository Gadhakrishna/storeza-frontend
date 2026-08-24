import React from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { addProductAPI } from '../services/allAPI'
import ProductForm from '../components/ProductForm'

function AddProducts() {
  const navigate = useNavigate()

  const addProduct = async (formData) => {
    await addProductAPI({
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      rating: Number(formData.rating)
    })

     toast.success('Product added successfully')

    navigate('/products')
  }

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Add Product</h2>

      <ProductForm onSubmit={addProduct} />
    </div>
  )
}

export default AddProducts