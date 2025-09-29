import React from "react";
import CountUp from "react-countup";
import c2bg from "../src/assets/c2bg.jpg"; 

const Counter2 = () => {
  return (
    <div
      className="w-full bg-cover bg-center py-30 px-6 text-white bg-fixed"
      style={{ backgroundImage: `url(${c2bg})` }}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-black border-b-3 border-orange-800 pb-3">
            <CountUp start={0} end={170} duration={2} />+
          </h1>
          <h2 className="mt-2 text-[30px] font-extrabold text-orange-500">TRUSTED CLIENTS</h2>
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-black border-b-3 border-orange-800 pb-3">
            <CountUp start={0} end={29} duration={2} />+
          </h1>
          <h2 className="mt-2 text-[30px] font-extrabold text-orange-500">QUALIFIED LAWYERS</h2>
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-black border-b-3 border-orange-800 pb-3">
            <CountUp start={0} end={360} duration={2} />+
          </h1>
          <h2 className="mt-2 text-[30px] font-extrabold text-orange-500">SUCCESSFUL CASES</h2>
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-black border-b-3 border-orange-800 pb-3">
            <CountUp start={0} end={5} duration={2} /><span className="text-gray-800">M</span>
          </h1>
          <h2 className="mt-2 text-[30px] font-extrabold text-orange-500">MONEY SAVED</h2>
        </div>
      </div>
    </div>
  );
};
export default Counter2;
