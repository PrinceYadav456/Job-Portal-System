import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector((store) => store.job);

  return (
    <div className="w-full">

      {/* ✅ MOBILE VIEW (CARDS) */}
      <div className="md:hidden space-y-4">
        {allAppliedJobs.length <= 0 ? (
          <p className="text-center text-gray-500">
            You haven't applied for any job yet.
          </p>
        ) : (
          allAppliedJobs.map((job) => (
            <div
              key={job._id}
              className="border rounded-lg p-4 shadow-sm bg-white"
            >
              <p className="text-sm">
                <b>Role:</b> {job.job?.title}
              </p>
              <p className="text-sm">
                <b>Company:</b> {job.job?.company?.name}
              </p>
              <p className="text-sm">
                <b>Date:</b> {job?.createdAt?.split("T")[0]}
              </p>

              <div className="mt-2">
                <Badge
                  className={`text-white ${
                    job?.status === "rejected"
                      ? "bg-red-400"
                      : job.status === "pending"
                      ? "bg-gray-400"
                      : "bg-green-500"
                  }`}
                >
                  {job.status.toUpperCase()}
                </Badge>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ✅ DESKTOP VIEW (TABLE) */}
      <div className="hidden md:block overflow-x-auto">
        <Table className="min-w-[600px]">

          <TableCaption className="text-sm">
            A list of your applied jobs
          </TableCaption>

          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Job Role</TableHead>
              <TableHead>Company</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {allAppliedJobs.length <= 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-6">
                  You haven't applied for any job yet.
                </TableCell>
              </TableRow>
            ) : (
              allAppliedJobs.map((appliedJob) => (
                <TableRow key={appliedJob._id}>

                  <TableCell>
                    {appliedJob?.createdAt?.split("T")[0]}
                  </TableCell>

                  <TableCell>
                    {appliedJob.job?.title}
                  </TableCell>

                  <TableCell>
                    {appliedJob.job?.company?.name}
                  </TableCell>

                  <TableCell className="text-right">
                    <Badge
                      className={`text-white ${
                        appliedJob?.status === "rejected"
                          ? "bg-red-400"
                          : appliedJob.status === "pending"
                          ? "bg-gray-400"
                          : "bg-green-500"
                      }`}
                    >
                      {appliedJob.status.toUpperCase()}
                    </Badge>
                  </TableCell>

                </TableRow>
              ))
            )}
          </TableBody>

        </Table>
      </div>

    </div>
  );
};

export default AppliedJobTable;