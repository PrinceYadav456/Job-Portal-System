import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

const JobDescription = () => {
  const { singleJob, allJobs } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);

  const [isApplied, setIsApplied] = useState(false);

  const params = useParams();
  const jobId = params.id;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ APPLY HANDLER
  const applyJobHandler = async () => {
    try {
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/apply/${jobId}`,
        {},
        { withCredentials: true }
      );

      if (res.data.success) {
        setIsApplied(true);

        // ✅ update redux instantly
        const updatedJob = {
          ...singleJob,
          applications: [
            ...singleJob.applications,
            { applicant: user?._id },
          ],
        };
        dispatch(setSingleJob(updatedJob));

        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Apply failed");
    }
  };

  // ✅ FETCH JOB + CHECK APPLIED
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(
          `${JOB_API_END_POINT}/get/${jobId}`,
          { withCredentials: true }
        );

        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));

          // ✅ check if already applied
          const alreadyApplied = res.data.job.applications.some(
            (app) => app.applicant === user?._id
          );

          setIsApplied(alreadyApplied);
        }
      } catch (error) {
        console.log(error);
      }
    };

    if (jobId && user) fetchJob();
  }, [jobId, user]);

  // ✅ SIMILAR JOBS
  const similarJobs = allJobs
    ?.filter((job) => job._id !== jobId)
    .slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 my-10 space-y-8">

      {/* MAIN CARD */}
      <div className="bg-white shadow-md rounded-xl p-6 border">

        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              {singleJob?.title}
            </h1>

            <div className="flex flex-wrap gap-2 mt-3">
              <Badge className="bg-blue-100 text-blue-700">
                {singleJob?.position} Positions
              </Badge>
              <Badge className="bg-red-100 text-red-600">
                {singleJob?.jobType}
              </Badge>
              <Badge className="bg-purple-100 text-purple-700">
                {singleJob?.salary} LPA
              </Badge>
            </div>
          </div>

          {/* ✅ APPLY BUTTON */}
          <Button
            onClick={applyJobHandler}
            disabled={isApplied}
            className={`h-12 ${
              isApplied
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-[#6A38C2] hover:bg-[#5b30a6]"
            }`}
          >
            {isApplied ? "Already Applied" : "Apply Now"}
          </Button>
        </div>

        <hr className="my-6" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <p><b>Role:</b> {singleJob?.title}</p>
          <p><b>Location:</b> {singleJob?.location}</p>
          <p><b>Experience:</b> {singleJob?.experience} yrs</p>
          <p><b>Salary:</b> {singleJob?.salary} LPA</p>
          <p><b>Total Applicants:</b> {singleJob?.applications?.length}</p>
          <p><b>Posted:</b> {singleJob?.createdAt?.split("T")[0]}</p>
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">
            Job Description
          </h2>
          <p className="text-gray-600 leading-relaxed">
            {singleJob?.description}
          </p>
        </div>

      </div>

      {/* WHY JOIN */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border">
        <h2 className="font-bold text-lg mb-3">
          Why Join This Company?
        </h2>
        <ul className="list-disc pl-5 text-gray-600 space-y-1">
          <li>Work with modern technologies</li>
          <li>Growth opportunities</li>
          <li>Friendly work environment</li>
        </ul>
      </div>

      {/* SIMILAR JOBS */}
      <div>
        <h2 className="text-xl font-bold mb-4">
          Similar Jobs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {similarJobs.map((job) => (
            <div
              key={job._id}
              onClick={() => navigate(`/description/${job._id}`)}
              className="p-4 border rounded-lg shadow-sm hover:shadow-md cursor-pointer transition"
            >
              <h3 className="font-semibold">{job.title}</h3>
              <p className="text-sm text-gray-500">
                {job.company?.name}
              </p>

              <div className="flex gap-2 mt-2">
                <Badge>{job.jobType}</Badge>
                <Badge>{job.salary} LPA</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default JobDescription;