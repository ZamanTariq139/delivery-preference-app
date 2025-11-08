import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { createOrder, suggestTime } from '../api/api'
import useStore from '../store/useStore'

const Delivery = () => {
  const navigate = useNavigate()
  const delivery = useStore((state) => state.delivery)
  const setDelivery = useStore((state) => state.setDelivery)
  const setOrderId = useStore((state) => state.setOrderId)
  const clearToken = useStore((state) => state.clearToken)

  const [deliveryType, setDeliveryTypeState] = useState(delivery.deliveryType)
  const [address, setAddress] = useState(delivery.address)
  const [location, setLocation] = useState(delivery.location)
  const [datetime, setDatetime] = useState(delivery.datetime)
  const [storeId, setStoreId] = useState(delivery.storeId)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    setDelivery({
      deliveryType,
      address,
      location,
      datetime,
      storeId
    })
  }, [deliveryType, address, location, datetime, storeId, setDelivery])

  const handleDeliveryTypeChange = (type) => {
    setDeliveryTypeState(type)
    setErrors({})
    setAddress('')
    setLocation('')
    setDatetime('')
    setStoreId('')
  }

  const validateDatetime = (value) => {
    if (!value) return null
    const selectedDate = new Date(value)
    const now = new Date()
    if (selectedDate.getTime() <= now.getTime()) return 'Datetime must be in the future'

    return null
  }

  const handleDatetimeChange = (value) => {
    setDatetime(value)
    const error = validateDatetime(value)
    setErrors((prev) => ({
      ...prev,
      datetime: error
    }))
  }

  const handleAddressChange = (value) => {
    setAddress(value)
    if (value.trim()) {
      setErrors(prev => ({ ...prev, address: null }))
    }
  }

  const handleLocationChange = (value) => {
    setLocation(value)
    if (value.trim()) {
      setErrors(prev => ({ ...prev, location: null }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (deliveryType === 'DELIVERY') {
      if (!address.trim()) newErrors.address = 'Address is required'
      if (!datetime) newErrors.datetime = 'Datetime is required'
      else {
        const dateError = validateDatetime(datetime)
        if (dateError) newErrors.datetime = dateError
      }
    }

    if (deliveryType === 'CURBSIDE') {
      if (!location.trim()) {
        newErrors.location = 'Location is required'
      }
      if (!datetime) {
        newErrors.datetime = 'Datetime is required'
      } else {
        const dateError = validateDatetime(datetime)
        if (dateError) {
          newErrors.datetime = dateError
        }
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')

    if (!validateForm()) {
      return
    }

    try {
      const orderData = {
        deliveryType,
        address: deliveryType === 'DELIVERY' ? address : undefined,
        location: deliveryType === 'CURBSIDE' ? location : undefined,
        datetime: deliveryType !== 'IN_STORE' ? datetime : undefined,
        storeId: deliveryType === 'IN_STORE' ? storeId : undefined
      }

      const data = await createOrder(orderData)
      setOrderId(data.id)
      navigate('/summary')
    } catch (err) {
      setSubmitError(err.response?.data?.error || 'Failed to create order')
    }
  }

  const handleSuggestTime = async () => {
    try {
      const data = await suggestTime()
      const suggestedDate = new Date(data.suggested)
      const localDatetime = suggestedDate.toISOString().slice(0, 16)
      setDatetime(localDatetime)
      setErrors((prev) => ({
        ...prev,
        datetime: null
      }))
    } catch (err) {
      console.error('Failed to get suggested time:', err)
    }
  }

  const handleLogout = () => {
    clearToken()
    navigate('/login')
  }

  const hasErrors = Object.values(errors).some((error) => error !== null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <nav className="bg-white border-b border-slate-200 px-8 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h2 className="text-xl font-semibold text-slate-800">Delivery Preferences</h2>
          <button
            onClick={handleLogout}
            className="text-slate-600 hover:text-slate-800 font-medium text-sm transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Choose Your Delivery Method</h1>
            <p className="text-slate-500">Select how you'd like to receive your order</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-4">Delivery Type</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className={`relative flex items-center p-5 border-2 rounded-xl cursor-pointer transition-all ${deliveryType === 'IN_STORE'
                  ? 'border-slate-700 bg-slate-50'
                  : 'border-slate-200 hover:border-slate-300'
                  }`}>
                  <input
                    type="radio"
                    value="IN_STORE"
                    checked={deliveryType === 'IN_STORE'}
                    onChange={(e) => handleDeliveryTypeChange(e.target.value)}
                    className="mr-3 w-4 h-4"
                  />
                  <span className="font-medium text-slate-700">In Store Pickup</span>
                </label>
                <label className={`relative flex items-center p-5 border-2 rounded-xl cursor-pointer transition-all ${deliveryType === 'DELIVERY'
                  ? 'border-slate-700 bg-slate-50'
                  : 'border-slate-200 hover:border-slate-300'
                  }`}>
                  <input
                    type="radio"
                    value="DELIVERY"
                    checked={deliveryType === 'DELIVERY'}
                    onChange={(e) => handleDeliveryTypeChange(e.target.value)}
                    className="mr-3 w-4 h-4"
                  />
                  <span className="font-medium text-slate-700">Home Delivery</span>
                </label>
                <label className={`relative flex items-center p-5 border-2 rounded-xl cursor-pointer transition-all ${deliveryType === 'CURBSIDE'
                  ? 'border-slate-700 bg-slate-50'
                  : 'border-slate-200 hover:border-slate-300'
                  }`}>
                  <input
                    type="radio"
                    value="CURBSIDE"
                    checked={deliveryType === 'CURBSIDE'}
                    onChange={(e) => handleDeliveryTypeChange(e.target.value)}
                    className="mr-3 w-4 h-4"
                  />
                  <span className="font-medium text-slate-700">Curbside Pickup</span>
                </label>
              </div>
            </div>

            {deliveryType === 'DELIVERY' && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => handleAddressChange(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition-all"
                    placeholder="Enter your full address"
                  />
                  {errors.address && (
                    <p className="text-red-600 text-sm mt-2">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Preferred Date & Time
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="datetime-local"
                      value={datetime}
                      onChange={(e) => handleDatetimeChange(e.target.value)}
                      className="flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition-all"
                    />
                    <button
                      type="button"
                      onClick={handleSuggestTime}
                      className="px-5 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-all font-medium whitespace-nowrap"
                    >
                      Suggest Time
                    </button>
                  </div>
                  {errors.datetime && (
                    <p className="text-red-600 text-sm mt-2">{errors.datetime}</p>
                  )}
                </div>
              </div>
            )}

            {deliveryType === 'CURBSIDE' && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Pickup Location Details
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => handleLocationChange(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition-all"
                    placeholder="e.g., Parking spot A3, Red sedan"
                  />
                  {errors.location && (
                    <p className="text-red-600 text-sm mt-2">{errors.location}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Pickup Date & Time
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="datetime-local"
                      value={datetime}
                      onChange={(e) => handleDatetimeChange(e.target.value)}
                      className="flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition-all"
                    />
                    <button
                      type="button"
                      onClick={handleSuggestTime}
                      className="px-5 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-all font-medium whitespace-nowrap"
                    >
                      Suggest Time
                    </button>
                  </div>
                  {errors.datetime && (
                    <p className="text-red-600 text-sm mt-2">{errors.datetime}</p>
                  )}
                </div>
              </div>
            )}

            {deliveryType === 'IN_STORE' && (
              <div className="animate-fadeIn">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Store ID (Optional)
                </label>
                <input
                  type="text"
                  value={storeId}
                  onChange={(e) => setStoreId(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition-all"
                  placeholder="Enter store identifier"
                />
              </div>
            )}

            {submitError && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {submitError}
              </div>
            )}

            <button
              type="submit"
              disabled={hasErrors}
              className="w-full bg-slate-800 text-white py-4 px-6 rounded-lg hover:bg-slate-700 transition-all font-semibold shadow-sm disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              Continue to Summary
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Delivery
