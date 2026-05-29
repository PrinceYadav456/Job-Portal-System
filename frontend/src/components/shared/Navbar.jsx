import React, { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "../ui/avatar";
import { LogOut, User2, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import { motion } from "framer-motion";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-white shadow-sm sticky top-0 z-50"
    >
      <div className="flex items-center justify-between px-4 md:px-8 max-w-7xl mx-auto h-16">

        {/* LOGO */}
        <h1 className="text-2xl font-bold cursor-pointer" onClick={() => navigate("/")}>
          Job<span className="text-[#F83002]">Portal</span>
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10">
          <ul className="flex gap-6 font-medium">

            {user && user.role === "recruiter" ? (
              <>
                <li><Link to="/admin/companies">Companies</Link></li>
                <li><Link to="/admin/jobs">Jobs</Link></li>
              </>
            ) : (
              <>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/jobs">Jobs</Link></li>
                <li><Link to="/browse">Browse</Link></li>
                <li><Link to="/resume-builder">Resume</Link></li>
                <li><Link to="/ats-checker">ATS</Link></li>
              </>
            )}

          </ul>

          {!user ? (
            <div className="flex gap-2">
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-[#6A38C2] hover:bg-[#5b30a6]">Signup</Button>
              </Link>
            </div>
          ) : (

            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage src={user?.profile?.profilePhoto} />
                </Avatar>
              </PopoverTrigger>

              <PopoverContent className="w-56">

                <div className="flex flex-col gap-3">

                  {/* USER INFO */}
                  <div>
                    <h4 className="font-medium">{user?.fullname}</h4>
                    <p className="text-sm text-gray-500">
                      {user?.profile?.bio}
                    </p>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-col gap-2">

                    {user?.role === "student" && (
                      <Link to="/profile">
                        <Button variant="ghost" className="w-full justify-start">
                          <User2 className="mr-2" size={16} />
                          View Profile
                        </Button>
                      </Link>
                    )}

                    <Button
                      onClick={logoutHandler}
                      variant="ghost"
                      className="w-full justify-start text-red-500"
                    >
                      <LogOut className="mr-2" size={16} />
                      Logout
                    </Button>

                  </div>

                </div>

              </PopoverContent>
            </Popover>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 bg-white border-t">

          <ul className="flex flex-col gap-4 font-medium">

            {user && user.role === "recruiter" ? (
              <>
                <li><Link onClick={()=>setMenuOpen(false)} to="/admin/companies">Companies</Link></li>
                <li><Link onClick={()=>setMenuOpen(false)} to="/admin/jobs">Jobs</Link></li>
              </>
            ) : (
              <>
                <li><Link onClick={()=>setMenuOpen(false)} to="/">Home</Link></li>
                <li><Link onClick={()=>setMenuOpen(false)} to="/jobs">Jobs</Link></li>
                <li><Link onClick={()=>setMenuOpen(false)} to="/browse">Browse</Link></li>
                <li><Link onClick={()=>setMenuOpen(false)} to="/resume-builder">Resume Builder</Link></li>
                <li><Link onClick={()=>setMenuOpen(false)} to="/ats-checker">ATS Checker</Link></li>
              </>
            )}

            {!user ? (
              <>
                <Link to="/login"><Button variant="outline" className="w-full">Login</Button></Link>
                <Link to="/signup"><Button className="bg-[#6A38C2] w-full">Signup</Button></Link>
              </>
            ) : (
              <>
                <Link to="/profile" onClick={()=>setMenuOpen(false)}>Profile</Link>
                <button onClick={logoutHandler} className="text-red-500 text-left">Logout</button>
              </>
            )}

          </ul>

        </div>
      )}

    </motion.div>
  );
};

export default Navbar;