import React, { useEffect, useState } from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/constant/constant";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Signup = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useSelector((store) => store.auth);

  const [input, setInput] = useState({
    username: "",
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
      const res = await axios.post(`${USER_API_ENDPOINT}/user/register`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      toast.success(res?.data?.message);

      setInput({
        username: "",
        email: "",
        password: "",
      });

      navigate("/login");
    } catch (error) {
      console.log( error);
      toast.error(error?.response?.data?.message || "register error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen w-full px-4 bg-gray-50">
      
      {/* FORM BOX */}
      <form
        className="shadow-md bg-white rounded-lg flex flex-col gap-5 p-6 sm:p-8 w-full max-w-sm"
        onSubmit={handleSubmit}
      >
        <div className="my-2 text-center">
          <h1 className="text-2xl font-bold">LOGO</h1>
          <p className="text-gray-500 text-sm mt-2">
            Signup to see photos & videos from your friends
          </p>
        </div>

        {/* INPUTS */}
        <div>
          <Label className="font-medium">Username</Label>
          <Input
            type="text"
            placeholder="Enter your name"
            className="focus-visible:ring-transparent mt-1"
            name="username"
            value={input.username}
            onChange={handleInput}
          />

          <Label className="font-medium mt-4">Email</Label>
          <Input
            type="email"
            placeholder="EX. gmail.com"
            name="email"
            value={input.email}
            onChange={handleInput}
            className="mt-1"
          />

          <Label className="font-medium mt-4">Password</Label>
          <Input
            type="password"
            placeholder="Enter your password"
            name="password"
            value={input.password}
            onChange={handleInput}
            className="mt-1"
          />
        </div>

        {/* SUBMIT BUTTON */}
        {isLoading ? (
          <Button className="w-full flex items-center gap-2" disabled>
            <Loader2 className="animate-spin" />
            Please Wait...
          </Button>
        ) : (
          <Button type="submit" className="w-full">
            Signup
          </Button>
        )}

        {/* LOGIN LINK */}
        <p className="text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-700 font-medium">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
