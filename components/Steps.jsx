import React from "react";
import done from "../src/assets/done.jpg";
import pen from "../src/assets/pen.jpg";
import { FaComments } from "react-icons/fa"; 
import { Link } from "react-router-dom";

const Steps = () => {
  const steps = [
    { number: "1", title: "Free Consultation" },
    { number: "2", title: "Sign a Contract" },
    { number: "3", title: "Investigation" },
    { number: "4", title: "Launch Your Case" },
  ];

  return (
    <div
      className="relative w-full py-16 px-6 md:px-12"
      style={{
        backgroundImage: `url(${pen})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 flex flex-col items-center text-center text-white">
        <img src={done} alt="done" className="w-20 h-20 object-cover mb-4" />
        <h3 className="text-orange-400 text-lg font-semibold">Step by Step</h3>
        <h1 className="text-3xl md:text-5xl font-bold mt-2 mb-10">
          How We Work?
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl">
          {steps.map((step, i) => (
            <div
              key={i}
              className="relative bg-white text-gray-800 rounded-lg p-10 h-72 flex flex-col justify-center transition transform hover:scale-105 hover:shadow-2xl w-full"
            >
              <div className="absolute -top-5 left-5 w-12 h-12 flex items-center justify-center rounded-full bg-orange-600 text-white font-bold shadow-md text-lg">
                {step.number}
              </div>
              <h2 className="text-[25px] font-bold mt-6 text-orange-500">{step.title}</h2>
              <p className="text-lg mt-3">
                An important aspect of a lawyer's job is developing and managing
                relationships with clients.
              </p>
            </div>
          ))}
        </div>
        <Link to='/Consultpage'>
        <button className="mt-12 flex cursor-pointer items-center gap-2 bg-orange-600 hover:bg-transparent border-2 border-orange-600 text-white hover:text-orange-600 font-bold px-8 py-4 rounded-md transition">
          <FaComments className="text-lg" /> Get Started Now!
        </button>
        </Link>
      </div>
    </div>
  );
};
export default Steps;
