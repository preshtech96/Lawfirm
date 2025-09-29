import React from "react";
import lawman from "../assets/lawman.png";
import Footer from "../../components/Footer";
import Nav from "../../components/Nav";

const About = () => {
  return (
    <div>
      <Nav />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h3 className="text-orange-500 font-semibold text-lg">About Us</h3>
          <h1 className="text-4xl font-bold mt-2">Who We Are</h1>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            We are committed to delivering top-notch legal services with
            professionalism, integrity, and dedication. Our team ensures that
            clients receive the guidance and support they need at every step.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img
              src={lawman}
              alt="About us"
              className="rounded-xl shadow-lg w-full object-cover"
            />
          </div>
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Why Choose Our Law Firm?
            </h2>
            <p className="text-gray-600">
              With years of experience and a strong reputation, we pride
              ourselves on offering personalized solutions tailored to every
              client’s unique needs.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 bg-orange-500 rounded-full mt-2"></span>
                <p className="text-gray-700">
                  <strong>Integrity:</strong> We uphold the highest standards of
                  ethics and transparency.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 bg-orange-500 rounded-full mt-2"></span>
                <p className="text-gray-700">
                  <strong>Commitment:</strong> Every client matters, and we go
                  the extra mile to protect their rights.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 bg-orange-500 rounded-full mt-2"></span>
                <p className="text-gray-700">
                  <strong>Expertise:</strong> Our lawyers bring deep knowledge
                  and proven results across various practice areas.
                </p>
              </li>
            </ul>
            <button className="mt-6 bg-orange-500 cursor-pointer text-white px-6 py-3 rounded-lg font-bold hover:bg-transparent hover:text-orange-500 hover:border-2 hover:border-orange-500 transition duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
export default About;
