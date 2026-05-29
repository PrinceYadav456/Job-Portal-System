import React from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const Job = ({ job }) => {
  const navigate = useNavigate();

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const diff = currentTime - createdAt;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="p-4 md:p-5 rounded-xl shadow-md bg-white border hover:shadow-xl transition duration-300">

      {/* TOP */}
      <div className="flex justify-between items-center">
        <p className="text-xs md:text-sm text-gray-500">
          {daysAgoFunction(job?.createdAt) === 0
            ? "Today"
            : `${daysAgoFunction(job?.createdAt)} days ago`}
        </p>
        <Button variant="outline" size="icon" className="rounded-full">
          <Bookmark size={16} />
        </Button>
      </div>

      {/* COMPANY */}
      <div className="flex items-center gap-3 my-3">
        <Avatar className="h-10 w-10">
          <AvatarImage src={job?.company?.logo} />
        </Avatar>
        <div>
          <h1 className="font-medium text-sm md:text-base">
            {job?.company?.name}
          </h1>
          <p className="text-xs text-gray-500">India</p>
        </div>
      </div>

      {/* TITLE */}
      <h1 className="font-bold text-base md:text-lg mb-1">
        {job?.title}
      </h1>

      {/* DESCRIPTION */}
      <p className="text-xs md:text-sm text-gray-600 line-clamp-2">
        {job?.description}
      </p>

      {/* BADGES */}
      <div className="flex flex-wrap gap-2 mt-3">
        <Badge className="text-blue-700" variant="ghost">
          {job?.position} Positions
        </Badge>
        <Badge className="text-[#F83002]" variant="ghost">
          {job?.jobType}
        </Badge>
        <Badge className="text-[#7209b7]" variant="ghost">
          {job?.salary} LPA
        </Badge>
      </div>

      {/* BUTTONS */}
      <div className="flex flex-col sm:flex-row gap-2 mt-4">
        <Button
          onClick={() => navigate(`/description/${job?._id}`)}
          variant="outline"
          className="w-full"
        >
          Details
        </Button>
        <Button className="bg-[#7209b7] w-full">
          Save
        </Button>
      </div>

    </div>
  );
};

export default Job;