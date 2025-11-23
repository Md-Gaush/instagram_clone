import { User } from "../models/user.model.js";
import sharp from "sharp";
import getDataUri from "../utils/dataUri.js";
import { Post } from "../models/post.model.js";
import cloudinary from "../utils/cloudinary.js";
import { Comment } from "../models/comment.model.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

// create post
export const newPost = async (req, res) => {
  try {
    const { caption } = req.body;
    const image = req.file;
    const authorId = req.id;

    if (!image) {
      return res.status(400).json({
        message: "image required",
        success: false,
      });
    }
    //image upload
    const optimizedImageBuffer = await sharp(image.buffer)
      .resize({ width: 800, height: 800, fit: "inside" })
      .jpeg({ quality: 80 })
      .toBuffer();

    const fileUri = getDataUri({
      originalname: image.originalname,
      buffer: optimizedImageBuffer,
    });
    const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
    const newPost = await Post.create({
      caption,
      image: cloudResponse.secure_url,
      author: authorId,
    });

    await User.findByIdAndUpdate(authorId, { $push: { posts: newPost._id } });
    await newPost.populate({
      path: "author",
      select: "-password",
    });
    return res.status(200).json({
      message: "new post added",
      success: true,
      newPost,
    });
  } catch (error) {
    console.log(error);
  }
};

// get all posts
export const getAllPost = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate({ path: "author", select: "username profilePicture" })
      .populate({
        path: "comments",
        sort: { createdAt: -1 },
        populate: { path: "author", select : "username profilePicture" },
      });
    return res.status(201).json({
      success: true,
      posts,
    });
  } catch (error) {
    console.log(error);
  }
};

// get posts of user
export const getUserPosts = async (req, res) => {
  try {
    const authorId = req.id;
    const userPosts = await Post.find({ author: authorId })
      .sort({ createdAt: -1 })
      .populate({
        path: "author",
        select: "username profilePicture",
      })
      .populate({
        path: "comments",
        sort: { createdAt: -1 },
        populate: { path: "author", select: "username profilePicture" },
      });
    return res.status(201).json({
      userPosts,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

// like 
export const like = async (req, res) => {
  try {
    const userId = req.id;
    const postId = req.params.id;
    let post = await Post.findById(postId);

    await post.updateOne({ $addToSet: { likes: userId } });

    // implement socket io for real time notification
    const user = await User.findById(userId).select("username profilePicture");
    const postOwnerId = post.author.toString()
    if(postOwnerId !== userId){
      // emit a notification event
      const notification = {
        type:'like',
        userId,
        userDetails:user,
        postId,
        message:'Your post is liked'
      }
      const postOwnerSocketId = getReceiverSocketId(postOwnerId)
      io.to(postOwnerSocketId).emit('notification',notification)
    }

    return res.status(200).json({
      message: "Post liked",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//  dislike
export const dislike = async (req, res) => {
  try {
    const userId = req.id;
    const postId = req.params.id;
    let post = await Post.findById(postId);

    await post.updateOne({ $pull: { likes: userId } });

     // implement socket io for real time notification
     const user = await User.findById(userId).select("username profilePicture");
     const postOwnerId = post.author.toString()
     if(postOwnerId !== userId){
       // emit a notification event
       const notification = {
         type:'dislike',
         userId,
         userDetails:user,
         postId,
         message:'Your post is disliked'
       }
       const postOwnerSocketId = getReceiverSocketId(postOwnerId)
       io.to(postOwnerSocketId).emit('notification',notification)
     }


    return res.status(200).json({
      message: "Post dislike",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

// add comment
export const addComment = async (req, res) => {
  try {
    const userId = req.id;
    const postId = req.params.id;
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Text is required",
      });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    // Create comment — store only postId
    const newComment = await Comment.create({
      text,
      author: userId,
      post: postId,
    });

    // Push comment id to post
    post.comments.push(newComment._id);
    await post.save();

    // Populate after creating
    const populatedComment = await Comment.findById(newComment._id)
      .populate({ path: "author", select: "username profilePicture" });

    return res.status(201).json({
      message: "Comment added",
      success: true,
      comment: populatedComment,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getCommentOfPost = async(req,res)=>{
  try {
      const postId = req.params.id
      const comments = await Comment.find({post:postId}).populate({
        path:'author',
        select:"username profilePicture"
      })
      if(!comments){
        return res.status(404).json({message:'No comments found for this post',success:false});
      }
      return res.status(200).json({
        success:true,
        comments
      })
  } catch (error) {
    console.log(error)
  }
}

// deltepost
export const deletePost = async(req,res)=>{
   try {
     const postId = req.params.id;
     const authorId = req.id;

     let post = await Post.findById(postId)
      // check if the logged-in user is the owner of the post
      if (post.author.toString() !== authorId.toString()){
        return res.status(403).json({
          message: "You are not allowed to delete this post",
          success: false,
        });
      }
      // delete post
      await Post.findByIdAndDelete(postId);
      // remove postId from user
      let user = await User.findById(authorId);
      user.posts = user.posts.filter(id => id.toString() !== postId)
        await user.save();

        // delete associated comments
        await Comment.deleteMany({post:postId})
      return res.status(200).json({
        message: "Post deleted successfully",
        success: true,
      });
   } catch (error) {
    console.log(error);
   }
}

// bookmark post
export const bookMarkPost = async(req,res)=>{
  try {
    const userId = req.id;
    const postId = req.params.id;
    const post = await Post.findById(postId)
    const user = await User.findById(userId)
    if(user.bookmarks.includes(post._id)){
       // remove bookmark
       await user.updateOne({$pull:{bookmarks:postId}})
       return res.status(201).json({message:"post remove from bookmark",success:true})
    }else{
      // bookmark
      await user.updateOne({$addToSet:{bookmarks:postId}})
      return res.status(201).json({message:"post bookmark",success:true})
    }
  } catch (error) {
    console.log(error)
  }
}