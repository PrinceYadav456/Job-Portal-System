import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Contact, Mail, Pen } from "lucide-react";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";

const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  return (
    <div>
      <Navbar />

      {/* PROFILE CARD */}
      <div className="max-w-4xl mx-auto px-4">

        <div className="bg-white border rounded-2xl p-4 md:p-8 my-5 shadow-sm">

          {/* TOP SECTION */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

            {/* LEFT */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">

              <Avatar className="h-20 w-20 md:h-24 md:w-24">
                <AvatarImage src={user?.profile?.profilePhoto || "/default.png"} />
              </Avatar>

              <div>
                <h1 className="font-semibold text-lg md:text-xl">
                  {user?.fullname}
                </h1>
                <p className="text-sm text-gray-600">
                  {user?.profile?.bio || "No bio available"}
                </p>
              </div>
            </div>

            {/* EDIT BUTTON */}
            <Button
              onClick={() => setOpen(true)}
              variant="outline"
              className="self-center md:self-auto"
            >
              <Pen size={16} />
            </Button>

          </div>

          {/* CONTACT */}
          <div className="my-5 space-y-2 text-sm md:text-base">

            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span>{user?.email}</span>
            </div>

            <div className="flex items-center gap-2">
              <Contact size={16} />
              <span>{user?.phoneNumber}</span>
            </div>

          </div>

          {/* SKILLS */}
          <div className="my-5">
            <h1 className="font-semibold mb-2">Skills</h1>

            <div className="flex flex-wrap gap-2">
              {user?.profile?.skills?.length > 0 ? (
                user.profile.skills.map((item, index) => (
                  <Badge key={index}>{item}</Badge>
                ))
              ) : (
                <span className="text-gray-500">NA</span>
              )}
            </div>
          </div>

          {/* RESUME */}
          <div className="my-5">
            <Label className="font-semibold">Resume</Label>

            {user?.profile?.resume ? (
              <a
                href={user.profile.resume}
                target="_blank"
                rel="noreferrer"
                className="text-blue-500 block mt-1 hover:underline break-all"
              >
                {user.profile.resumeOriginalName}
              </a>
            ) : (
              <span className="text-gray-500">NA</span>
            )}
          </div>

        </div>

      </div>

      {/* APPLIED JOBS */}
      <div className="max-w-4xl mx-auto px-4">

        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm">

          <h1 className="font-bold text-lg mb-4">Applied Jobs</h1>

          <AppliedJobTable />

        </div>

      </div>

      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;