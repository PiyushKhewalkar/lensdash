import { Request, Response } from "express"
import {
  findCustomerByPhone,
  getCustomerOrders,
  getStoreCustomers,
} from "../services/customer.service"

export const getCustomerByPhone = async (req: Request, res: Response) => {
  try {
    const { phone } = req.query

    if (!phone) {
      return res.status(400).json({ message: "Phone is required" })
    }

    const customer = await findCustomerByPhone(req.storeId as string, phone as string)

    res.json(customer || null)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch customer", error: err })
  }
}

export const getCustomerHistory = async (req: Request, res: Response) => {
  try {
    const { phone } = req.params

    const orders = await getCustomerOrders(req.storeId as string, phone as string)

    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch history", error: err })
  }
}

export const getCustomers = async (req: Request, res: Response) => {
  try {
    const customers = await getStoreCustomers(req.storeId as string)
    res.json(customers)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch customers", error: err })
  }
}