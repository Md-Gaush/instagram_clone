import React, { useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader } from "./ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "./ui/button";
import { readFileDataUrl, USER_API_ENDPOINT } from "@/constant/constant";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "@/redux/postSlice";
import { UseGetPosts } from "@/hooks/UseGetPosts";

const CreatePost = ({ open, setOpen }) => {
  const imageRef = useRef();
  const [file, setFile] = useState("");
  const [caption, setCaption] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { user } = useSelector((store) => store.auth);
  const { posts } = useSelector((store) => store.post);
  const dispatch = useDispatch();
  UseGetPosts();

  const fileChangeHandler = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFile(file);
      const dataUri = await readFileDataUrl(file);
      setImagePreview(dataUri);
    }
  };

  const createPostHandler = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData();
    formData.append("caption", caption);
    if (file) formData.append("image", file);

    try {
      const res = await axios.post(
        `${USER_API_ENDPOINT}/post/addpost`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );

      toast.success(res?.data?.message);
      dispatch(setPosts([res?.data?.newPost, ...posts]));
      setOpen(false);
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setIsLoading(false);
    }

    setCaption("");
    setImagePreview("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        onInteractOutside={() => setOpen(false)}
        className="
          w-full
          sm:max-w-xl
          max-h-[90vh]
          overflow-y-auto
          p-4
          rounded-xl
        "
      >
        <DialogHeader className="text-xl font-bold text-center">
          Create New Post
        </DialogHeader>

        {/* User Details */}
        <div className="flex items-center gap-3 mt-2">
          <Avatar className="h-12 w-12">
            <AvatarImage src={user?.profilePhoto} />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <h1 className="font-semibold text-sm truncate">{user?.username}</h1>
            <span className="text-gray-600 text-xs break-all">{user?.bio}</span>
          </div>
        </div>

        {/* Caption */}
        <Textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="focus-visible:ring-transparent border-none mt-3"
          placeholder="Write a caption..."
        />

        {/* Image Preview */}
        {imagePreview && (
          <div className="w-full h-60 mt-3 rounded-md overflow-hidden flex justify-center">
            <img
              src={imagePreview}
              alt="preview"
              className="object-contain w-full h-full rounded-md"
            />
          </div>
        )}

        {/* Hidden Input */}
        <input
          type="file"
          className="hidden"
          ref={imageRef}
          onChange={fileChangeHandler}
        />

        {/* Select Image Button */}
        <Button
          className="w-full sm:w-fit mx-auto mt-3 bg-[#0095F6] hover:bg-[#256ea7]"
          onClick={() => imageRef.current.click()}
        >
          Select from Device
        </Button>

        {/* Post Button */}
        {imagePreview &&
          (isLoading ? (
            <Button className="w-full sm:w-fit mt-3 flex items-center gap-2" disabled>
              <Loader2 className="animate-spin" />
              Please Wait...
            </Button>
          ) : (
            <Button
              type="submit"
              className="w-full sm:w-fit mt-3 bg-[#0095F6]"
              onClick={createPostHandler}
            >
              Post
            </Button>
          ))}
      </DialogContent>
    </Dialog>
  );
};

export default CreatePost;
