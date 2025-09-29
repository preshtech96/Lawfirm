import React from 'react';
import { FaGavel } from 'react-icons/fa';
import cl1 from '../src/assets/cl1.png';
import cl2 from '../src/assets/cl2.png';
import cl3 from '../src/assets/cl3.png';
import cl4 from '../src/assets/cl4.png';
import cl5 from '../src/assets/cl5.png';
import cl6 from '../src/assets/cl6.png';

const Valuecl = () => {
  const clients = [cl1, cl2, cl3, cl4, cl5, cl6];

  return (
    <div className="pt-10 pb-10 px-4 md:px-10">
      <div className="flex items-center justify-center mb-4">
        <FaGavel className="text-orange-500 text-4xl md:text-5xl" />
      </div>
      <h3 className="text-gray-500 text-base md:text-lg font-bold text-center">Who Trust Us?</h3>
      <h1 className="text-2xl md:text-4xl font-extrabold text-orange-500 text-center mb-6">
        Our Valuable Clients
      </h1>
      <div className="overflow-x-auto border border-orange-500 p-4 rounded-lg">
  <div className="flex flex-col md:flex-row gap-4 w-max md:w-auto items-center md:items-start">
    {clients.map((client, idx) => (
      <img
        key={idx}
        src={client}
        alt={`Client ${idx + 1}`}
        className="h-16 md:h-24 w-auto object-contain transition-transform duration-300 hover:scale-110 hover:shadow-lg cursor-pointer"
      />
    ))}
  </div>
</div>
    </div>
  );
};
export default Valuecl;
