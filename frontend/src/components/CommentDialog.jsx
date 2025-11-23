import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "./ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Link } from "react-router-dom";
import { MoreHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { useDispatch, useSelector } from "react-redux";
import Comment from "./Comment";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/constant/constant";
import { setPosts } from "@/redux/postSlice";

const CommentDialog = ({ open, setOpen }) => {
  const [text, setText] = useState("");

  const { posts, selectedPost } = useSelector((store) => store.post);
  const dispatch = useDispatch();

  const [comment, setComment] = useState([]);

  useEffect(() => {
    if (selectedPost) {
      setComment(selectedPost.comments);
    }
  }, [selectedPost]);

  const changeEventHandler = (e) => {
    setText(e.target.value.trim() ? e.target.value : "");
  };

  const submitHandler = async () => {
    try {
      const res = await axios.post(
        `${USER_API_ENDPOINT}/post/${selectedPost._id}/comment`,
        { text },
        {
          
          withCredentials: true,
        }
      );

      const newComment = res?.data?.comment;

      const updatedCommentData = [...comment, newComment];
      setComment(updatedCommentData);

      // update redux
      const updatedPostList = posts.map((p) =>
        p._id === selectedPost._id ? { ...p, comments: updatedCommentData } : p
      );
      dispatch(setPosts(updatedPostList));

      toast.success(res?.data?.message);
      setText("");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        onInteractOutside={() => setOpen(false)}
        className="w-full sm:max-w-5xl p-0 flex flex-col"
      >
        {/* Accessibility Fixes (hidden) */}
        <DialogTitle className="sr-only">Post Comments</DialogTitle>
        <DialogDescription className="sr-only">
          View and add comments to this post.
        </DialogDescription>

        <div className="flex gap-3 w-full">
          {/* Left Image Section */}
          <div className="w-1/2">
            <img
              className="rounded-sm w-full aspect-square object-cover"
              src={selectedPost?.image}
              alt="post"
            />
          </div>

          {/* Right Side */}
          <div className="w-1/2 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b">
              <div className="flex items-center gap-3">
                <Link>
                  <Avatar>
                    <AvatarImage
                      src={selectedPost?.author?.profilePicture}
                      alt="author"
                    />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </Link>

                <Link className="font-semibold text-sm">
                  {selectedPost?.author?.username}
                </Link>
              </div>

             
              
            </div>

            {/* Comments Section */}
            <div className="flex-1 overflow-y-auto p-4 max-h-[450px] border-b">
              {comment?.map((c) => (
                <Comment key={c._id} comment={c} />
              ))}
            </div>

            {/* Footer */}
            <div className="p-3 flex items-center justify-between">
              <input
                type="text"
                placeholder="Add a comment..."
                className="outline-none text-sm w-full cursor-pointer"
                value={text}
                onChange={changeEventHandler}
              />

              {text && (
                <Button
                  className="bg-[#3BADF8] px-5 py-3 rounded-2xl"
                  type="submit"
                  onClick={submitHandler}
                >
                  Post
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CommentDialog;
