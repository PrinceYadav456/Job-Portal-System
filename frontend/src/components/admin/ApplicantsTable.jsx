import React from 'react'
import {
  Table, TableBody, TableCaption,
  TableCell, TableHead, TableHeader, TableRow
} from '../ui/table'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { MoreHorizontal } from 'lucide-react'
import { useSelector } from 'react-redux'
import { toast } from 'sonner'
import { APPLICATION_API_END_POINT } from '@/utils/constant'
import axios from 'axios'

const shortlistingStatus = ["Accepted", "Rejected"]

const ApplicantsTable = () => {
  const { applicants } = useSelector(store => store.application)

  const statusHandler = async (status, id) => {
    try {
      axios.defaults.withCredentials = true
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/status/${id}/update`,
        { status }
      )
      if (res.data.success) {
        toast.success(res.data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message)
    }
  }

  return (
    <div className="w-full overflow-x-auto">

      <Table className="min-w-[700px]">

        <TableCaption className="text-sm">
          A list of your recent applied users
        </TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead className="text-xs md:text-sm">Full Name</TableHead>
            <TableHead className="text-xs md:text-sm">Email</TableHead>
            <TableHead className="text-xs md:text-sm">Contact</TableHead>
            <TableHead className="text-xs md:text-sm">Resume</TableHead>
            <TableHead className="text-xs md:text-sm">Date</TableHead>
            <TableHead className="text-right text-xs md:text-sm">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {applicants?.applications?.map((item) => (
            <TableRow key={item._id}>

              <TableCell className="text-xs md:text-sm">
                {item?.applicant?.fullname}
              </TableCell>

              <TableCell className="text-xs md:text-sm">
                {item?.applicant?.email}
              </TableCell>

              <TableCell className="text-xs md:text-sm">
                {item?.applicant?.phoneNumber}
              </TableCell>

              <TableCell className="text-xs md:text-sm">
                {item?.applicant?.profile?.resume ? (
                  <a
                    className="text-blue-600 hover:underline"
                    href={item?.applicant?.profile?.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View
                  </a>
                ) : (
                  <span>NA</span>
                )}
              </TableCell>

              <TableCell className="text-xs md:text-sm">
                {item?.applicant?.createdAt?.split("T")[0]}
              </TableCell>

              <TableCell className="text-right">
                <Popover>
                  <PopoverTrigger>
                    <MoreHorizontal className="cursor-pointer w-5 h-5" />
                  </PopoverTrigger>

                  <PopoverContent className="w-32">
                    {shortlistingStatus.map((status, index) => (
                      <div
                        key={index}
                        onClick={() => statusHandler(status, item?._id)}
                        className="cursor-pointer my-2 hover:text-purple-600"
                      >
                        {status}
                      </div>
                    ))}
                  </PopoverContent>
                </Popover>
              </TableCell>

            </TableRow>
          ))}
        </TableBody>

      </Table>
    </div>
  )
}

export default ApplicantsTable