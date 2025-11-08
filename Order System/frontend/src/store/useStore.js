import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useStore = create(
  persist(
    (set) => ({
      token: null,
      setToken: (token) => set({ token }),
      clearToken: () => set({ token: null }),

      delivery: {
        deliveryType: 'IN_STORE',
        address: '',
        location: '',
        datetime: '',
        storeId: ''
      },
      setDelivery: (data) => set((state) => ({
        delivery: { ...state.delivery, ...data }
      })),
      clearDelivery: () => set({
        delivery: {
          deliveryType: 'IN_STORE',
          address: '',
          location: '',
          datetime: '',
          storeId: ''
        }
      }),

      orderId: null,
      setOrderId: (id) => set({ orderId: id })
    }),
    {
      name: 'delivery-app-storage'
    }
  )
)

export default useStore
