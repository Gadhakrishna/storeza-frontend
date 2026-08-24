import React from 'react'

function SearchBar({ search, setSearch, category, setCategory, stock, setStock, price, setPrice }) {
  return (
    <div className="row g-3 mb-4">
      <div className="col-md-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="col-md-2">
        <select
          className="form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Category</option>
          <option value="Cameras">Cameras</option>
          <option value="Wearables">Wearables</option>
          <option value="Computer Accessories">Computer Accessories</option>
          <option value="Gaming">Gaming</option>
          <option value="Mobile Accessories">Mobile Accessories</option>
          <option value="Smart Home">Smart Home</option>
          <option value="Audio">Audio</option>
        </select>
      </div>

      <div className="col-md-2">
        <select
          className="form-select"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        >
          <option value="">Stock</option>
          <option value="in">In Stock</option>
          <option value="out">Out of Stock</option>
        </select>
      </div>

      <div className="col-md-2">
        <select
          className="form-select"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        >
          <option value="">Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>
    </div>
  )
}

export default SearchBar