import { USER_API_ENDPOINT } from "@/constant/constant"
import { setPosts } from "@/redux/postSlice"
import axios from "axios"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { toast } from "sonner"

export const UseGetPosts = ()=>{
    const dispatch = useDispatch()
   useEffect(()=>{
          const fetchAllPost = async()=>{
            try {
                const res = await axios.get(`${USER_API_ENDPOINT}/post/all`,{
                    withCredentials:true
                })
                toast.success(res?.data?.message || "Get All Posts")
              dispatch(setPosts(res?.data?.posts))
            } catch (error) {
                console.log(error)
            }
          }
          fetchAllPost()
   },[])
}