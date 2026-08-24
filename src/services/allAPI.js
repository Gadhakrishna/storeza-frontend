import apiService from "../api/apiService";

// Products

export const getAllProductsAPI = () => {
    return apiService("GET",'/products',{})
}

export const getProductByIdAPI = (id) => {
  return apiService('GET', `/products/${id}`)
}

export const addProductAPI = (reqBody) => {
  return apiService('POST', '/products', reqBody)
}

export const updateProductAPI = (id, reqBody) => {
  return apiService('PUT', `/products/${id}`, reqBody)
}

export const deleteProductAPI = (id) => {
  return apiService('DELETE', `/products/${id}`)
}

// Orders

export const getAllOrdersAPI = () => {
  return apiService('GET', '/orders')
}

export const getOrderByIdAPI = (id) => {
  return apiService('GET', `/orders/${id}`)
}

export const addOrderAPI = (reqBody) => {
  return apiService('POST', '/orders', reqBody)
}