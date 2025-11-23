import express from "express"
const router = express.Router()
import { editProfile, followOrUnfollow, getProfile, getSuggestedUsers, login, logout, register } from "../controllers/user.controller.js";
import isAuthenticated from "../Middleware/isAuthenticated.js";
import { upload } from "../utils/multer.js";



router.post('/register',register)
router.post('/login',login)
router.get('/logout',isAuthenticated,logout)
router.get('/profile/:id',isAuthenticated, getProfile)
router.post('/profile/edit',isAuthenticated,upload.single('profilePicture'),editProfile)
router.get('/getsuggested',isAuthenticated, getSuggestedUsers)
router.post('/followorunfollow/:id',isAuthenticated,followOrUnfollow)

export default router;