import Store from "../models/store.model"
import User from "../models/user.model"

interface CreateStoreInput {
  storeName: string
  ownerName: string
  phone: string
  address?: string
}

export const createStoreService = async (input: CreateStoreInput) => {
  // 1️⃣ Create store
  const store = await Store.create({
    name: input.storeName,
    phone: input.phone,
    address: input.address,
  })

  // 2️⃣ Create shared login user
  const user = await User.create({
    name: input.ownerName,
    phone: input.phone,
    storeId: store._id,
  })

  // 3️⃣ Back-link user to store (optional but useful)
  store.userId = user._id
  await store.save()

  return {
    store,
    user,
  }
}