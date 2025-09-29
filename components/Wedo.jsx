import React from "react";
import { FaGavel } from "react-icons/fa";
import { Link } from "react-router-dom";

const Wedo = () => {
  return (
    <div className="w-full py-12 px-6">
      <h3 className="text-gray-600 text-base sm:text-[30px] font-bold mb-4">
        What we can do?
      </h3>
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 pl-0 sm:pl-10 pr-0 sm:pr-10">
        <h1 className="text-2xl sm:text-3xl md:text-[50px] text-orange-500 font-bold text-center sm:text-left">
          Our Practice Areas
        </h1>
        <Link to='/practisarea'>
        <button className="flex items-center gap-2 px-6 py-4 cursor-pointer rounded-md font-semibold 
          bg-orange-500 text-bold text-white border-2 border-orange-500 
          hover:bg-transparent hover:text-orange-500 transition">
          <FaGavel className="text-lg" />
          <span>View All Practice Areas</span>
        </button>
        </Link>
      </div>
    </div>
  );
};
export default Wedo;
