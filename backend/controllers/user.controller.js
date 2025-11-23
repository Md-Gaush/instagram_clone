import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import getDataUri from "../utils/dataUri.js";
import cloudinary from "../utils/cloudinary.js";
import { Post } from "../models/post.model.js";


// user register
export const register = async (req, res) => {
  try {
    const { username, email, password, gender } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({
        mesaage: "All Failed Are Requrired",
        success: false,
      });
    }
    const user = await User.findOne({ email });
    if (user) {
      return res.status(302).json({
        message: "You Have A Account",
        success: false,
      });
    }
    const hashedPassword = await bcrypt.hash(password, 16);
    await User.create({
      username,
      email,
      gender,
      password: hashedPassword,
    });
    return res.status(201).json({
      message: "Register account successfully.. ",
      success: true,
      
    });
  } catch (error) {
    return res.status(500).json({
        message: "Internal server error",
        success: false,
       
      });
  }
};

// user login
export const login = async (req,res)=>{
    try {
        const {email,password} = req.body
        if(!email || !password){
            return res.status(301).json({
                message :"All Failed Are Required",
                success:false
            })
        };
        let user = await User.findOne({email})
        if(!user){
            return res.status(404).json({
               message :"Incorrect email and password",
               success:false
            })
        };
        const isPasswordMatch = await bcrypt.compare(password,user.password)
        if(!isPasswordMatch){
            return res.status(404).json({
                message : "Incorrect email and password",
                success : false
             })
        }
        const token = await jwt.sign({userId:user._id},process.env.SECRET_KEY,{expiresIn:"1d"})

     //populate each post if in the post array
    //  const populatePosts = await Promise.all(
    //   user.posts.map(async(postId)=>{
    //     const post = await Post.findById(postId)
    //    if(post.author.equals(user._id)){
    //     return post
    //    }
    //    return null
    //   })
    //  )
    const populatePosts = await Post.find({ _id: { $in: user.posts } })
  .populate({
    path: "author",
    select: "username profilePicture"
  })
  .populate({
    path: "comments",
    populate: {
      path: "author",
      select: "username profilePicture"
    }
  });

        user = {
          _id:user._id,
          username:user.username,
          email : user.email,
          profilePicture:user.profilePicture ,
          bio: user.bio,
          gender:user.gender ,
          followers:user.followers ,
          following:user.following,
          posts:populatePosts
         
        }
       
    
        return res.cookie("token",token,{httpOnly:true,sameSite:"strict",maxAge:1*24*60*60*1000}).json({
          message:`Wlecome Back ${user.username} `,
          success :true,
          user
        })
    } catch (error) {
      console.log(error)
        return res.status(500).json({
            message: "Internal server error1",
            success: false,
          });
    }
}

// user logout
export const logout = async(req,res)=>{
  try {
      return res.cookie("token","",{maxAge:0}).json({
        message:"logout successfully",
        success:true
      })
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

// user get profile
export const getProfile = async(req,res)=>{
  try {
    const userId = req.params.id
    
    let user = await User.findById(userId)
  .populate({
    path: "posts",
    options: { sort: { createdAt: -1 } }
  })
  .populate({
    path: "bookmarks",
    options: { sort: { createdAt: -1 } }
  });
    return res.status(200).json({
      user,
      success:true
    })
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

// edit profile
export const editProfile = async(req,res)=>{
  try {
    const userId = req.id;
    const {bio,gender} = req.body;
    const profilePicture = req.file
    let cloudResponse;
    if(profilePicture){
     const fileUri =  getDataUri(profilePicture)
    cloudResponse = await cloudinary.uploader.upload(fileUri.content)
    }
    let user = await User.findById(userId)
    if(!user){
      return res.status(404).json({
        message:"user not found",
        success:false
      })
    };
    if(bio) user.bio = bio;
    if(gender) user.gender = gender;
    if(profilePicture) user.profilePicture = cloudResponse.secure_url
     await user.save();
     return res.status(201).json({
      message:"Edit profile",
      success:true,
      user
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

// suggested user
export const getSuggestedUsers = async(req,res)=>{
   try {
       const userId = req.id;
       const suggestedUsers = await User.find({_id:{$ne:userId}}).select("-password")
       return res.status(201).json({
        success:true,
        suggestedUsers
       })
   } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
   }
}

// follow and unfollow
  export const followOrUnfollow = async(req,res)=>{
   try {
     const followKrneWala = req.id;
     const jiskoFollowKarunga = req.params.id
     if(followKrneWala === jiskoFollowKarunga){
      return res.status(301).json({
        message:"you cann't follow/unfollow yourself",
        success:false,
       })
     }
     const user = await User.findById(followKrneWala);
     const targetUser = await User.findById(jiskoFollowKarunga)
     // check follow karna hai ya unfollow
       const isFollowing = user.following.includes(jiskoFollowKarunga);
       if(isFollowing){
        // unfollow
        await Promise.all([
          User.updateOne({_id:followKrneWala},{$pull:{following:jiskoFollowKarunga}}),
          User.updateOne({_id:jiskoFollowKarunga},{$pull:{followers:followKrneWala}})
        ])
        return res.status(201).json({message:"UnFollowed successfully",success:true})
       }else{
        // follow
        await Promise.all([
          User.updateOne({_id:followKrneWala},{$push:{following:jiskoFollowKarunga}}),
          User.updateOne({_id:jiskoFollowKarunga},{$push:{followers:followKrneWala}})
        ])
        return res.status(201).json({message:"Follow successfully",success:true})
       }
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}