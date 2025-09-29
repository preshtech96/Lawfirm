import React from "react";
import CountUp from "react-countup";

const Counter = () => {
  const stats = [
    { end: 78, label: "Civil Rights" },
    { end: 85, label: "Personal Injury" },
    { end: 93, label: "Family Law" },
    { end: 73, label: "Wrongful Death" },
    { end: 88, label: "Immigration" },
    { end: 89, label: "Real Estate" },
  ];

  return (
    <div className="w-full bg-white py-16 px-4 sm:px-6">
      <div className="flex flex-col items-center text-center text-gray-800">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          What We Have Done?
        </h1>
        <h2 className="text-lg sm:text-xl md:text-2xl mt-2 mb-10">
          Our Success Results
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:justify-center sm:gap-10">
          {stats.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center border border-orange-500 px-4 py-3 sm:px-6 sm:py-4 rounded-lg shadow-md transition transform hover:scale-105 hover:shadow-2xl"
            >
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-500">
                <CountUp start={0} end={item.end} duration={2} />%
              </h1>
              <p className="text-sm sm:text-base md:text-lg font-bold mt-2 text-center">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Counter;
