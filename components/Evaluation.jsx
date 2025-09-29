import React from 'react'
import book from "../src/assets/book.png"
import { FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const Evaluation = () => {
  return (
    <div className="bg-orange-500 m-10 rounded-lg shadow-lg">
      <div className="pt-10 pb-10 flex flex-col md:flex-row justify-between items-center gap-6 p-10">
        <div>
          <img className="h-24 w-24 object-contain" src={book} alt="Book" />
        </div>
        <div className="flex flex-col text-center md:text-left">
          <h1 className="text-[28px] md:text-[40px] font-bold text-white">
            Request a Free Case Evaluation
          </h1>
          <h3 className="text-amber-50 font-bold">
            Proin eget tortor risus nulla porttitor accumsan tincidunt
          </h3>
        </div>
        <div>
          <Link to='/Contact'>
          <button className="flex items-center gap-2 bg-white text-orange-500 font-semibold px-6 py-3 rounded-md shadow-md transition 
            hover:bg-transparent hover:border hover:border-white hover:text-white cursor-pointer">
            Send Request <FaChevronRight />
          </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
export default Evaluation
