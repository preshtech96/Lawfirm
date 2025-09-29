import React from "react";
import { FaGavel } from "react-icons/fa";
import crimilaw from "../src/assets/crimilaw.jpg";
import businesslw from "../src/assets/businesslw.jpg";
import fmlaw from "../src/assets/fmlaw.jpg";
import imglaw from "../src/assets/imglaw.jpg";

const Ourteam = () => {
  return (
    <div className="px-6 py-10">
      <div className="flex justify-center mb-6">
        <FaGavel className="text-orange-500 text-[70px]" />
      </div>
      <h3 className="text-center text-lg font-semibold text-gray-600">
        Expert Team Members
      </h3>
      <h1 className="text-center text-3xl md:text-[50px] text-orange-500 font-bold mb-10">
        Our Lawyers
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-white shadow-lg rounded-2xl overflow-hidden text-center hover:shadow-xl transition">
          <img src={fmlaw} alt="Family Lawyer" className="w-full h-60 object-cover" />
          <div className="p-4">
            <h1 className="text-[30px] text-orange-500 font-bold">David Lawyer</h1>
            <h3 className="text-gray-800 text-bold">Family Lawyer</h3>
          </div>
        </div>
        <div className="bg-white shadow-lg rounded-2xl overflow-hidden text-center hover:shadow-xl transition">
          <img src={crimilaw} alt="Criminal Lawyer" className="w-full h-60 object-cover" />
          <div className="p-4">
            <h1 className="text-[30px] text-orange-500 font-bold">John Carter</h1>
            <h3 className="text-gray-800 text-bold">Criminal Lawyer</h3>
          </div>
        </div>
        <div className="bg-white shadow-lg rounded-2xl overflow-hidden text-center hover:shadow-xl transition">
          <img src={businesslw} alt="Business Lawyer" className="w-full h-60 object-cover" />
          <div className="p-4">
            <h1 className="text-[30px] text-orange-500 font-bold">Alexander Doe</h1>
            <h3 className="text-gray-800 text-bold">Business Lawyer</h3>
          </div>
        </div>
        <div className="bg-white shadow-lg rounded-2xl overflow-hidden text-center hover:shadow-xl transition">
          <img src={imglaw} alt="Immigration Lawyer" className="w-full h-60 object-cover" />
          <div className="p-4">
            <h1 className="text-[30px] text-orange-500 font-bold">Mark Someone</h1>
            <h3 className="text-gray-800 text-bold">Immigration Lawyer</h3>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-10">
        <button className="bg-orange-500 text-white px-6 py-2 rounded-md font-bold border-2 border-transparent transition hover:bg-transparent hover:border-pink-500 hover:text-black cursor-pointer">
          View More
        </button>
      </div>
    </div>
  );
};
export default Ourteam;
