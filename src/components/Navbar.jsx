import React from 'react'
import { Link } from 'react-router-dom'
import { MdDashboard, MdInventory2, MdShoppingCart } from "react-icons/md";

function Navbar() {
  return (
    <nav style={{backgroundColor:'darkslategray'}} className='navbar navbar-expand-lg navbar-dark '> 
        <div className='container-fluid px-5 my-2'>
            <Link to={'/'} className='text-light fw-bolder fs-4 text-decoration-none'>STOREZA</Link>
            <div className='d-flex align-items-center gap-4 ms-auto'>
                <Link to={'/'} className='text-light text-decoration-none'><MdDashboard /> Dashboard</Link>
                <Link to={'/products'} className='text-light text-decoration-none'><MdInventory2 /> Products</Link>
                <Link to={'/orders'} className='text-light text-decoration-none'><MdShoppingCart /> Orders</Link>
            </div></div>
    </nav>
  )
}

export default Navbar
