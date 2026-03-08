import { Types } from "mongoose"

declare global {
  namespace Express {
    interface Request {
      user?: {
        _id: Types.ObjectId
        storeId: Types.ObjectId
        phone: string
        name: string
      }
      storeId?: string
    }
  }
}