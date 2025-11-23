import { USER_API_ENDPOINT } from "@/constant/constant";
import { setAuthUser } from "@/redux/authSlice";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const useFollowUnfollow = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.auth);

  const followUnfollow = async (userId) => {
    try {
      const res = await axios.post(
        `${USER_API_ENDPOINT}/user/followorunfollow/${userId}`,
        {},
        { withCredentials: true }
      );

      toast.success(res.data.message);

      
      if (res.data.success) {
        let updatedUser = { ...user };

        if (updatedUser.following.includes(userId)) {
          // UNFOLLOW
          updatedUser.following = updatedUser.following.filter(
            (id) => id.toString() !== userId
          );
        } else {
          // FOLLOW
          updatedUser.following = [...updatedUser.following, userId];
        }

        dispatch(setAuthUser(updatedUser));
      }

      return res.data;

    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Error");
    }
  };

  return followUnfollow;
};
