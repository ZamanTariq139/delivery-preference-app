import axios from 'axios'
import useStore from '../store/useStore'

const api = axios.create({
  baseURL: 'http://localhost:4000'
})

api.interceptors.request.use((config) => {
  const token = useStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      useStore.getState().clearToken()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password })
  return response.data
}

export const getMe = async () => {
  const response = await api.get('/me')
  return response.data
}

export const createOrder = async (orderData) => {
  const response = await api.post('/orders', orderData)
  return response.data
}

export const getOrder = async (id) => {
  const response = await api.get(`/orders/${id}`)
  return response.data
}

export const updateOrder = async (id, orderData) => {
  const response = await api.put(`/orders/${id}`, orderData)
  return response.data
}

export const suggestTime = async () => {
  const response = await api.get('/ai/suggest-time')
  return response.data
}

export default api
