import React, { useState } from "react";
import {
  FaChevronRight,
  FaUsers,
  FaCarCrash,
  FaHandHoldingHeart,
  FaSkullCrossbones,
  FaBuilding,
  FaPassport,
  FaGavel, 
} from "react-icons/fa";
import done from "../src/assets/done.jpg";
import accident from "../src/assets/accident.jpg";
import assault from "../src/assets/assault.jpg";
import death from "../src/assets/death.jpg";
import home from "../src/assets/home.jpg";
import immigration from "../src/assets/immigration.jpg";

const Kindlaw = () => {
  const practiceAreas = [
    {
      name: "Family Law",
      icon: <FaUsers />,
      img: done,
      description: "Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla porttitor accumsan tincidunt. Donec rutrum congue leo eget malesuada. Cras ultricies ligula sed magna dictum porta. Curabitur aliquet quam id dui posuere blandit. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    },
    {
      name: "Car Accidents",
      icon: <FaCarCrash />,
      img: accident,
      description: "Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla porttitor accumsan tincidunt. Donec rutrum congue leo eget malesuada. Cras ultricies ligula sed magna dictum porta. Curabitur aliquet quam id dui posuere blandit. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    },
    {
      name: "Sexual Assault",
      icon: <FaHandHoldingHeart />,
      img: assault,
      description: "Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla porttitor accumsan tincidunt. Donec rutrum congue leo eget malesuada. Cras ultricies ligula sed magna dictum porta. Curabitur aliquet quam id dui posuere blandit. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    },
    {
      name: "Wrongful Death",
      icon: <FaSkullCrossbones />,
      img: death,
      description: "Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla porttitor accumsan tincidunt. Donec rutrum congue leo eget malesuada. Cras ultricies ligula sed magna dictum porta. Curabitur aliquet quam id dui posuere blandit. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    },
    {
      name: "Real Estate",
      icon: <FaBuilding />,
      img: home,
      description: "Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla porttitor accumsan tincidunt. Donec rutrum congue leo eget malesuada. Cras ultricies ligula sed magna dictum porta. Curabitur aliquet quam id dui posuere blandit. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    },
    {
      name: "Immigration Law",
      icon: <FaPassport />,
      img: immigration,
      description: "Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla porttitor accumsan tincidunt. Donec rutrum congue leo eget malesuada. Cras ultricies ligula sed magna dictum porta. Curabitur aliquet quam id dui posuere blandit. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    },
    {
      name: "More Practice Areas...", 
      icon: <FaChevronRight />,
      img: home, 
      description: "Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla porttitor accumsan tincidunt. Donec rutrum congue leo eget malesuada. Cras ultricies ligula sed magna dictum porta. Curabitur aliquet quam id dui posuere blandit. Vivamus suscipit tortor eget felis porttitor volutpat. Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      isMore: true, 
    },
  ];

 
  const extraAreas = [
    { name: "Business organizations law", icon: <FaGavel /> },
    { name: "Obscenity law", icon: <FaGavel /> },
    { name: "Civil law or common law", icon: <FaGavel /> },
    { name: "Nationality law", icon: <FaGavel /> },
    { name: "Communications law", icon: <FaGavel /> },
    { name: "Procedural law", icon: <FaGavel /> },
    { name: "Constitutional law", icon: <FaGavel /> },
    { name: "International human rights law", icon: <FaGavel /> },
    { name: "Cultural property law", icon: <FaGavel /> },
    { name: "Constitutional Law", icon: <FaGavel /> },
    { name: "Health law", icon: <FaGavel /> },
    { name: "Mergers & acquisitions law", icon: <FaGavel /> },
    { name: "Immigration law", icon: <FaGavel /> },
    { name: "Native American law", icon: <FaGavel /> },
    { name: "Environmental law", icon: <FaGavel /> },
    { name: "Product liability litigation", icon: <FaGavel /> },
    { name: "Cyber law", icon: <FaGavel /> },
    { name: "Real estate law", icon: <FaGavel /> },
  ];

  const [selected, setSelected] = useState(practiceAreas[0]);

  return (
    <div className="flex flex-col md:flex-row gap-8 pl-6 pr-6 pb-20">
      <div className="flex flex-col gap-2 w-full md:w-1/3">
        {practiceAreas.map((area, index) => (
          <button
            key={index}
            onClick={() => setSelected(area)}
            className={`flex items-center gap-6 text-left px-4 py-4 rounded-md cursor-pointer font-extrabold transition
              ${
                selected.name === area.name
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-orange-100"
              }`}
          >
            <span className="text-[30px]">{area.icon}</span>
            {area.name}
          </button>
        ))}
      </div>
      <div className="flex-1 bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-orange-500 mb-4 flex items-center gap-2">
          <span className="text-[50px]">{selected.icon}</span>
          {selected.name}
        </h1>
        {selected.isMore ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {extraAreas.map((extra, idx) => (
              <div
                key={idx}
                className="flex items-center gap-5 bg-gray-100 px-4 py-2 rounded-md font-semibold text-gray-700 hover:bg-orange-100 transition"
              >
                <span className="bg-orange-500 text-white p-1 text-2xl">{extra.icon}</span>
                <h2 className="font-extrabold">{extra.name}</h2>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-6">
            <img
              src={selected.img}
              alt={selected.name}
              className="w-full md:w-1/3 rounded-lg object-cover"
            />
            <p className="text-gray-700 text-base leading-relaxed">
              {selected.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
export default Kindlaw;
