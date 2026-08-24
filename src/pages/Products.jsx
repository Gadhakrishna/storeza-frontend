import React, { useEffect, useState } from 'react'
import { getAllProductsAPI, deleteProductAPI } from '../services/allAPI'
import ProductTable from '../components/ProductTable'
import { IoPlayBackSharp } from 'react-icons/io5'
import { IoMdFastforward } from 'react-icons/io'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import { toast } from 'react-toastify'


function Products() {
  const [products, setProducts] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [stock, setStock] = useState('')
  const [price, setPrice] = useState('')

  const rowsPerPage = 4

  const filteredProducts = products
  .filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )
  .filter(product =>
    category ? product.category === category : true
  )
  .filter(product => {
    if (stock === 'in') {
      return Number(product.stock) > 0
    }

    if (stock === 'out') {
      return Number(product.stock) === 0
    }

    return true
  })

  if (price === 'low') {
    filteredProducts.sort((a, b) => Number(a.price) - Number(b.price))
  }

  if (price === 'high') {
    filteredProducts.sort((a, b) => Number(b.price) - Number(a.price))
  }

  const lastIndexOfCurrentPage = currentPage * rowsPerPage
  const firstIndexOfCurrentPage = lastIndexOfCurrentPage - rowsPerPage

  const currentProducts = filteredProducts.slice(
  firstIndexOfCurrentPage,
  lastIndexOfCurrentPage
)

const totalPages = Math.ceil(filteredProducts.length / rowsPerPage)


  useEffect(() => {
    getProducts()
  }, [])

  useEffect(() => {
  setCurrentPage(1)
  }, [search, category, stock, price])

  const getProducts = async () => {
    const response = await getAllProductsAPI()
    setProducts(response.data)
  }

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this product?'
    )

    if (confirmDelete) {
      await deleteProductAPI(id)
      toast.success('Product deleted successfully')
      getProducts()
    }
  }


  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Products</h2>
          <p className="text-secondary mb-0">
            Manage your store products
          </p>
        </div>

        <Link to="/add-product" style={{backgroundColor:'darkslategray'}} className="btn text-light">
          + Add Product
        </Link>
      </div>

      <SearchBar search={search} setSearch={setSearch}  category={category} setCategory={setCategory} stock={stock} setStock={setStock} price={price} setPrice={setPrice} />

      <ProductTable products={currentProducts} deleteProduct={deleteProduct}/>
      <div className="d-flex justify-content-center align-items-center mt-4">
        <button
          className="btn"
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <IoPlayBackSharp />
        </button>

        <span className="mx-3">
          {currentPage} of {totalPages}
        </span>

        <button
          className="btn"
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
        >
          <IoMdFastforward />
        </button>
      </div>
    </div>
  )
}

export default Products