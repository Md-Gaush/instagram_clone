import express from "express"
import isAuthenticated from "../Middleware/isAuthenticated.js";
import { createMessage, getAllMessages } from "../controllers/message.controller.js";
const router = express.Router()


router.post('/send/:id',isAuthenticated,createMessage)
router.get('/all/:id',isAuthenticated,getAllMessages)



export default router;