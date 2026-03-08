import { Request, Response, NextFunction } from "express"
import User from "../models/user.model"

export const authContext = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.header("x-user-id")

    if (!userId) {
      return res.status(401).json({ message: "Missing x-user-id header" })
    }

    const user = await User.findById(userId).lean()

    if (!user) {
      return res.status(401).json({ message: "Invalid user" })
    }

    // attach context
    req.user = user as any
    req.storeId = user.storeId.toString()

    next()
  } catch (error) {
    console.error("Auth middleware error:", error)
    res.status(500).json({ message: "Auth middleware failure" })
  }
}