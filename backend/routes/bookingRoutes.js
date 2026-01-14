import express from "express"
import { createBooking, getAllBookings, updateStatus } from "../controllers/bookingController.js"

const router = express.Router()

router.post("/", createBooking)
router.get("/", getAllBookings)
router.put("/:id/status", updateStatus)

export default router
