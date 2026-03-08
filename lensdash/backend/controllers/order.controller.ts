import { Request, Response } from "express"
import {
  createOrderService,
  markOrderReadyService,
  getRecentOrdersService,
  getOrderDetailService,
} from "../services/order.service"

export const createOrder = async (req: Request, res: Response) => {
  try {
    const order = await createOrderService(req.storeId as string, req.body)
    res.status(201).json(order)
  } catch (err) {
    res.status(500).json({ message: "Failed to create order", error: err })
  }
}

export const markOrderReady = async (req: Request, res: Response) => {
  try {
    const { orderId } = req.body
    const order = await markOrderReadyService(orderId as string, req.storeId as string)
    res.json(order)
  } catch (err) {
    res.status(500).json({ message: "Failed to update order", error: err })
  }
}

export const getRecentOrders = async (req: Request, res: Response) => {
  try {
    const orders = await getRecentOrdersService(req.storeId as string)
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders", error: err })
  }
}

export const getOrderDetail = async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params
    const order = await getOrderDetailService(orderId as string, req.storeId as string)
    res.json(order)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch order details", error: err })
  }
}