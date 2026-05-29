import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button' 
import { useNavigate } from 'react-router-dom' 
import { useDispatch } from 'react-redux' 
import AdminJobsTable from './AdminJobsTable'
import useGetAllAdminJobs from '@/hooks/useGetAllAdminJobs'
import { setSearchJobByText } from '@/redux/jobSlice'

const AdminJobs = () => {
  useGetAllAdminJobs();
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSearchJobByText(input));
  }, [input]);

  return (
    <div>
      <Navbar />

      <div className='max-w-6xl mx-auto px-4 my-6 md:my-10'>

        {/* 🔥 HEADER (RESPONSIVE) */}
        <div className='flex flex-col md:flex-row gap-3 md:items-center md:justify-between my-5'>

          <Input
            className="w-full md:w-1/3"
            placeholder="Filter by name, role"
            onChange={(e) => setInput(e.target.value)}
          />

          <Button
            className="w-full md:w-auto"
            onClick={() => navigate("/admin/jobs/create")}
          >
            New Jobs
          </Button>

        </div>

        <AdminJobsTable />

      </div>
    </div>
  )
}

export default AdminJobs;