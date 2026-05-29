import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    filterType: "Industry",
    array: ["Frontend Developer", "Backend Developer", "Full Stack Developer"],
  },
  {
    filterType: "Salary",
    array: ["0-40k", "42-1lakh", "1lakh to 5lakh"],
  },
];

const FilterCard = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const dispatch = useDispatch();

  const changeHandler = (value) => {
    setSelectedValue(value);
  };

  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue]);

  return (
    <div className="w-full md:w-[250px] bg-white p-4 rounded-lg shadow-sm">

      {/* TITLE */}
      <h1 className="font-bold text-lg mb-3">Filter Jobs</h1>
      <hr className="mb-3" />

      <RadioGroup value={selectedValue} onValueChange={changeHandler}>

        {filterData.map((data, index) => (
          <div key={index} className="mb-4">

            {/* FILTER TYPE */}
            <h2 className="font-semibold text-sm md:text-base mb-2">
              {data.filterType}
            </h2>

            {/* OPTIONS */}
            {data.array.map((item, idx) => {
              const itemId = `id-${index}-${idx}`;

              return (
                <div
                  key={itemId}
                  className="flex items-center gap-2 mb-2 cursor-pointer"
                >
                  <RadioGroupItem value={item} id={itemId} />
                  <Label
                    htmlFor={itemId}
                    className="text-sm text-gray-600 cursor-pointer"
                  >
                    {item}
                  </Label>
                </div>
              );
            })}

          </div>
        ))}

      </RadioGroup>
    </div>
  );
};

export default FilterCard;