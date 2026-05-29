import React, { useEffect } from "react";
import Navbar from "./shared/Navbar";
import Job from "./Job";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import useGetAllJobs from "@/hooks/useGetAllJobs";

const Browse = () => {
  useGetAllJobs();
  const { allJobs } = useSelector((store) => store.job);
  const dispatch = useDispatch();

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, []);

  return (
    <div>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 my-6 md:my-10">

        {/* HEADING */}
        <h1 className="font-bold text-lg md:text-xl mb-6">
          Search Results ({allJobs.length})
        </h1>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {allJobs.length === 0 ? (
            <p className="text-gray-500">No jobs found.</p>
          ) : (
            allJobs.map((job) => (
              <Job key={job._id} job={job} />
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default Browse;