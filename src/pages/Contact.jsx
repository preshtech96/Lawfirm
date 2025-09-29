import React from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import Footer from "../../components/Footer";
import lwass from '../assets/lwass.jpg'
import Nav from "../../components/Nav";

const Contact = () => {
  return (
    <div>
      < Nav />
      <div className="max-w-6xl mx-auto px-6 py-12">
      <div
      className="flex flex-col md:flex-row justify-center items-stretch gap-8 mb-12 bg-fixed bg-center bg-cover py-12 px-6 rounded-lg"
      style={{ backgroundImage: `url(${lwass})` }} 
    >
        <div className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md text-center">
          <FaEnvelope className="text-orange-500 text-4xl mb-3" />
          <h1 className="text-xl font-bold">Support</h1>
          <h3 className="text-gray-600">info@xtralawyer.com</h3>
        </div>
        <div className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md text-center">
          <FaPhoneAlt className="text-orange-500 text-4xl mb-3" />
          <h1 className="text-xl font-bold">Phone</h1>
          <h3 className="text-gray-600">234-298-2234</h3>
        </div>
        <div className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md text-center">
          <FaMapMarkerAlt className="text-orange-500 text-4xl mb-3" />
          <h1 className="text-xl font-bold">Address</h1>
          <h3 className="text-gray-600">No: 2 Lose Lose, Lagos NG</h3>
        </div>
      </div>
      <div className="bg-gray-50 p-8 rounded-lg shadow-md">
        <h1 className="text-[30px] font-extrabold text-orange-500 mb-4">Contact Law Firm</h1>
        <h3 className="text-gray-600 mb-6">
          Send a message. We will contact you as soon as possible
        </h3>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="text"
            placeholder="Phone"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="text"
            placeholder="Subject"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <select className="p-3 border border-gray-300 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 md:col-span-2">
            <option value="">Select Category</option>
            <option value="business">Business</option>
            <option value="legal">Legal</option>
            <option value="support">Support</option>
            <option value="other">Other</option>
          </select>
          <textarea
            rows="5"
            placeholder="Your Message"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 md:col-span-2"
          ></textarea>
          <button
            type="submit"
            className="bg-orange-500 text-white font-bold cursor-pointer px-6 py-3 rounded-lg hover:bg-transparent hover:text-orange-500 hover:border-2 hover:border-orange-500 transition duration-300 md:col-span-2"
          >
            Send Message
          </button>
        </form>
      </div>
      </div>
      < Footer />
    </div>
  );
};
export default Contact;
