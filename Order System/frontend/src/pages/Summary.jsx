import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getOrder, getMe } from '../api/api'
import useStore from '../store/useStore'

const Summary = () => {
  const navigate = useNavigate()
  const orderId = useStore((state) => state.orderId)
  const clearToken = useStore((state) => state.clearToken)
  const clearDelivery = useStore((state) => state.clearDelivery)

  const [order, setOrder] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!orderId) {
          navigate('/delivery')
          return
        }

        const [orderData, userData] = await Promise.all([
          getOrder(orderId),
          getMe()
        ])

        setOrder(orderData)
        setUser(userData)
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to load data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [orderId, navigate])

  const handleEdit = () => {
    navigate('/delivery')
  }

  const handleSignOut = () => {
    clearToken()
    clearDelivery()
    navigate('/login')
  }

  const formatDeliveryType = (type) => {
    const types = {
      'IN_STORE': 'In Store Pickup',
      'DELIVERY': 'Home Delivery',
      'CURBSIDE': 'Curbside Pickup'
    }
    return types[type] || type
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-lg text-slate-600 font-medium">Loading your order...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-6">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
          <p className="text-red-600 mb-6 text-center">{error}</p>
          <button
            onClick={() => navigate('/delivery')}
            className="w-full px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-all font-medium"
          >
            Back to Delivery
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <nav className="bg-white border-b border-slate-200 px-8 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h2 className="text-xl font-semibold text-slate-800">Order Confirmation</h2>
          <button 
            onClick={handleSignOut}
            className="text-slate-600 hover:text-slate-800 font-medium text-sm transition-colors"
          >
            Sign Out
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-slate-700 to-slate-800 px-8 py-10 text-white">
            <div className="flex items-center mb-3">
              <svg className="w-8 h-8 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h1 className="text-3xl font-bold">Order Confirmed!</h1>
            </div>
            <p className="text-slate-200 text-lg">Your order has been successfully placed</p>
          </div>

          <div className="p-8 md:p-12 space-y-8">
            {user && (
              <div className="border-b border-slate-200 pb-6">
                <h2 className="text-lg font-semibold text-slate-800 mb-4">Account Information</h2>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Email</span>
                    <span className="font-medium text-slate-800">{user.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Customer ID</span>
                    <span className="font-medium text-slate-800">#{user.id}</span>
                  </div>
                </div>
              </div>
            )}

            {order && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-slate-800 mb-4">Order Details</h2>
                  <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Order Number</span>
                      <span className="font-semibold text-slate-800 text-lg">#{order.id}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Delivery Method</span>
                      <span className="font-medium text-slate-800">{formatDeliveryType(order.deliveryType)}</span>
                    </div>

                    {order.deliveryType === 'DELIVERY' && (
                      <>
                        <div className="pt-3 border-t border-slate-200">
                          <span className="text-slate-600 block mb-1">Delivery Address</span>
                          <span className="font-medium text-slate-800">{order.address}</span>
                        </div>
                        <div>
                          <span className="text-slate-600 block mb-1">Scheduled For</span>
                          <span className="font-medium text-slate-800">
                            {new Date(order.datetime).toLocaleString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                      </>
                    )}

                    {order.deliveryType === 'CURBSIDE' && (
                      <>
                        <div className="pt-3 border-t border-slate-200">
                          <span className="text-slate-600 block mb-1">Pickup Location</span>
                          <span className="font-medium text-slate-800">{order.location}</span>
                        </div>
                        <div>
                          <span className="text-slate-600 block mb-1">Pickup Time</span>
                          <span className="font-medium text-slate-800">
                            {new Date(order.datetime).toLocaleString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                      </>
                    )}

                    {order.deliveryType === 'IN_STORE' && order.storeId && (
                      <div className="pt-3 border-t border-slate-200">
                        <span className="text-slate-600 block mb-1">Store Location</span>
                        <span className="font-medium text-slate-800">Store #{order.storeId}</span>
                      </div>
                    )}

                    <div className="pt-3 border-t border-slate-200 text-sm text-slate-500">
                      Order placed on {new Date(order.createdAt).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-4 pt-4">
              <button
                onClick={handleEdit}
                className="flex-1 px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-all font-semibold"
              >
                Modify Order
              </button>
              <button
                onClick={handleSignOut}
                className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-all font-semibold"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Summary
