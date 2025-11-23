import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { USER_API_ENDPOINT } from "@/constant/constant";
import { setAuthUser } from "@/redux/authSlice";
import { toast } from "sonner";

const EditProfile = () => {
  const imgRef = useRef();
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [input, setInput] = useState({
    profilePicture: user?.profilePicture,
    bio: user?.bio,
    gender: user?.gender,
  });

  const fileChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setInput({ ...input, profilePicture: file });
    }
  };

  const selectChangeHandler = (value) => {
    setInput({ ...input, gender: value });
  };

  const EditHandler = async () => {
    setLoading(true);
    const formData = new FormData();

    formData.append("bio", input.bio);
    formData.append("gender", input.gender);

    if (input.profilePicture) {
      formData.append("profilePicture", input.profilePicture);
    }

    try {
      const res = await axios.post(
        `${USER_API_ENDPOINT}/user/profile/edit`,
        formData,
        { withCredentials: true }
      );

      const updatedData = {
        ...user,
        bio: res?.data?.user?.bio,
        profilePicture: res?.data?.user?.profilePicture,
        gender: res?.data?.user?.gender,
      };

      dispatch(setAuthUser(updatedData));
      toast.success(res?.data?.message);
      navigate(`/profile/${user?._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        max-w-2xl mx-auto px-4 sm:px-6 py-8
        w-full
      "
    >
      <section className="flex flex-col gap-6 w-full">
        <h1 className="font-bold text-2xl text-center sm:text-left">Edit Profile</h1>

        {/* Profile Card */}
        <div
          className="
            flex flex-col sm:flex-row
            items-center justify-between gap-4
            bg-gray-100 rounded-xl p-4
          "
        >
          <div className="flex items-center gap-3">
            <Link to={`/profile/${user._id}`}>
              <Avatar className="h-16 w-16">
                <AvatarImage src={user?.profilePicture} alt="user_img" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </Link>

            <div className="min-w-0">
              <h1 className="font-bold text-lg truncate">{user?.username}</h1>
              <span className="text-gray-600 text-sm break-all">
                {user?.bio || "Bio here..."}
              </span>
            </div>
          </div>

          <Input type="file" ref={imgRef} onChange={fileChangeHandler} className="hidden" />

          <Button
            onClick={() => imgRef.current.click()}
            className="bg-[#0095F6] hover:bg-[#7bbbe5ee] w-full sm:w-fit"
          >
            Change Photo
          </Button>
        </div>

        {/* Bio */}
        <div>
          <h1 className="font-serif text-xl mb-2">Bio</h1>
          <Textarea
            value={input?.bio}
            onChange={(e) => setInput({ ...input, bio: e.target.value })}
            className="focus-visible:ring-transparent"
          />
        </div>

        {/* Gender */}
        <div>
          <h1 className="font-serif text-xl mb-2">Gender</h1>
          <Select onValueChange={selectChangeHandler}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder={input?.gender} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Submit */}
        <div className="flex justify-center sm:justify-end">
          {loading ? (
            <Button className="w-full sm:w-fit">
              <Loader2 className="animate-spin mr-2 h-4 w-4" />
              Please Wait...
            </Button>
          ) : (
            <Button
              onClick={EditHandler}
              className="bg-[#0095F6] hover:bg-[#67a4cd] w-full sm:w-fit"
            >
              Submit
            </Button>
          )}
        </div>
      </section>
    </div>
  );
};

export default EditProfile;
