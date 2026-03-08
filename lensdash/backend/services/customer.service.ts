import Customer from "../models/customer.model"
import Order from "../models/order.model"

interface FindOrCreateCustomerInput {
  storeId: string
  name: string
  phone: string
}

export const findOrCreateCustomer = async ({
  storeId,
  name,
  phone,
}: FindOrCreateCustomerInput) => {
  const customer = await Customer.findOneAndUpdate(
    { storeId, phone },

    {
      $set: { name },
      $setOnInsert: {
        storeId,
        phone,
        totalOrders: 0,
      },
    },

    {
      new: true,
      upsert: true,
    }
  )

  return customer
}

export const registerCustomerOrder = async (customerId: string) => {
  await Customer.findByIdAndUpdate(customerId, {
    $inc: { totalOrders: 1 },
    $set: { lastOrderAt: new Date() },
  })
}

export const findCustomerByPhone = async (
  storeId: string,
  phone: string
) => {
  return Customer.findOne({ storeId, phone }).lean()
}

export const getCustomerOrders = async (
  storeId: string,
  phone: string
) => {
  return Order.find({ storeId, customerPhone: phone })
    .sort({ createdAt: -1 })
    .lean()
}

export const getStoreCustomers = async (storeId: string) => {
  return Customer.find({ storeId }).sort({ createdAt: -1 }).lean()
}