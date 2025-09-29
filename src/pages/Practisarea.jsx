import React from "react";
import Nav from "../../components/Nav";
import bbklw from "../assets/bbklw.png";
import wlw from "../assets/wlw.png";
import hl from "../assets/hl.png";
import gl from "../assets/gl.png";
import chlw from "../assets/chlw.png";
import hmaic from "../assets/hmaic.png";
import staric from "../assets/staric.png";
import book from "../assets/book.png";
import handic from "../assets/handic.png";
import Steps from "../../components/Steps";
import Evaluation from "../../components/Evaluation";
import Footer from "../../components/Footer";

const Practisarea = () => {
  const areas = [
    { img: bbklw, title: "Legal Advice", desc: "An important aspect of a lawyer's job is developing relationships with clients." },
    { img: wlw, title: "Lawsuits & Disputes", desc: "An important aspect of a lawyer's job is developing relationships with clients." },
    { img: hl, title: "Criminal Defense", desc: "An important aspect of a lawyer's job is developing relationships with clients." },
    { img: gl, title: "Lawsuits & Disputes", desc: "An important aspect of a lawyer's job is developing relationships with clients." },
    { img: chlw, title: "Criminal Defense", desc: "An important aspect of a lawyer's job is developing relationships with clients." },
    { img: hmaic, title: "Litigation", desc: "An important aspect of a lawyer's job is developing relationships with clients." },
    { img: staric, title: "Military Law", desc: "An important aspect of a lawyer's job is developing relationships with clients." },
    { img: handic, title: "Business Law", desc: "An important aspect of a lawyer's job is developing relationships with clients." },
    { img: book, title: "Certificate & Copyrights", desc: "An important aspect of a lawyer's job is developing relationships with clients." },
  ];

  return (
    <div>
      <Nav />
      <div className=" py-30 max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-8">
          {areas.map((area, idx) => (
            <div
              key={idx}
              className="w-80 h-80 bg-white rounded-xl p-6 border border-orange-500 shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center justify-start"
            >
              <div className="bg-orange-500 p-2 rounded-lg flex items-center justify-center mb-4">
                <img
                  src={area.img}
                  alt={area.title}
                  className="w-20 h-20 object-contain"
                />
              </div>
              <h1 className="text-[20px] font-extrabold text-orange-500 mb-2 text-center">
                {area.title}
              </h1>
              <p className="text-gray-700 text-sm text-center">{area.desc}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <button
            className="bg-orange-500 cursor-pointer text-white font-bold px-8 py-3 rounded-lg transition duration-300 
                     hover:bg-transparent hover:text-orange-500 hover:border-2 hover:border-orange-500"
          >
            Get Started Now!
          </button>
        </div>
      </div>
      <Steps />
      <Evaluation />
      <Footer />
    </div>
  );
};

export default Practisarea;
