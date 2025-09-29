import React, { useState } from "react";
import { FaGlobe, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import testi from "../src/assets/testi.jpg";

const Testimonies = () => {
  const testimonials = [
    {
      name: "Mikel Ogun",
      text: "M. Preshtech shows an extremely high level of competence in his chosen practice areas. I recommend this lawyer highly.",
      img: testi,
    },
    {
      name: "Sarah Johnson",
      text: "Very professional and caring service. They really helped me through a tough time.",
      img: testi,
    },
    {
      name: "James Carter",
      text: "Knowledgeable, responsive, and dedicated. Couldn’t have asked for better representation.",
      img: testi,
    },
    {
      name: "Godstime Wewe",
      text: "M. Preshtech shows an extremely high level of competence in his chosen practice areas. I recommend this lawyer highly.",
      img: testi,
    },
  ];

  const [current, setCurrent] = useState(0);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full py-16 px-4 sm:px-6 flex flex-col items-center bg-gray-50">
      <div className="flex items-center gap-2 mb-4 text-orange-500 text-xl sm:text-2xl font-bold">
        <FaGlobe />
        <span>World</span>
      </div>
      <h3 className="text-gray-600 text-base sm:text-lg">What our clients said?</h3>
      <h1 className="text-2xl sm:text-3xl md:text-[40px] font-bold text-orange-500 mb-10">
        Testimonials
      </h1>
      <div className="relative w-full max-w-5xl flex items-center justify-center">
        <button
          onClick={handlePrev}
          className="absolute -left-2 sm:left-0 p-2 sm:p-3 bg-white rounded-full shadow-md hover:bg-orange-500 hover:text-white transition"
        >
          <FaChevronLeft />
        </button>
        <div className="flex items-center justify-center w-full px-2 sm:px-0">
          {testimonials.map((t, index) => (
            <div
              key={index}
              onClick={() => setCurrent(index)}
              className={`flex flex-col items-center text-center transition-all duration-500 cursor-pointer 
              w-full sm:w-[80%] md:w-[60%] lg:w-[50%] 
              p-4 sm:p-6 rounded-lg 
              ${
                index === current
                  ? "opacity-100 scale-100 bg-white shadow-lg"
                  : "hidden sm:flex opacity-40 scale-90"
              }`}
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-20 h-20 sm:w-28 sm:h-28 object-cover rounded-full mb-4 border-4 border-orange-500"
              />
              <h1 className="text-base sm:text-xl md:text-2xl font-extrabold text-orange-500">
                {t.name}
              </h1>
              <p className="text-gray-600 mt-3 text-sm sm:text-base md:text-lg px-2 sm:px-0">
                {t.text}
              </p>
            </div>
          ))}
        </div>
        <button
          onClick={handleNext}
          className="absolute -right-2 sm:right-0 p-2 sm:p-3 bg-white rounded-full shadow-md hover:bg-orange-500 hover:text-white transition"
        >
          <FaChevronRight />
        </button>
      </div>
      <button className="mt-8 px-6 sm:px-8 py-2 sm:py-3 cursor-pointer bg-orange-500 text-white font-semibold rounded-md border-2 border-orange-500 hover:bg-transparent hover:text-orange-500 transition">
        View More
      </button>
    </div>
  );
};
export default Testimonies;
