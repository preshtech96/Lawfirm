import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import preshtech from "../public/preshtech.png";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi"; 

const Nav = () => {
  const [hovered, setHovered] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const socials = [
    { name: "Facebook", icon: <FaFacebook size={22} />, link: "www.facebook.com" },
    { name: "Instagram", icon: <FaInstagram size={22} />, link: "www.instagram.com" },
    { name: "Twitter", icon: <FaTwitter size={22} />, link: "www.twitter.com" },
    { name: "LinkedIn", icon: <FaLinkedin size={22} />, link: "www.linkedIn.com" },
    { name: "Gmail", icon: <FaEnvelope size={22} />, link: "www.gmail.com" },
  ];

  return (
    <div className="bg-white shadow-md">
      <div className="flex justify-between items-center px-6 py-4">
        <div className="flex items-center space-x-3">
          <Link to="/" className="flex items-center space-x-2">
            <img src={preshtech} alt="Logo" className="w-12 h-12 object-contain" />
            <div>
              <h1 className="text-xl font-bold">Law Firm</h1>
              <p className="text-sm text-gray-600">PRESHTECH GROUP LLP</p>
            </div>
          </Link>
        </div>
        <div className="hidden md:flex space-x-6">
          {["/", "/about", "/practisarea", "/faq", "/thefirm", "/contact"].map((path, idx) => {
            const labels = ["HOME", "ABOUT", "PRACTICE AREA", "FAQ", "THE FIRM", "CONTACT"];
            return (
              <NavLink
                key={idx}
                to={path}
                className={({ isActive }) =>
                  isActive
                    ? "text-orange-600 font-medium"
                    : "text-gray-800 hover:text-orange-500 font-medium"
                }
              >
                {labels[idx]}
              </NavLink>
            );
          })}
        </div>
        <div className="hidden md:block">
          <h1 className="text-sm md:text-base font-semibold">
            <strong>FREE CALL:</strong> + 123-234-2123
          </h1>
        </div>
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-gray-800">
            {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden flex flex-col space-y-4 px-6 pb-4 bg-white border-t">
          {["/", "/about", "/practisarea", "/area", "/thefirm", "/contact"].map((path, idx) => {
            const labels = ["HOME", "ABOUT", "PRACTICE AREA", "FAQ", "THE FIRM", "CONTACT"];
            return (
              <NavLink
                key={idx}
                to={path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "text-orange-600 font-medium"
                    : "text-gray-800 hover:text-orange-500 font-medium"
                }
              >
                {labels[idx]}
              </NavLink>
            );
          })}
          <h1 className="text-sm font-semibold">
            <strong>FREE CALL:</strong> + 123-234-2123
          </h1>
        </div>
      )}
      <div className="flex flex-col md:flex-row justify-between items-center bg-gray-100 px-6 py-3">
        <div className="flex space-x-6 text-gray-700 mb-3 md:mb-0">
          {socials.map((item, index) => (
            <div
              key={index}
              className="relative flex flex-col items-center group"
              onMouseEnter={() => setHovered(item.name)}
              onMouseLeave={() => setHovered(null)}
            >
              {hovered === item.name && (
                <span className="absolute -top-6 text-sm bg-black text-white px-2 py-1 rounded-md">
                  {item.name}
                </span>
              )}
              <a href={item.link} className="hover:text-orange-500">
                {item.icon}
              </a>
            </div>
          ))}
        </div>
        <div>
          <Link to='/Consultpage'>
          <button className="bg-orange-500 hover:bg-orange-600 cursor-pointer text-white px-4 py-2 rounded-md">
            Free Consultation
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
export default Nav;
