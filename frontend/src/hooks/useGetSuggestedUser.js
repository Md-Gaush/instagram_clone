import { USER_API_ENDPOINT } from "@/constant/constant"
import { setSuggestedUser } from "@/redux/authSlice"
import axios from "axios"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { toast } from "sonner"




export const useGetSuggestedUser = () =>{
    const dispatch = useDispatch()
    useEffect(()=>{
        const fetchAllSuggestedUser = async()=>{
            try {
                const res = await axios.get(`${USER_API_ENDPOINT}/user/getsuggested`,{
                    withCredentials:true
                })
                toast.success(res?.data?.message || "Get All SuggestedUSer")
                dispatch(setSuggestedUser(res?.data?.suggestedUsers))
            } catch (error) {
                console.log(error)
            }
          }
          fetchAllSuggestedUser()
    },[])
}