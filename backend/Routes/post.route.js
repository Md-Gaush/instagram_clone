import express from "express"
import isAuthenticated from "../Middleware/isAuthenticated.js";
import { upload } from "../utils/multer.js";
import { addComment, bookMarkPost, deletePost, dislike, getAllPost, getCommentOfPost, getUserPosts, like, newPost } from "../controllers/post.controller.js";
const router = express.Router()


router.post('/addpost',isAuthenticated,upload.single('image'),newPost)

 router.get('/all',getAllPost)
 router.get('/userpost/all',isAuthenticated,getUserPosts)
 router.get('/:id/like',isAuthenticated,like)
 router.get('/:id/dislike',isAuthenticated,dislike)
 router.post('/:id/comment',isAuthenticated,addComment)
 router.get('/:id/comment/all',isAuthenticated,getCommentOfPost)
 router.delete('/:id/delete',isAuthenticated,deletePost)
 router.post('/:id/bookmark',isAuthenticated,bookMarkPost)
 

export default router;