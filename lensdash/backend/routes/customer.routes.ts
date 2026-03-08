import { Router } from "express"
import {
  getCustomerByPhone,
  getCustomerHistory,
  getCustomers,
} from "../controllers/customer.controller"

const customerRouter = Router()

customerRouter.get("/", getCustomers)

// Autofill lookup
customerRouter.get("/by-phone", getCustomerByPhone)

// Customer order history
customerRouter.get("/history/:phone", getCustomerHistory)

export default customerRouter