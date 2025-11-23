import { Server } from "socket.io";
import express from "express";
import http from "http";
const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "https://instagram-clone-7tzt.onrender.com",
    methods: ["GET", "POST"],
  },
});

// this map stores socket id corresponding the user id, user --> socketid
const userSocketMap = {}; 

export const getReceiverSocketId = (receiverId) => {
  return userSocketMap[receiverId];
};


io.on('connection',(socket)=>{
    const userId = socket.handshake.query.userId
    if(userId){
        userSocketMap[userId] = socket.id
        console.log(`User connected: UserId = ${userId},socketId = ${socket.id}`)
    }
   
    io.emit('getOnlineUsers',Object.keys(userSocketMap))

    // User disconnects
    socket.on("disconnect", () => {
        if (userId) {
            delete userSocketMap[userId];
            console.log(`User disconnected: UserId = ${userId}`);
        }
        io.emit('getOnlineUsers',Object.keys(userSocketMap))
    });

})
 
export {app,server,io}