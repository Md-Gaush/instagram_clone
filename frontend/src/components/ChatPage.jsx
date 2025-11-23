import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { setSelectedUser } from "@/redux/authSlice";
import { Button } from "./ui/button";
import { MessageCircleCode } from "lucide-react";
import Messages from "./Messages";
import { Input } from "./ui/input";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/constant/constant";
import { setMessages } from "@/redux/chatSlice";
import { toast } from "sonner";

const ChatPage = () => {
  const [textMessage, setTextMessage] = useState("");
  const { user, suggestedUser, selectedUser } = useSelector(
    (store) => store.auth
  );
  const { onlineUsers, messages } = useSelector((store) => store.chat);

  const dispatch = useDispatch();

  const sendMessageHandler = async (reciverId) => {
    try {
      const res = await axios.post(
        `${USER_API_ENDPOINT}/chat/send/${reciverId}`,
        { message: textMessage },
        {
          withCredentials: true,
        }
      );

      dispatch(setMessages([...messages, res?.data?.newMessage]));
      toast.success(res?.data?.message || "Message Sent");
    } catch (error) {
      console.log(error);
    }
    setTextMessage("");
  };

  useEffect(() => {
    return () => {
      dispatch(setSelectedUser(null));
    };
  }, []);

  return (
    <div className="flex flex-col md:flex-row md:ml-[16%] h-screen">

      {/* LEFT SIDEBAR */}
      <section className="w-full md:w-1/4 my-4 md:my-8 border-b md:border-b-0 md:border-r border-gray-300">
        <h1 className="font-bold mb-4 px-3 text-xl">{user?.username}</h1>
        <hr className="mb-4 border-gray-400" />

        {/* USER LIST */}
        <div className="overflow-y-auto h-[60vh] md:h-[80vh]">
          {suggestedUser?.map((suggUser) => {
            const isOnline = onlineUsers.includes(suggUser?._id);
            return (
              <div
                onClick={() => dispatch(setSelectedUser(suggUser))}
                key={suggUser?._id}
                className="flex items-center gap-3 p-3 hover:bg-gray-100 cursor-pointer"
              >
                <Avatar className="h-14 w-14 md:h-16 md:w-16">
                  <AvatarImage src={suggUser?.image} />
                  <AvatarFallback className="font-semibold text-xl">
                    {suggUser?.username?.slice(0, 2)?.toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="flex flex-col gap-1">
                  <span className="font-medium text-lg">
                    {suggUser?.username}
                  </span>
                  <span
                    className={`text-sm font-bold ${
                      isOnline ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {isOnline ? "online" : "offline"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* RIGHT CHAT SECTION */}
      {selectedUser ? (
        <section className="flex-1 flex flex-col h-full bg-white">
          
          {/* CHAT HEADER */}
          <div className="flex items-center gap-3 px-3 py-2 border-b border-gray-300 sticky top-0 bg-white z-10">
            <Avatar className="w-10 h-10 md:w-12 md:h-12">
              <AvatarImage src={selectedUser?.image} />
              <AvatarFallback>
                {selectedUser?.username?.slice(0, 2)?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="text-lg md:text-xl font-medium">
              {selectedUser?.username}
            </span>
          </div>

          {/* MESSAGES AREA */}
          <Messages selectedUser={selectedUser} />

          {/* INPUT BOX */}
          <div className="flex items-center p-3 md:p-4 border-t border-gray-300">
            <Input
              type="text"
              value={textMessage}
              onChange={(e) => setTextMessage(e.target.value)}
              placeholder="Enter message..."
              className="flex-1 mr-2 focus-visible:ring-transparent"
            />
            <Button
              onClick={() => sendMessageHandler(selectedUser._id)}
              variant="secondary"
            >
              Send
            </Button>
          </div>
        </section>
      ) : (
        // EMPTY STATE
        <div className="flex flex-col items-center justify-center flex-1 text-center p-6">
          <MessageCircleCode className="w-24 h-24 md:w-32 md:h-32 my-4" />
          <h1 className="font-medium text-xl md:text-2xl">Your Messages</h1>
          <span className="text-gray-600 mt-1">Send a message to start chat.</span>
        </div>
      )}
    </div>
  );
};

export default ChatPage;
