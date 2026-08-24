# Product & Order Management System

A responsive Product & Order Management dashboard built using React.js.  
The application allows users to manage products, view product details, manage orders, and monitor store performance through a dashboard.

## Features

### Dashboard
- Total products count
- Total orders count
- Total revenue
- Out-of-stock product count
- Top 5 products based on rating
- Monthly revenue pie chart
- Navigation to the Products page

### Products
- View all products
- Search products by name
- Filter products by category
- Filter products by stock availability
- Sort products by price
  - Low to High
  - High to Low
- Pagination
- View product details
- Add new products
- Edit existing products
- Delete products
- Delete confirmation
- Toast notifications for add, update and delete operations

### Product Details
- Product image
- Product name
- Category
- Price
- Stock
- Rating
- Description
- Edit product navigation
- Back to Products navigation

### Orders
- View all orders
- Total order amount
- Filter orders by status
- Display customer details
- Display product details
- Display order amount
- Display order status
- Display order date

## Technologies Used

- React.js
- JavaScript
- React Router DOM
- Bootstrap
- Chart.js
- React Chart.js 2
- React Icons
- React Toastify
- Axios
- JSON Server
- Vite

## Project Structure

```text
src/
├── api/
│   ├── apiService.js
│   └── axiosInstance.js
│
├── components/
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── ProductForm.jsx
│   ├── ProductTable.jsx
│   └── SearchBar.jsx
│
├── pages/
│   ├── AddProducts.jsx
│   ├── Dashboard.jsx
│   ├── EditProducts.jsx
│   ├── Orders.jsx
│   ├── ProductDetails.jsx
│   └── Products.jsx
│
├── services/
│   └── allAPI.js
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
