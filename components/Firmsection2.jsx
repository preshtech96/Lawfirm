import React from 'react';
import order from '../src/assets/order.jpg';
import CountUp from "react-countup";

const Firmsection2 = () => {
  return (
    <div className="flex flex-col md:flex-row w-full items-center p-6 gap-8">
      <div className="w-full md:w-1/2 flex justify-center">
        <img 
          src={order} 
          alt="Our Vision" 
          className="w-full h-[95%] rounded-lg object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="w-full md:w-1/2 flex flex-col gap-6">
        <h3 className="text-gray-500 text-lg font-bold">Point of View</h3>
        <h1 className="text-4xl md:text-5xl font-extrabold text-orange-500">Our Vision</h1>
        <p className="text-gray-700 leading-relaxed">
          A lawyer or attorney is a person who practices law, as an advocate, attorney, 
          attorney at law, barrister, barrister-at-law, bar-at-law, civil law notary, counsel, 
          counselor, counselor at law, solicitor, chartered legal executive, 
          or public servant preparing, interpreting and applying law, but not as a paralegal 
          or charter executive secretary. Working as a lawyer involves the practical application 
          of abstract legal theories and knowledge to solve specific individualized problems,
          or to advance the interests of those who hire lawyers to perform legal services
          counselor, counselor at law, solicitor, chartered legal executive, 
          or public servant preparing, interpreting and applying law, but not as a paralegal 
          or charter executive secretary. Working as a lawyer involves the practical application .
        </p>
        <div className="flex flex-row justify-between mt-8 gap-4">
          <div className="flex flex-col items-center w-full sm:w-1/3">
            <h1 className="text-3xl font-bold text-orange-500">
              <CountUp start={0} end={79} duration={3} />%
            </h1>
            <h2 className="text-gray-700 text-[20px] font-extrabold mt-2">Civil Rights</h2>
          </div>
          <div className="flex flex-col items-center w-full sm:w-1/3">
            <h1 className="text-3xl font-bold text-orange-500">
              <CountUp start={0} end={86} duration={3} />%
            </h1>
            <h2 className="text-gray-700 text-[20px] font-extrabold mt-2">Personal Injury</h2>
          </div>
          <div className="flex flex-col items-center w-full sm:w-1/3">
            <h1 className="text-3xl font-bold text-orange-500">
              <CountUp start={0} end={93} duration={3} />%
            </h1>
            <h2 className="text-gray-700 text-[20px] font-extrabold mt-2">Family Law</h2>
          </div>
          <div className="flex flex-col items-center w-full sm:w-1/3">
            <h1 className="text-3xl font-bold text-orange-500">
              <CountUp start={0} end={103} duration={3} />%
            </h1>
            <h2 className="text-gray-700 text-[20px] font-extrabold mt-2">Criminal Law</h2>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Firmsection2;
