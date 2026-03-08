import { Router } from "express"
import { createStore } from "../controllers/store.controller"

const storeRouter = Router()

// Public onboarding
storeRouter.post("/onboard", createStore)

export default storeRouter
