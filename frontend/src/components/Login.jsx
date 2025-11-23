import React, { useEffect, useState } from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/constant/constant";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAuthUser } from "@/redux/authSlice";

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.auth);

  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await axios.post(`${USER_API_ENDPOINT}/user/login`, input, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });

      toast.success(res?.data?.message);
      dispatch(setAuthUser(res?.data?.user));

      setInput({ email: "", password: "" });
      navigate("/");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) navigate("/");
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl flex flex-col gap-6 p-6 sm:p-8 w-full max-w-sm"
      >
        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-1">LOGO</h1>
          <p className="text-gray-500 text-sm">
            Login to see photos & videos from your friends
          </p>
        </div>

        {/* INPUTS */}
        <div className="flex flex-col gap-4">
          <div>
            <Label className="font-medium">Email</Label>
            <Input
              type="email"
              placeholder="yourname@gmail.com"
              name="email"
              value={input.email}
              onChange={handleInput}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="font-medium">Password</Label>
            <Input
              type="password"
              placeholder="Enter your password"
              name="password"
              value={input.password}
              onChange={handleInput}
              className="mt-2"
            />
          </div>
        </div>

        {/* BUTTON */}
        {isLoading ? (
          <Button className="w-full" disabled>
            <Loader2 className="animate-spin mr-2" />
            Please Wait...
          </Button>
        ) : (
          <Button type="submit" className="w-full bg-[#0095F6] hover:bg-[#0077c2]">
            Login
          </Button>
        )}

        {/* FOOTER */}
        <p className="text-center text-sm">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-medium">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
