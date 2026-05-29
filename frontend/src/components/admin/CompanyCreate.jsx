import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { setSingleCompany } from '@/redux/companySlice'

const CompanyCreate = () => {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");
  const dispatch = useDispatch();

  const registerNewCompany = async () => {
    if (!companyName) {
      toast.error("Company name is required");
      return;
    }

    try {
      const res = await axios.post(
        `${COMPANY_API_END_POINT}/register`,
        { companyName },
        {
          headers: {
            'Content-Type': 'application/json'
          },
          withCredentials: true
        }
      );

      if (res?.data?.success) {
        dispatch(setSingleCompany(res.data.company));
        toast.success(res.data.message);

        const companyId = res?.data?.company?._id;
        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div>
      <Navbar />

      {/* 🔥 FULL RESPONSIVE WRAPPER */}
      <div className='max-w-4xl mx-auto px-4 py-6 md:py-10'>

        {/* 🔥 HEADER */}
        <div className='mb-6 md:mb-10'>
          <h1 className='font-bold text-xl md:text-2xl'>
            Your Company Name
          </h1>
          <p className='text-gray-500 text-sm md:text-base mt-1'>
            What would you like to give your company name? You can change this later.
          </p>
        </div>

        {/* 🔥 INPUT SECTION */}
        <div className='space-y-4'>
          <div>
            <Label className="text-sm md:text-base">Company Name</Label>
            <Input
              type="text"
              className="mt-2"
              placeholder="JobHunt, Microsoft etc."
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>
        </div>

        {/* 🔥 BUTTONS (RESPONSIVE) */}
        <div className='flex flex-col sm:flex-row gap-3 mt-8'>

          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => navigate("/admin/companies")}
          >
            Cancel
          </Button>

          <Button
            className="w-full sm:w-auto bg-[#6A38C2] hover:bg-[#5b30a6]"
            onClick={registerNewCompany}
          >
            Continue
          </Button>

        </div>

      </div>
    </div>
  )
}

export default CompanyCreate;