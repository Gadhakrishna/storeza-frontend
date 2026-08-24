import {Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import { ToastContainer } from 'react-toastify'
import Footer from './components/Footer'
import Products from './pages/Products'
import Orders from './pages/Orders'
import Dashboard from './pages/Dashboard'
import ProductDetails from './pages/ProductDetails'
import AddProducts from './pages/AddProducts'
import EditProducts from './pages/EditProducts'


function App() {

  return (
    <>
      <div className="d-flex flex-column" style={{ minHeight: '100vh' }}>
        <Navbar />

        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/add-product" element={<AddProducts />} />
            <Route path="/edit-product/:id" element={<EditProducts />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </main>

        <Footer />
      </div>
      <ToastContainer position='top-center' autoClose={3000} theme='colored'/>
    </>
  )
}

export default App
