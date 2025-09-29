import React from "react";
import { FaPhoneAlt, FaFax, FaEnvelope } from "react-icons/fa";
import Footer from "../../components/Footer";
import Nav from "../../components/Nav";

const Consultpage = () => {
  return (
    <div>
      <Nav />
      <div className="px-6 py-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="flex-1 bg-white shadow-lg rounded-xl p-8 border border-orange-500">
            <h1 className="text-2xl font-bold text-orange-500 mb-2">
              Do You Need Consultation?
            </h1>
            <h3 className="text-gray-600 mb-6">
              Send your request so we will contact you as soon as possible.
            </h3>
            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="email"
                placeholder="Email"
                className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="text"
                placeholder="Phone"
                className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <select className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option value="">Select Service</option>
                <option value="consultation">Consultation</option>
                <option value="litigation">Litigation</option>
                <option value="contract">Contract Review</option>
                <option value="business">Business Law</option>
              </select>
              <textarea
                rows="4"
                placeholder="Your Message"
                className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
            </div>

            <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-transparent hover:text-orange-500 hover:border-2 hover:border-orange-500 transition">
              Submit
            </button>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-6 ">
            <div className="flex items-center gap-10">
              <div className="bg-orange-500 text-white p-4 rounded-full">
                <FaPhoneAlt size={20} />
              </div>
              <div>
                <h1 className="font-extrabold text-[25px] text-gray-800">
                  Phone:
                </h1>
                <h3 className="text-gray-600 font-extrabold">+234-287-3392</h3>
              </div>
            </div>
            <div className="flex items-center gap-10">
              <div className="bg-orange-500 text-white p-4 rounded-full">
                <FaFax size={20} />
              </div>
              <div>
                <h1 className="font-bold text-gray-800 text-[25px]">Fax:</h1>
                <h3 className="text-gray-600 font-extrabold">+800-287-3392</h3>
              </div>
            </div>
            <div className="flex items-center gap-10">
              <div className="bg-orange-500 text-white p-4 rounded-full">
                <FaEnvelope size={20} />
              </div>
              <div>
                <h1 className="font-bold text-gray-800 text-[25px]">Email:</h1>
                <h3 className="text-gray-600 font-extrabold">
                  preshtech96@gmail.com
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
export default Consultpage;
