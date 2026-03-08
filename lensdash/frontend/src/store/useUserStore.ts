import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UserState {
  userId: string | null
  storeId: string | null
  setUserId: (id: string | null) => void
  setStoreId: (id: string | null) => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      userId: localStorage.getItem('userId'),
      storeId: localStorage.getItem('storeId'),
      setUserId: (id) => {
        if (id) localStorage.setItem('userId', id)
        else localStorage.removeItem('userId')
        set({ userId: id })
      },
      setStoreId: (id) => {
        if (id) localStorage.setItem('storeId', id)
        else localStorage.removeItem('storeId')
        set({ storeId: id })
      },
    }),
    {
      name: 'user-storage',
    }
  )
)
