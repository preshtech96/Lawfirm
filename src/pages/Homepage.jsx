import React from "react";
import { Link } from "react-router-dom";
import Nav from "../../components/Nav";
import lawman from "../assets/lawman.png";
import lawbg from "../assets/lawbg.jpg";
import Section2 from "../../components/Section2";
import Lawoffice from "../../components/Lawoffice"
import Evaluation from "../../components/Evaluation"
import Counter from "../../components/Counter"
import Steps from "../../components/Steps"
import Testimonies from "../../components/Testimonies"
import Wedo from "../../components/Wedo"
import Kindlaw from "../../components/Kindlaw"
import Counter2 from "../../components/Counter2"
import Ourteam from "../../components/Ourteam"
import Footer from "../../components/Footer"


const Homepage = () => {
  return (
    <div>
      
      <Nav />
      <div
        className="flex flex-col md:flex-row justify-around h-auto md:h-screen w-full bg-fixed bg-cover pt-10 px-4"
        style={{ backgroundImage: `url(${lawbg})` }}
      >
        <div className="flex justify-center md:justify-start mb-6 md:mb-0">
          <img
            src={lawman}
            alt=""
            className="w-60 h-auto md:w-80 lg:w-[400px]"
          />
        </div>
        <div className="flex flex-col gap-4 md:gap-6 items-center md:items-end sm:pt-40 text-center md:text-right">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold">
            Preshtech Lawyerson
          </h1>
          <h3 className="text-xl sm:text-2xl md:text-3xl">Criminal Lawyer</h3>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold">
            <strong>Call:</strong> +123-243-3827
          </h1>
          < Link to="/Contact" >
          <button
            className="w-50 sm:w-58 h-12 sm:h-14 bg-orange-500 text-white font-semibold rounded-md shadow-md cursor-pointer 
                 hover:bg-transparent hover:border-2 hover:border-orange-500 hover:font-extrabold hover:text-orange-500 transition"
          >
            Make an Appointment
          </button>
          </Link>
        </div>
      </div>
      < Section2 />
      < Lawoffice />
      < Evaluation />
      < Counter />
      < Steps />
      < Testimonies />
      < Wedo />
      < Kindlaw />
      < Counter2 />
      < Ourteam />
      < Footer/>
    </div>
  );
};
export default Homepage;
