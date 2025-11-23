import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'

const Comment = ({ comment }) => {
  return (
    <div className="my-2 px-1">
      <div className="flex items-start gap-3">

        {/* Responsive Avatar */}
        <Avatar className="w-10 h-10 md:w-12 md:h-12">
          <AvatarImage src={comment?.author?.profilePicture} alt="p-img" />
          <AvatarFallback>
            {comment?.author?.username?.slice(0, 2)?.toUpperCase() || "CN"}
          </AvatarFallback>
        </Avatar>

        {/* Text that wraps nicely */}
        <div className="flex flex-col">
          <h1 className="font-bold text-sm md:text-base break-all">
            {comment?.author?.username}
            <span className="font-normal pl-1 break-words">
              {comment?.text}
            </span>
          </h1>
        </div>

      </div>
    </div>
  )
}

export default Comment
