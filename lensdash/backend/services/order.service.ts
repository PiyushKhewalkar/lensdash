import Order from "../models/order.model"
import { findOrCreateCustomer, registerCustomerOrder } from "./customer.service"

interface CreateOrderInput {
  customerName: string
  customerPhone: string
  deliveryDate: Date
  notes?: string
}

export const createOrderService = async (storeId: string, input: CreateOrderInput) => {
  const customer = await findOrCreateCustomer({
    storeId,
    name: input.customerName,
    phone: input.customerPhone,
  })

  const order = await Order.create({
    storeId,
    customerId: customer._id,
    customerName: input.customerName,
    customerPhone: input.customerPhone,
    deliveryDate: input.deliveryDate,
    notes: input.notes,
  })

  await registerCustomerOrder((customer as any)._id.toString())

  return order
}

export const markOrderReadyService = async (orderId: string, storeId: string) => {
  const order = await Order.findOneAndUpdate(
    { _id: orderId, storeId },
    { status: "ready" },
    { new: true }
  )

  if (!order) throw new Error("Order not found or unauthorized")

  return order
}

export const getRecentOrdersService = async (storeId: string) => {
  return Order.find({ storeId })
    .sort({ createdAt: -1 })
    .limit(50)
    .lean()
}

export const getOrderDetailService = async (orderId: string, storeId: string) => {
  const order = await Order.findOne({ _id: orderId, storeId }).lean()
  if (!order) throw new Error("Order not found or unauthorized")
  return order
}