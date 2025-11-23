import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDb from "./database/connectDb.js";
import userRoute from "./Routes/user.route.js"
import chatRoute from './Routes/message.route.js'
import postRoute from './Routes/post.route.js'
import { app,server } from "./socket/socket.js";
import path from "path";

dotenv.config();
 
const _dirname = path.resolve()

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
const corsOptions = {
  origin: "https://instagram-clone-7tzt.onrender.com",
  credentials: true,
};
app.use(cors(corsOptions));


// route middleware
app.use('/user',userRoute)
app.use('/post',postRoute)
app.use('/chat',chatRoute)


const port = process.env.PORT;


app.use(express.static(path.join(_dirname,'/frontend/dist')));
app.get(/.*/,(req,res)=>{
  res.sendFile(path.resolve(_dirname,'frontend','dist','index.html'));
})

server.listen(port, () => {
  console.log("server is running on", port);
  connectDb();
});
