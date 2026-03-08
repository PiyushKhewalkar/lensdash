import { Router } from "express"
import {
  createOrder,
  markOrderReady,
  getRecentOrders,
  getOrderDetail,
} from "../controllers/order.controller"

const orderRouter = Router()

orderRouter.post("/", createOrder)
orderRouter.get("/recent", getRecentOrders)
orderRouter.get("/:orderId", getOrderDetail)
orderRouter.put("/:orderId/ready", markOrderReady)

export default orderRouter