import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Bookmark,
  BookMarked,
  MessageCircle,
  MoreHorizontal,
  Send,
} from "lucide-react";
import { Button } from "./ui/button";
import { FaHeart } from "react-icons/fa6";
import { CiHeart } from "react-icons/ci";
import CommentDialog from "./CommentDialog";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/constant/constant";
import { setPosts, setSelectedPost } from "@/redux/postSlice";
import { Badge } from "./ui/badge";
import { useFollowUnfollow } from "@/hooks/useFollowUnfollow";
import { setAuthUser } from "@/redux/authSlice";

const Post = ({ post }) => {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);

  const { user } = useSelector((store) => store.auth);
  const { posts } = useSelector((store) => store.post);
  const dispatch = useDispatch();

  const [liked, setLiked] = useState(post?.likes?.includes(user?._id));
  const [postLike, setPostLike] = useState(post?.likes?.length);
  const [comment, setComment] = useState(post?.comments);

  const changeEventHandler = (e) => {
    const inputText = e.target.value;
    setText(inputText.trim() ? inputText : "");
  };

  const likeOrDislikeHandler = async (postId) => {
    try {
      const action = liked ? "dislike" : "like";
      const res = await axios.get(`${USER_API_ENDPOINT}/post/${postId}/${action}`, {
        withCredentials: true,
      });

      const updateLikes = liked ? postLike - 1 : postLike + 1;
      setPostLike(updateLikes);
      setLiked(!liked);

      const updatedPostData = posts.map((p) =>
        p._id === postId
          ? {
              ...p,
              likes: liked
                ? p.likes.filter((id) => id !== user._id)
                : [...p.likes, user._id],
            }
          : p
      );
      dispatch(setPosts(updatedPostData));
      toast.success(res?.data?.message);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const deleteEventHandler = async () => {
    try {
      const res = await axios.delete(
        `${USER_API_ENDPOINT}/post/${post?._id}/delete`,
        { withCredentials: true }
      );
      toast.success(res?.data?.message);
      setOpen(false);

      const updatedPosts = posts.filter((p) => p?._id !== post?._id);
      dispatch(setPosts(updatedPosts));
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const commentHandler = async () => {
    try {
      const res = await axios.post(
        `${USER_API_ENDPOINT}/post/${post._id}/comment`,
        { text },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      const updatedCommentData = [...comment, res?.data?.comment];
      setComment(updatedCommentData);

      const updatedPosts = posts.map((p) =>
        p._id === post._id ? { ...p, comments: updatedCommentData } : p
      );
      dispatch(setPosts(updatedPosts));
      toast.success(res?.data?.message);
    } catch (error) {
      toast.error(error.response.data.message);
    }
    setText("");
  };

  const bookMarkHandler = async () => {
    try {
      const res = await axios.post(
        `${USER_API_ENDPOINT}/post/${post._id}/bookmark`,
        {},
        { withCredentials: true }
      );

      toast.success(res?.data?.message || "Saved Post");

      let updatedUser = {
        ...user,
        bookmarks: user?.bookmarks || [],
      };

      if (updatedUser.bookmarks.includes(post._id)) {
        updatedUser.bookmarks = updatedUser.bookmarks.filter(
          (id) => id.toString() !== post._id
        );
      } else {
        updatedUser.bookmarks = [...updatedUser.bookmarks, post._id];
      }

      dispatch(setAuthUser(updatedUser));
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const followUnfollow = useFollowUnfollow();

  return (
    <div className="my-8 w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto px-2">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Avatar className="w-10 h-10 sm:w-12 sm:h-12">
            <AvatarImage src={post?.author?.profilePicture} />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>

          <div>
            <h1 className="text-sm sm:text-base">{post?.author?.username}</h1>
            {user._id === post?.author?._id && (
              <Badge variant="secondary" className="text-xs">Author</Badge>
            )}
          </div>
        </div>

        <Dialog>
          <DialogTrigger>
            <MoreHorizontal className="cursor-pointer" />
          </DialogTrigger>

          <DialogContent className="flex flex-col items-center text-sm text-center space-y-3">

            {user?._id !== post?.author?._id && (
              <Button
                onClick={() => followUnfollow(post?.author?._id)}
                variant="secondary"
                className="w-full sm:w-[70%] font-bold text-red-500"
              >
                {user?.following?.includes(post?.author?._id)
                  ? "Following"
                  : "Follow"}
              </Button>
            )}

            <Button
              variant="ghost"
              onClick={bookMarkHandler}
              className="w-full sm:w-[70%]"
            >
              Add to Favorites
            </Button>

            {user._id === post?.author?._id && (
              <Button
                onClick={deleteEventHandler}
                variant="ghost"
                className="w-full sm:w-[70%] text-red-500 font-bold"
              >
                Delete
              </Button>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Post Image */}
      <img
        className="rounded-sm my-2 w-full aspect-square object-cover"
        src={post?.image}
        alt="post"
      />

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">

          {liked ? (
            <FaHeart
              size={26}
              className="text-red-500 cursor-pointer "
              onClick={() => likeOrDislikeHandler(post._id)}
            />
          ) : (
            <CiHeart
              size={28}
              className="cursor-pointer"
              onClick={() => likeOrDislikeHandler(post._id)}
            />
          )}

          <MessageCircle
            size={26}
            onClick={() => {
              dispatch(setSelectedPost(post));
              setOpen(true);
            }}
            className="cursor-pointer"
          />

          <Send size={26} className="cursor-pointer" />
        </div>

        {user?.bookmarks?.includes(post._id) ? (
          <BookMarked size={26} onClick={bookMarkHandler} className="cursor-pointer" />
        ) : (
          <Bookmark size={26} onClick={bookMarkHandler} className="cursor-pointer" />
        )}
      </div>

      <span className="font-medium block mb-1">{postLike} likes</span>

      {/* Caption */}
      <p className="text-sm sm:text-base">
        <span className="font-semibold mr-2 text-gray-700">
          {post?.author?.username}
        </span>
        {post?.caption}
      </p>

      {/* View comments */}
      {comment.length > 0 && (
        <span
          onClick={() => {
            dispatch(setSelectedPost(post));
            setOpen(true);
          }}
          className="cursor-pointer text-sm text-gray-500"
        >
          View all {comment.length} comments...
        </span>
      )}

      <CommentDialog open={open} setOpen={setOpen} />

      {/* Comment input */}
      <div className="flex items-center justify-between mt-2 gap-2">
        <input
          type="text"
          placeholder="Add a comment..."
          className="text-sm w-full bg-transparent outline-none"
          value={text}
          onChange={changeEventHandler}
        />

        {text && (
          <span
            className="text-blue-500 cursor-pointer font-medium"
            onClick={commentHandler}
          >
            Post
          </span>
        )}
      </div>
    </div>
  );
};

export default Post;
