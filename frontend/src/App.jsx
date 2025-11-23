import { Route, Routes } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Home from "./components/Home";
import MainLayout from "./MainLayout";
import Profile from "./components/Profile";
import EditProfile from "./components/EditProfile";
import ChatPage from "./components/ChatPage";
import {io} from 'socket.io-client'
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSocket } from "./redux/socketSlice";
import { setOnlineUsers } from "./redux/chatSlice";
import { setLikeNotification } from "./redux/rtnSlice";
import ProtectedRoutes from "./components/ProtectedRoutes";

function App() {
  const {user} = useSelector((store)=>store.auth);
  const {socket} = useSelector((store)=>store.socketio)
  const dispatch = useDispatch()
 useEffect(()=>{
    if(user){
      const socketio = io(`http://localhost:7000`,{
        query:{
          userId:user?._id
        },
        transports:['websocket']
      });
       dispatch(setSocket(socketio));
      // listen all the events
      socketio.on('getOnlineUsers',(onlineUsers)=>{
        dispatch(setOnlineUsers(onlineUsers))
      });

      socketio.on('notification',(notification)=>{
        dispatch(setLikeNotification(notification));
      })
     
      return () => {
        socketio.close();
        dispatch(setSocket(null))
      }
    }else if(socket){
      socket?.close();
      dispatch(setSocket(null))
    }
 },[user,dispatch])
  return (
    <>
      <Routes>
        <Route path="/" element={<ProtectedRoutes> <MainLayout /> </ProtectedRoutes>}>
          <Route index element={<ProtectedRoutes> <Home /> </ProtectedRoutes>} />

          <Route path="profile/:id" element= {<ProtectedRoutes><Profile /></ProtectedRoutes>} />
          <Route path='/account/edit' element={ <ProtectedRoutes><EditProfile/></ProtectedRoutes> }/>
          <Route path="chat" element={<ProtectedRoutes><ChatPage/></ProtectedRoutes> }/>
        </Route>

        <Route path="signup" element={<Signup />} />
        <Route path="login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
