import { Conversation } from "../models/conversation.model.js";

import { Message } from "../models/message.model.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

export const createMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const senderId = req.id;
    const receiverId = req.params.id;

    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    });
    //establish the conversation if not started yet
    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, receiverId],
      });
    }
    const newMessage = await Message.create({
      senderId,
      receiverId,
      message,
    });
    if (newMessage) conversation.messages.push(newMessage._id);
    await conversation.save();
    await newMessage.save();
    // implement socket io
    const receiverSocketId = getReceiverSocketId(receiverId);
    if(receiverSocketId){
      io.to(receiverSocketId).emit('newMessage',newMessage)
    }     

    return res.status(201).json({
      newMessage,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

// get all message
export const getAllMessages = async (req, res) => {
  try {
    const senderId = req.id;
    const receiverId = req.params.id;
    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    }).populate("messages");
    if (!conversation)
      return res.status(200).json({ success: true, messages: [] });

    return res.status(200).json({
      success: true,
      messages: conversation.messages || [] ,
    });
  } catch (error) {
    console.log(error);
   
    return res.status(500).json({
      success: false,
      messages: [],
      message: "Server error while fetching messages",
    });
  }
};
