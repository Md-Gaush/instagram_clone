import {
  Heart,
  Home,
  LogOut,
  MessageCircleIcon,
  PlusSquare,
  Search,
  TrendingUp,
} from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { USER_API_ENDPOINT } from "@/constant/constant";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setAuthUser } from "@/redux/authSlice";
import CreatePost from "./CreatePost";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "./ui/button";
import { clearLikeNotification } from "@/redux/rtnSlice";

const LeftSideBar = () => {
  const { user } = useSelector((store) => store.auth);
  const { likeNotification } = useSelector((store) => store.rtn);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [open, setOpen] = useState();

  const sidebar = [
    { icon: <Home />, text: "Home" },
    { icon: <Search />, text: "Search" },
    { icon: <TrendingUp />, text: "TrendingUp" },
    { icon: <MessageCircleIcon />, text: "Message" },
    { icon: <Heart size="30" />, text: "Notification" },
    { icon: <PlusSquare />, text: "Create" },
    {
      icon: (
        <Avatar className="h-8 w-8">
          <AvatarImage src={user?.profilePicture} />
          <AvatarFallback>
            {user?.username?.slice(0, 2)?.toUpperCase() || "CN"}
          </AvatarFallback>
        </Avatar>
      ),
      text: "Profile",
    },
    { icon: <LogOut />, text: "Logout" },
  ];

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_ENDPOINT}/user/logout`, {
        withCredentials: true,
      });

      toast.success(res.data.message);
      navigate("/login");
      dispatch(setAuthUser(null));
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  const sidebarHandler = (textType) => {
    if (textType === "Logout") logoutHandler();
    else if (textType === "Create") setOpen(true);
    else if (textType === "Profile") navigate(`/profile/${user?._id}`);
    else if (textType === "Home") navigate("/");
    else if (textType === "Message") navigate("/chat");
  };

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <div className="hidden md:flex fixed top-0 z-10 px-6 border-r border-gray-300 w-[16%] h-screen flex-col">
        <div className="mt-10 mb-10 text-3xl font-bold text-center">
          Instagram
        </div>

        <div className="space-y-3">
          {sidebar.map((item, id) => (
            <div
              onClick={() => sidebarHandler(item.text)}
              key={id}
              className="flex items-center gap-4 py-4 px-2 rounded-xl hover:bg-gray-100 cursor-pointer transition"
            >
              {item.icon}
              <span className="text-lg font-semibold">{item.text}</span>

              {item.text === "Notification" && likeNotification.length > 0 && (
                <Popover
                  onOpenChange={(open) => {
                    if (!open) dispatch(clearLikeNotification());
                  }}
                >
                  <PopoverTrigger asChild>
                    <Button
                      size="icon"
                      className="absolute ml-3 bg-red-500 text-white h-5 w-5 rounded-full"
                      variant="secondary"
                    >
                      {likeNotification.length}
                    </Button>
                  </PopoverTrigger>

                  <PopoverContent className="w-64">
                    {likeNotification.length === 0 ? (
                      <p>No New Notification</p>
                    ) : (
                      likeNotification.map((notification) => (
                        <div
                          key={notification.userId}
                          className="flex items-center gap-3 py-2"
                        >
                          <Avatar className="h-8 w-8">
                            <AvatarImage
                              src={notification?.userDetails?.profilePicture}
                            />
                            <AvatarFallback>CN</AvatarFallback>
                          </Avatar>

                          <p className="text-sm">
                            <span className="font-bold">
                              {notification?.userDetails?.username}
                            </span>{" "}
                            liked your post
                          </p>
                        </div>
                      ))
                    )}
                  </PopoverContent>
                </Popover>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* MOBILE BOTTOM NAVBAR */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t z-50 px-4 py-2 flex justify-around">
        {sidebar.slice(0, 6).map((item, id) => (
          <div
            key={id}
            onClick={() => sidebarHandler(item.text)}
            className="flex flex-col items-center cursor-pointer"
          >
            {item.icon}
          </div>
        ))}

        {/* Profile Icon in Bottom Bar */}
        <div onClick={() => sidebarHandler("Profile")} className="cursor-pointer">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user?.profilePicture} />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <CreatePost open={open} setOpen={setOpen} />
    </>
  );
};

export default LeftSideBar;
