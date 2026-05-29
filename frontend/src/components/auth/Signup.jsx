import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";

const Signup = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: "",
  });

  const { loading, user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.keys(input).forEach((key) => {
      if (input[key]) formData.append(key, input[key]);
    });

    try {
      dispatch(setLoading(true));
      const res = await axios.post(
        `${USER_API_END_POINT}/register`,
        formData,
        { withCredentials: true }
      );

      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (user) navigate("/");
  }, []);

  return (
    <div>
      <Navbar />

      <div className="flex justify-center px-4">

        <form
          onSubmit={submitHandler}
          className="w-full max-w-md border rounded-lg p-6 my-10 shadow-sm bg-white"
        >
          <h1 className="font-bold text-xl mb-5 text-center">Signup</h1>

          <div className="space-y-3">

            <Input name="fullname" placeholder="Full Name" onChange={changeEventHandler} />
            <Input name="email" type="email" placeholder="Email" onChange={changeEventHandler} />
            <Input name="phoneNumber" placeholder="Phone" onChange={changeEventHandler} />
            <Input name="password" type="password" placeholder="Password" onChange={changeEventHandler} />

            <RadioGroup className="flex gap-4">
              <div className="flex gap-2 items-center">
                <Input type="radio" name="role" value="student" onChange={changeEventHandler} />
                <Label>Student</Label>
              </div>
              <div className="flex gap-2 items-center">
                <Input type="radio" name="role" value="recruiter" onChange={changeEventHandler} />
                <Label>Recruiter</Label>
              </div>
            </RadioGroup>

            <Input type="file" accept="image/*" onChange={changeFileHandler} />

            {loading ? (
              <Button className="w-full">
                <Loader2 className="animate-spin mr-2" />
                Please wait
              </Button>
            ) : (
              <Button className="w-full bg-[#6A38C2]">Signup</Button>
            )}

          </div>

          <p className="text-sm mt-4 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600">
              Login
            </Link>
          </p>
        </form>

      </div>
    </div>
  );
};

export default Signup;