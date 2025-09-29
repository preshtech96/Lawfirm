import React from "react";
import rightw from "../src/assets/rightw.jpg";
import { FaCheck, FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const Lawoffice = () => {
  return (
    <div className="flex flex-col lg:flex-row w-full bg-[#F5F5F5] px-6 lg:px-10 py-10 gap-10 items-center">
      <div className="flex-1">
        <h3 className="text-gray-500 text-2xl">About Us</h3>
        <h1 className="text-orange-500 font-bold text-4xl lg:text-6xl mb-6">
          Our Law Office
        </h1>
        <p className="text-gray-700 leading-relaxed mb-6">
          A lawyer or attorney is a person who practices law, as an advocate,
          attorney, attorney at law, barrister, barrister-at-law, bar-at-law,
          civil law notary, counsel, counselor, counselor at law, solicitor,
          chartered legal executive, or public servant preparing, interpreting
          and applying law, but not as a paralegal or charter executive
          secretary. Working as a lawyer involves the practical application of
          abstract legal theories and knowledge to solve specific individualized
          problems, or to advance the interests of those who hire lawyers to
          perform legal services.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          {[
            "Get Your Legal Advice",
            "Great Discounted Rates",
            "Get The Money You Deserve",
            "Justice For All",
            "Fighting for The Average Joe",
            "All Experts Lawyers",
          ].map((item, idx) => (
            <h1
              key={idx}
              className="flex items-center gap-3 text-lg font-semibold"
            >
              <span className="flex items-center justify-center w-8 h-8  bg-orange-500 text-white hover:bg-orange-700 transition">
                <FaCheck size={14} />
              </span>
              {item}
            </h1>
          ))}
        </div>
        <Link to='/Thefirm'>
        <button className="flex items-center gap-2 bg-orange-500 text-white font-semibold px-12 py-4 rounded-md shadow-md transition cursor-pointer
  hover:bg-transparent hover:border hover:border-orange-500 hover:text-orange-500">
  Read More <FaChevronRight />
</button>
</Link>
      </div>
      <div className="flex-1">
        <img
          src={rightw}
          alt="Law Office"
          className="w-full h-auto rounded-lg object-cover"
        />
      </div>
    </div>
  );
};
export default Lawoffice;
