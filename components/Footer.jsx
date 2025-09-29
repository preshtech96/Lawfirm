import React from 'react';
import preshtech from "../src/assets/preshtech.png";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className='bg-gray-800 text-white py-10 px-6 flex flex-col'>
      <div className='max-w-6xl mx-auto flex flex-col md:flex-row md:justify-between gap-10'>
        <div className='flex-1 space-y-4'>
          <div className='flex items-center gap-3'>
            <img src={preshtech} alt="logo" className='w-12 h-12 object-contain' />
            <div>
              <h1 className='text-lg font-bold'>Law Firm</h1>
              <h3 className='text-sm'>PRESHTECH GROUP LLP</h3>
            </div>
          </div>
          <p className='text-gray-300 text-sm'>
            Lawyers are always free to form voluntary association of their own, apart from any licensing or mandatory membership required by the law of their jurisdiction.
          </p>
          <div className='flex gap-3 text-xl'>
            <a href="#" className='text-white hover:text-orange-500 transition'><FaFacebookF /></a>
            <a href="#" className='text-white hover:text-orange-500 transition'><FaTwitter /></a>
            <a href="#" className='text-white hover:text-orange-500 transition'><FaInstagram /></a>
            <a href="#" className='text-white hover:text-orange-500 transition'><FaLinkedinIn /></a>
            <a href="#" className='text-white hover:text-orange-500 transition'><FaEnvelope /></a>
          </div>
        </div>
        <div className='flex-1'>
          <h1 className='text-[30px] mb-4 font-extrabold text-orange-500'>Working Hours</h1>
          <div className='flex flex-col gap-3 text-sm text-gray-300'>
            <div className='flex justify-between pr-5 border-b border-gray-300 pb-2'>
              <h1 className='font-semibold'>Monday to Friday</h1>
              <p>9:00 to 16:30</p>
            </div>
            <div className='flex justify-between pr-5 border-b border-gray-300 pb-2'>
              <h1 className='font-semibold'>Saturday</h1>
              <p>9:00 to 15:30</p>
            </div>
            <div className='flex justify-between pr-5 border-b border-gray-300 pb-2'>
              <h1 className='font-semibold'>Sunday</h1>
              <p>Closed</p>
            </div>
          </div>
        </div>
        <div className='flex-1'>
          <h1 className='text-[30px] mb-4 font-extrabold text-orange-500'>Contact</h1>
          <div className='flex flex-col gap-3 text-gray-300 text-sm'>
            <div className='flex items-center gap-2'>
              <FaMapMarkerAlt className='text-orange-500' /> 
              <span>House 3894 Henry Dr, Lagos NG</span>
            </div>
            <div className='flex items-center gap-2'>
              <FaPhoneAlt className='text-orange-500' /> 
              <span>081-663-7301</span>
            </div>
            <div className='flex items-center gap-2'>
              <FaEnvelope className='text-orange-500' /> 
              <span>Preshtech96@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
      <div className='mt-6 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm'>
        &copy; {new Date().getFullYear()} PRESHTECH GROUP LLP. All Rights Reserved.
      </div>
    </div>
  )
}
export default Footer;
