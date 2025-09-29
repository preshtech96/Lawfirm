import React from "react";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";
import lwass from "../src/assets/lwass.jpg";
import handic from "../src/assets/handic.png";
import hmaic from "../src/assets/hmaic.png";
import staric from "../src/assets/staric.png";
import weigtic from "../src/assets/weigtic.png";

const Section2 = () => {
  return (
    <div className="flex flex-col sm:pl-30 pb-20 lg:flex-row w-full pt-10">
      <div
        className="w-full lg:w-[30%] flex flex-col justify-between p-6 lg:p-8 text-white mb-6 lg:mb-0"
        style={{
          backgroundImage: `
            linear-gradient(135deg, rgba(249,115,22,0.85) 0%, rgba(249,115,22,0.4) 50%, rgba(255,255,255,0) 100%),
            url(${lwass})
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-3xl md:text-4xl lg:text-[50px] font-bold">
          Practice Area
        </h1>

        <Link
          to="/practisarea"
          className="flex items-center gap-2 text-white hover:text-black font-extrabold mt-6 lg:mt-0"
        >
          See all Practice Area
          <FaChevronRight />
        </Link>
      </div>
      <div className="w-full lg:w-[60%] grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 lg:p-10">
        <div className="p-6 rounded-lg transition hover:shadow-2xl duration-300">
          <img className="bg-orange-500 w-14 h-14 mb-4" src={weigtic} alt="" />
          <h1 className="text-xl md:text-2xl lg:text-[30px] font-extrabold">
            Lawsuits & Disputes
          </h1>
          <p className="text-gray-600 mt-2 text-sm md:text-base">
            An important aspect of a lawyer's job is developing relationships
            with clients.
          </p>
        </div>
        <div className="p-6 rounded-lg transition hover:shadow-2xl duration-300">
          <img className="bg-orange-500 w-14 h-14 mb-4" src={hmaic} alt="" />
          <h1 className="text-xl md:text-2xl lg:text-[30px] font-extrabold">
            Litigation
          </h1>
          <p className="text-gray-600 mt-2 text-sm md:text-base">
            An important aspect of a lawyer's job is developing relationships
            with clients.
          </p>
        </div>
        <div className="p-6 rounded-lg transition hover:shadow-2xl duration-300">
          <img className="bg-orange-500 w-14 h-14 mb-4" src={staric} alt="" />
          <h1 className="text-xl md:text-2xl lg:text-[30px] font-extrabold">
            Military Law
          </h1>
          <p className="text-gray-600 mt-2 text-sm md:text-base">
            An important aspect of a lawyer's job is developing relationships
            with clients.
          </p>
        </div>

        <div className="p-6 rounded-lg transition hover:shadow-2xl duration-300">
          <img className="bg-orange-500 w-14 h-14 mb-4" src={handic} alt="" />
          <h1 className="text-xl md:text-2xl lg:text-[30px] font-extrabold">
            Business Law
          </h1>
          <p className="text-gray-600 mt-2 text-sm md:text-base">
            An important aspect of a lawyer's job is developing relationships
            with clients.
          </p>
        </div>
      </div>
    </div>
  );
};
export default Section2;
