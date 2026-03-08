import { Request, Response } from "express"
import { createStoreService } from "../services/store.service"

export const createStore = async (req: Request, res: Response) => {
  try {
    const result = await createStoreService(req.body)
    res.status(201).json(result)
  } catch (err) {
    res.status(500).json({ message: "Failed to create store", error: err })
  }
}