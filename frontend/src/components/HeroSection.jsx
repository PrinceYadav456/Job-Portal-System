import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  // 🔥 Typing Animation
  const texts = [
    "Search, Apply &",
    "Get Your Dream Jobs"
  ];

  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[index];

    const speed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      setDisplayText(currentText.substring(0, charIndex));

      if (!isDeleting && charIndex < currentText.length) {
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex(charIndex - 1);
      } else {
        if (!isDeleting) {
          setTimeout(() => setIsDeleting(true), 1000);
        } else {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, index]);

  return (
    <div className="text-center px-4 relative overflow-hidden">

      {/* 🔥 Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="w-[300px] h-[300px] bg-purple-300 blur-[120px] opacity-30 rounded-full absolute top-10 left-10"></div>
        <div className="w-[300px] h-[300px] bg-orange-300 blur-[120px] opacity-30 rounded-full absolute bottom-10 right-10"></div>
      </div>

      <div className="flex flex-col gap-6 my-12 md:my-20">

        {/* BADGE */}
        <motion.span
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto px-4 py-2 rounded-full bg-gray-100 text-[#F83002] text-sm md:text-base font-medium shadow-sm"
        >
          🚀 No. 1 Job Hunt Website
        </motion.span>

        {/* 🔥 HEADING WITH TYPING */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
        >
          {displayText.includes("Dream Jobs") ? (
            <>
              {displayText.replace("Dream Jobs", "")}
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                Dream Jobs
              </span>
            </>
          ) : (
            displayText
          )}
          <span className="animate-pulse">|</span>
        </motion.h1>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm md:text-base text-gray-600 max-w-xl mx-auto"
        >
          Discover thousands of job opportunities and apply easily.
          Build your career with top companies and grow faster.
        </motion.p>

        {/* 🔥 SEARCH BAR */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex w-full sm:w-[80%] md:w-[60%] lg:w-[40%] mx-auto bg-white shadow-xl border border-gray-200 rounded-full items-center gap-2 px-3 py-1"
        >
          <input
            type="text"
            placeholder="Find your dream jobs..."
            onChange={(e) => setQuery(e.target.value)}
            className="outline-none border-none w-full p-2 text-sm md:text-base"
          />

          <Button
            onClick={searchJobHandler}
            className="rounded-full bg-[#6A38C2] hover:bg-[#5b30a6] px-4"
          >
            <Search className="h-5 w-5" />
          </Button>
        </motion.div>

      </div>
    </div>
  );
};

export default HeroSection;