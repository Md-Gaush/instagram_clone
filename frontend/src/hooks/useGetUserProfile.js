import { USER_API_ENDPOINT } from "@/constant/constant"
import { setSuggestedUser, setUserProfile } from "@/redux/authSlice"
import axios from "axios"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { toast } from "sonner"




export const useGetUserProfile = (userId) =>{
    const dispatch = useDispatch()
    useEffect(()=>{
        const fetchUserProfile = async()=>{
            try {
                const res = await axios.get(`${USER_API_ENDPOINT}/user/profile/${userId}`,{
                    withCredentials:true
                })
                toast.success(res?.data?.message || "Get UserProfile")
              dispatch(setUserProfile(res?.data?.user))
            } catch (error) {
                console.log(error)
            }
          }
          fetchUserProfile()
    },[userId])
}