import { USER_API_ENDPOINT } from "@/constant/constant"
import { setSuggestedUser } from "@/redux/authSlice"
import { setMessages } from "@/redux/chatSlice"
import axios from "axios"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "sonner"




export const useGetAllMessages = () =>{
    const dispatch = useDispatch()
    const {selectedUser} = useSelector((store)=>store.auth)
    
    useEffect(()=>{
        if (!selectedUser?._id) return;
        const fetchAllMessages = async()=>{
        try {
            const res = await axios.get(`${USER_API_ENDPOINT}/chat/all/${selectedUser?._id}`,{
                    withCredentials:true
                })
               
             dispatch(setMessages(res?.data?.messages))
            } catch (error) {
                console.log(error)
            }
          }
          fetchAllMessages()
    },[selectedUser])
}