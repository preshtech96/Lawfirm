import React, { useState } from 'react';
import Nav from '../../components/Nav';
import faqph from '../assets/faqph.jpg';
import { FaQuestionCircle, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import Footer from '../../components/Footer';

const Faq = () => {
  const [open1, setOpen1] = useState([false, false, false, false, false]);
  const [open2, setOpen2] = useState([false, false, false, false, false]);

  const toggleOpen = (section, index) => {
    if (section === 1) {
      const newOpen = [...open1];
      newOpen[index] = !newOpen[index];
      setOpen1(newOpen);
    } else {
      const newOpen = [...open2];
      newOpen[index] = !newOpen[index];
      setOpen2(newOpen);
    }
  };

  const questions1 = [
    'Your Question Tittle?',
    'Do eiusmod tempor incidit?',
    'Cupidatat iusmod tempor incid idun?',
    'Excepteur sint occaecat cupidatat iusmod tempor incid idun?',
    'Consectetur adipisicing elit, sed do eiusmod tempor incididunt?',
  ];
  const answers1 = [
    'I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    'I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    'I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    'I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    'I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
  ];
  const questions2 = [
    'Your Question Tittle?',
    'Do eiusmod tempor incidit?',
    'Cupidatat iusmod tempor incid idun?',
    'Excepteur sint occaecat cupidatat iusmod tempor incid idun?',
    'Consectetur adipisicing elit, sed do eiusmod tempor incididunt?',
  ];
  const answers2 = [
    'I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    'I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    'I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    'I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    'I am text block. Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
  ];

  return (
    <div>
      <Nav />
      <div className="relative">
        <img src={faqph} alt="FAQ Hero" className="w-full h-64 object-cover" />
        <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center bg-black/50 text-white">
          <FaQuestionCircle className="text-6xl mb-4" />
          <h1 className="text-4xl font-extrabold text-orange-500">Have Questions?</h1>
          <p className="text-center max-w-xl mt-2">
            Find answers to your questions below or ask us directly at the bottom.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-lg text-orange-500 font-extrabold mb-2">Frequently Asked Questions</h3>
        <h1 className="text-3xl font-bold mb-8">Do you have some Questions?</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4 bg-white p-6 rounded-lg shadow-md">
            <FaQuestionCircle className="text-orange-500 text-3xl mt-1" />
            <div>
              <h2 className="text-xl font-bold mb-2">General F.A.Q</h2>
              <p className="text-gray-700">
                Here you can add answers to general questions about your services or company.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 bg-white p-6 rounded-lg shadow-md">
            <FaQuestionCircle className="text-orange-500 text-3xl mt-1" />
            <div>
              <h2 className="text-xl font-bold mb-2">Other Questions</h2>
              <p className="text-gray-700">
                Questions about account setup, payments, or billing can be addressed here.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-12 bg-gray-50 p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold mb-4">General F.A.Q</h2>
          <div className="flex flex-col text-[20px] gap-4">
            {questions1.map((q, i) => (
              <div key={i} className="border-b border-gray-200 pb-2">
                <button
                  className="flex justify-between items-center w-full text-left cursor-pointer font-semibold text-orange-500"
                  onClick={() => toggleOpen(1, i)}
                >
                  {q}
                  {open1[i] ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {open1[i] && <p className="text-gray-700 text-[20px] mt-2">{answers1[i]}</p>}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 bg-gray-50 p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold mb-4">Other Questions</h2>
          <div className="flex flex-col text-[20px] gap-4">
            {questions2.map((q, i) => (
              <div key={i} className="border-b border-gray-200 pb-2">
                <button
                  className="flex justify-between items-center w-full text-left cursor-pointer font-semibold text-orange-500"
                  onClick={() => toggleOpen(2, i)}
                >
                  {q}
                  {open2[i] ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {open2[i] && <p className="text-gray-700 text-[20px] mt-2">{answers2[i]}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-6 py-12 bg-gray-50 rounded-xl shadow-md mt-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Ask Your Question</h2>
        <form className="flex flex-col gap-4">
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
            placeholder="Subject"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <select className="p-3 border border-gray-300 rounded-lg focus:outline-none cursor-pointer focus:ring-2 focus:ring-orange-500">
            <option value="">Business Deoartment</option>
            <option value="business">Business</option>
            <option value="legal">Legal</option>
            <option value="other">Other</option>
          </select>
          <textarea
            placeholder="Your Question"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            rows="5"
          ></textarea>
          <button
            type="submit"
            className="bg-orange-500 text-white font-bold px-6 py-3 cursor-pointer rounded-lg hover:bg-transparent hover:text-orange-500 hover:border-2 hover:border-orange-500 transition duration-300"
          >
            Ask
          </button>
        </form>
      </div>
      < Footer />
    </div>
  );
};
export default Faq;
