import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

function Footer() {
  return (
    <footer className=" text-white pt-10 pb-6 px-6 ">
       <div className='w-full h-px bg-gray-700 mb-6' />
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Intro */}
        <div>
          <h2 className="text-xl font-semibold text-yellow-400 mb-2">
            Shaping Futures with Guaranteed Placements
          </h2>
          <p className="text-gray-300 mb-4">Start Your Journey with Axess Technology!</p>

          <div className="flex space-x-4 text-white text-xl">
            <FaFacebook className="hover:text-yellow-400 cursor-pointer" />
            <FaInstagram className="hover:text-yellow-400 cursor-pointer" />
            <FaLinkedin className="hover:text-yellow-400 cursor-pointer" />
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-2">Company</h3>
          <ul className="space-y-1 text-gray-300">
             <li className="hover:text-blue-600 cursor-pointer">
              <a href="/">Home</a></li>
            <li className="hover:text-blue-600 cursor-pointer">
               <a href="/about">About</a></li>
            <li className="hover:text-blue-600 cursor-pointer">
               <a href="/placement">Placement</a></li>
            <li className="hover:text-blue-600 cursor-pointer">
              <a href="/support">Support</a></li>
            <li className="hover:text-blue-600 cursor-pointer">
              <a href="/blog">Blog</a></li>
            <li className="hover:text-blue-600 cursor-pointer">
              <a href="/contact">Contact</a></li>
          </ul>
          
        </div>

        {/* Services Links */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-2">Services</h3>
          <ul className="space-y-1 text-gray-300">
            <li>Interview Support</li>
            <li>Job Support</li>
            <li>Career Consultation</li>
            <li>Placement Guaranteed Program</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-2">Contact</h3>
          <p className="text-gray-300 mb-2">Corporate Office:</p>
          <p className="text-sm text-gray-400 mb-3">
            Axess Technology<br />
            No:04, Ground Floor, Tidel Park,<br />
            Rajiv Gandhi Salai, Tharamani, Chennai - 113
          </p>

          <p className="text-gray-300 mb-2">Velachery Branch:</p>
          <p className="text-sm text-gray-400 mb-3">
            Axess Technology<br />
            Above Royal Shoppe, Taramani Link Road, Velachery - 42
          </p>

          <p className="text-gray-300">Let's Talk:</p>
          <p className="text-sm text-gray-400">
            +91 93617 06152<br />
            +91 63795 32366
          </p>

          <p className="mt-2 text-gray-300">Email Us:</p>
          <p className="text-sm text-gray-400">info@axesstechnology.in</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
        © Axess Technology 2025 | All Rights Reserved <br />
        <span className="mt-1 block">
          <a href="#" className="hover:text-yellow-400">Terms & Conditions</a> |{' '}
          <a href="#" className="hover:text-yellow-400">Privacy Policy</a> |{' '}
          <a href="#" className="hover:text-yellow-400">Refund Policy</a>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
