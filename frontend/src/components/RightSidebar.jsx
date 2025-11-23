import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import SuggestedUser from './SuggestedUser'

const RightSidebar = () => {
  const { user } = useSelector((store) => store.auth)

  return (
    // Only visible on medium and larger screens
    <div className="hidden md:block w-[32%] xl:w-[28%] px-4 mt-10 space-y-8">

      {/* PROFILE SECTION */}
      <div className="flex items-center gap-3">
        <Link to={`/profile/${user._id}`}>
          <Avatar className="w-12 h-12">
            <AvatarImage src={user?.profilePicture} alt="user_img" />
            <AvatarFallback>
              {user?.username?.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </Link>

        <div className="flex flex-col leading-tight">
          <Link
            to={`/profile/${user._id}`}
            className="font-semibold text-sm hover:underline"
          >
            {user?.username}
          </Link>
          <span className="text-gray-600 text-xs line-clamp-1">
            {user?.bio || "Bio here..."}
          </span>
        </div>
      </div>

      {/* SUGGESTED USERS */}
      <SuggestedUser />
    </div>
  )
}

export default RightSidebar

