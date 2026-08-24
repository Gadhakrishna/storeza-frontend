import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { getProductByIdAPI, updateProductAPI } from '../services/allAPI'
import ProductForm from '../components/ProductForm'


function EditProducts() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState({})

  useEffect(() => {
    getProduct()
  }, [id])

  const getProduct = async () => {
    const response = await getProductByIdAPI(id)
    setProduct(response.data)
  }

  const updateProduct = async (formData) => {
    await updateProductAPI(id, {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      rating: Number(formData.rating)
    })

    toast.success('Product updated successfully')

    navigate('/products')
  }

  return (
    <div className="container py-4">
      
      <h2 className="fw-bold mb-4">Edit Product</h2>

      <ProductForm product={product} onSubmit={updateProduct} buttonText="Update Product"/>
    </div>
  )
}

export default EditProducts