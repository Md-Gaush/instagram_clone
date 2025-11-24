import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useGetUserProfile } from "@/hooks/useGetUserProfile";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { AtSignIcon, Heart, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { useFollowUnfollow } from "@/hooks/useFollowUnfollow";

const Profile = () => {
  const { id } = useParams();
  useGetUserProfile(id);

  const { userProfile, user } = useSelector((store) => store.auth);
  const isLoggedInUserProfile = user?._id === userProfile?._id;
  const isFollowing = user?.following?.includes(userProfile?._id);
  const [activeTab, setActiveTab] = useState("posts");

  console.log('hii')
console.log("userProfile",userProfile)

  const handleTabChange = (tab) => {
    if (tab === "tags" || tab === "reels") {
      toast.info(`${tab.toUpperCase()} feature is under development.`);
    } else {
      setActiveTab(tab);
    }
  };

  const followUnfollow = useFollowUnfollow();

  const displayPost =
  activeTab === "posts" ? userProfile?.posts || [] : userProfile?.bookmarks || [];

  if (!userProfile) return <div>Loading...</div>;

  return (
    <div className="flex max-w-5xl justify-center mx-auto px-4 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-10 sm:gap-20 py-10 w-full">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-0">
          
          {/* PROFILE IMAGE */}
          <section className="flex items-center justify-center">
            <Avatar className="w-28 h-28 sm:w-32 sm:h-32">
              <AvatarImage src={userProfile?.profilePicture} alt="image" />
              <AvatarFallback>
                {userProfile?.username?.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </section>

          {/* PROFILE DATA */}
          <section>
            <div className="flex flex-col gap-5">

              {/* USERNAME + BUTTONS */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 gap-3">
                <h1 className="mr-5 text-xl sm:text-2xl">
                  {userProfile?.username}
                </h1>

                {/* BUTTONS */}
                {isLoggedInUserProfile ? (
                  <div className="flex flex-wrap gap-2">
                    <Link to="/account/edit">
                      <Button variant="secondary" className="h-8">
                        Edit Profile
                      </Button>
                    </Link>
                    <Button variant="secondary" className="h-8">
                      View archive
                    </Button>
                    <Button variant="secondary" className="h-8">
                      Ad tools
                    </Button>
                  </div>
                ) : !isFollowing ? (
                  <Button
                    onClick={() => followUnfollow(userProfile?._id)}
                    className="bg-[#0095F6] hover:bg-[#5c91b4] h-8"
                  >
                    Follow
                  </Button>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={() => followUnfollow(userProfile?._id)}
                      className="bg-[#0095F6] hover:bg-[#5c91b4] h-8"
                    >
                      UnFollow
                    </Button>

                    <Link to="/chat">
                      <Button
                        variant="secondary"
                        className="bg-gray-500 hover:bg-[#5c91b4] h-8"
                      >
                        Message
                      </Button>
                    </Link>
                  </div>
                )}
              </div>

              {/* FOLLOWERS / FOLLOWING / POSTS */}
              <div className="flex justify-center sm:justify-start items-center gap-8 text-sm">
                <p>
                  <span className="font-semibold">
                    {userProfile?.posts?.length}
                  </span>{" "}
                  Posts
                </p>
                <p>
                  <span className="font-semibold">
                    {userProfile?.following?.length}
                  </span>{" "}
                  Following
                </p>
                <p>
                  <span className="font-semibold">
                    {userProfile?.followers?.length}
                  </span>{" "}
                  Followers
                </p>
              </div>

              {/* BIO */}
              <div className="flex flex-col gap-1 text-center sm:text-left">
                <span>{userProfile?.bio || "bio here..."}</span>
                <Badge className="px-4 py-2 text-base gap-1 w-fit mx-auto sm:mx-0" variant="secondary">
                  <AtSignIcon />
                  {userProfile?.username}
                </Badge>

                <div className="flex flex-col font-serif leading-tight">
                  <span>MERN Stack Developer</span>
                  <span>Grow and Shine ✨</span>
                  <span>Learning with Mohammad Gaush</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* POSTS / SAVED TABS */}
        <div className="border-t border-gray-200">
          <div className="flex items-center justify-center gap-6 sm:gap-10 text-sm">
            {["posts", "saved", "reels", "tags"].map((tab) => (
              <span
                key={tab}
                className={`py-3 cursor-pointer ${
                  activeTab === tab ? "font-bold" : ""
                }`}
                onClick={() => handleTabChange(tab)}
              >
                {tab.toUpperCase()}
              </span>
            ))}
          </div>

          {/* POSTS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {displayPost?.length === 0 ? (
              <div className="col-span-3 text-center py-10 text-gray-500 text-lg">
                User has not posted yet
              </div>
            ) : (
              displayPost?.map((post) => (
                <div key={post?._id} className="relative group cursor-pointer">
                  <img
                    src={post?.image}
                    alt="image"
                    className="w-full aspect-square object-cover"
                  />

                  {/* HOVER OVERLAY */}
                  <div
                    className="absolute inset-0 flex items-center justify-center 
                      bg-black bg-opacity-50 opacity-0 
                      group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="flex items-center text-white space-x-4">
                      <Button variant="secondary" className="flex items-center gap-2">
                        <Heart />
                        <span>{post?.likes?.length}</span>
                      </Button>

                      <Button variant="secondary" className="flex items-center gap-2">
                        <MessageCircle />
                        <span>{post?.comments?.length}</span>
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
