import React from 'react'
import { useSelector } from 'react-redux'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Link } from 'react-router-dom'
import { useFollowUnfollow } from '@/hooks/useFollowUnfollow'
import { Button } from './ui/button'

const SuggestedUser = () => {
  const { suggestedUser, user } = useSelector((store) => store.auth)

  if (!suggestedUser || suggestedUser.length === 0) return null

  const followUnfollow = useFollowUnfollow()

  return (
    <div className="w-full">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6 gap-8 ">
        <h2 className="text-gray-700 font-semibold text-2xl">
          Suggested for You
        </h2>
        <button className="text-blue-600  font-medium hover:underline">
          See All
        </button>
      </div>

      {/* USERS LIST */}
      <div className="space-y-5">
        {suggestedUser.map((u) => (
          <div
            key={u._id}
            className="flex items-center justify-between gap-5"
          >
            {/* Left */}
            <div className="flex items-center gap-3">
              <Link to={`/profile/${u._id}`}>
                <Avatar className="w-10 h-10">
                  <AvatarImage src={u.profilePicture || ""} />
                  <AvatarFallback>
                    {u.username?.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </Link>

              <div className="leading-tight max-w-[150px]">
                <Link
                  to={`/profile/${u._id}`}
                  className="font-semibold text-sm hover:underline block truncate "
                >
                  {u.username}
                </Link>

                <span className="text-gray-500 text-xs truncate block">
                  {u.bio || "Bio here..."}
                </span>
              </div>
            </div>

            {/* Follow Button */}
            <Button
              onClick={() => followUnfollow(u._id)}
              variant="secondary"
              className={`px-3 py-1 text-xs font-bold transition hover:bg-gray-400 ${
                user?.following?.includes(u._id)
                  ? "text-gray-700"
                  : "text-blue-500"
              }`}
            >
              {user?.following?.includes(u._id) ? "Following" : "Follow"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SuggestedUser
