import React, { useState } from "react";
import { Button } from "./ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";
import { motion } from "framer-motion";

const categories = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Graphic Designer",
  "FullStack Developer",
];

const CategoryCarousel = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isPaused, setIsPaused] = useState(false);

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div className="px-4 my-10">

      <h2 className="text-xl md:text-2xl font-bold text-center mb-6">
        Explore Categories
      </h2>

      <div
        className="relative overflow-hidden max-w-5xl mx-auto"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >

        <motion.div
          className="flex gap-4"
          animate={!isPaused ? { x: ["0%", "-50%"] } : {}}
          transition={{
            repeat: Infinity,
            duration: 12,
            ease: "linear",
          }}
        >

          {[...categories, ...categories].map((cat, index) => (
            <Button
              key={index}
              onClick={() => searchJobHandler(cat)}
              variant="outline"
              className="rounded-full whitespace-nowrap px-4 py-2 hover:bg-[#6A38C2] hover:text-white transition"
            >
              {cat}
            </Button>
          ))}

        </motion.div>

      </div>

    </div>
  );
};

export default CategoryCarousel;