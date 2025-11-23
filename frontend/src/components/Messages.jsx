import React, { useEffect, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetAllMessages } from "@/hooks/useGetAllMessages";
import { useGetRTM } from "@/hooks/useGetRTM";

const Messages = ({ selectedUser }) => {
  useGetRTM();
  useGetAllMessages();

  const { messages } = useSelector((store) => store.chat);
  const { user } = useSelector((store) => store.auth);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="overflow-y-auto flex-1 p-4 bg-gray-50 w-full max-h-screen">

      {/* Header */}
      <div className="flex justify-center mb-6">
        <div className="flex flex-col items-center gap-3 text-center">

          {/* Responsive avatar */}
          <Avatar className="w-16 h-16 sm:w-20 sm:h-20 shadow-md border">
            <AvatarImage src={selectedUser?.image} alt="image" />
            <AvatarFallback>
              {selectedUser?.username?.slice(0, 2)?.toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <span className="text-lg sm:text-xl font-semibold text-gray-800">
            {selectedUser?.username}
          </span>

          <Link to={`/profile/${selectedUser?._id}`} className="w-full flex justify-center">
            <Button
              className="rounded-full px-4 py-1 sm:px-6"
              variant="secondary"
            >
              View Profile
            </Button>
          </Link>

        </div>
      </div>

      {/* Messages */}
      <div className="flex flex-col gap-3 mt-1 pb-4">

        {messages?.map((msg) => {
          const isMe = msg?.senderId === user?._id;

          return (
            <div
              key={msg?._id}
              className={`flex ${isMe ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-3 py-2 sm:px-4 sm:py-2 rounded-2xl max-w-[80%] sm:max-w-xs text-sm shadow transition-all 
                ${
                  isMe
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-white border text-gray-700 rounded-bl-none"
                }
              `}
              >
                {msg.message}
              </div>
            </div>
          );
        })}

        <div ref={bottomRef}></div>
      </div>
    </div>
  );
};

export default Messages;
