import React from 'react';
import Nav from '../../components/Nav';
import swrd from "../assets/swrd.jpg";
import { FaCheck } from 'react-icons/fa';
import Firmsection2 from '../../components/Firmsection2'
import Ourteam from '../../components/Ourteam'
import Valuecl from '../../components/Valuecl'
import Footer from '../../components/Footer';

const Thefirm = () => {
  const features = [
    "Get Your Legal Advice",
    "All Experts Lawyers",
    "All Experts Lawyers",
    "Great Discounted Rates",
    "Fighting for The Average Joe",
    "Get The Money You Deserve",
    "All Experts Lawyers",
    "Justice For All",
  ];

  return (
    <div>
      <Nav />
      <div className="flex flex-col md:flex-row w-full pt-30">
        <div className="w-full md:w-1/2 p-6 flex flex-col gap-6">
          <h3 className="text-gray-500 text-lg font-bold">About Us</h3>
          <h1 className="text-[40px] font-extrabold text-orange-500">Our Law Office</h1>
          <p className="text-gray-700 leading-relaxed">
            A lawyer or attorney is a person who practices law, as an advocate, attorney, 
            attorney at law, barrister, barrister-at-law, bar-at-law, civil law notary, counsel, counselor,
            counselor at law, solicitor, chartered legal executive, or public servant preparing, 
            interpreting and applying law, but not as a paralegal or charter executive secretary. 
            Working as a lawyer involves the practical application of abstract legal theories 
            and knowledge to solve specific individualized problems, or to advance the interests 
            of those who hire lawyers to perform legal services counselor at law, solicitor, chartered legal executive, or public servant preparing, 
            interpreting and applying law, but not as a paralegal or charter executive secretary. 
            Working as a lawyer involves the practical application of abstract legal theories 
            and knowledge to solve specific individualized problems, or to advance the interests 
          </p>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {features.map((feature, idx) => (
              <h2 
                key={idx} 
                className="flex items-center gap-3 text-gray-800 font-extrabold text-[20px]"
              >
                <span className="bg-orange-500 text-white p-2 rounded-full flex items-center justify-center">
                  <FaCheck />
                </span>
                {feature}
              </h2>
            ))}
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <img 
            src={swrd} 
            alt="Law Office" 
            className="w-full h-[90%] object-cover transition-transform duration-500 hover:scale-102 rounded-lg"
          />
        </div>
      </div>
      < Firmsection2 />
      < Ourteam />
      < Valuecl />
      < Footer />
    </div>
  );
};
export default Thefirm;
