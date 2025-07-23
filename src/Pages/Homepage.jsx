import React from 'react';
import { useNavigate } from 'react-router-dom';
import whyChooseImg from '../assets/whychoose.jpg';

function Homepage() {
  const navigate = useNavigate();

  return (
    <div>
      {/* === Hero Section === */}
      <section className="h-screen flex items-center justify-center text-center px-4">
        <div className="text-center z-10 max-w-3xl mx-auto -translate-y-16  ">
          <h1
            className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text rainbow-text bottom-[50%]"
            style={{ fontFamily: 'Times New Roman, serif' }}
          >
            Building the Workforce of Tomorrow
          </h1>
          <p className="text-lg md:text-2xl mt-4 font-medium text-transparent bg-clip-text rainbow-text">
            Right Skills. Right Jobs. Right Now.
          </p>
        </div>

        <div className="absolute bottom-[55%] left-1/2 transform -translate-x-1/2 px-4 md:px-0 max-w-2xl text-center z-10">
          <p className="text-white text-lg md:text-xl mb-4 font-serif leading-loose">
            Axess Technology, we provide IT Training with Job Placement through real-time projects where you will gain hands-on experience.
            Our Placement Guaranteed Program is your gateway to a successful future in:
            <br />
            <strong className="font-color">Software Testing</strong> &{' '}
            <strong className="font-color">Front-End Development</strong>
          </p>
          <button
            onClick={() => navigate('/register')}
            className="mt-4 px-6 py-2 bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-lg shadow-md transition duration-300 cursor-pointer"
          >
            Enroll Now
          </button>
        </div>
      </section>

      {/* === Why Choose Us Section === */}
      <section className="text-white py-16 px-6 md:px-16 relative z-10" data-aos="fade-up" >
        <h2 className="text-3xl md:text-4xl font-bold text-center text-yellow-400 mb-12"
        >
          Why You Choose Axess Technology
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-12 max-w-7xl mx-auto">
          {/* LEFT: Features */}
          <div className="md:w-1/2 space-y-6">
            <div className="bg-[#1a1a1a]/80 p-6 rounded-lg shadow border-l-4 border-yellow-400">
              <h3 className="text-2xl font-semibold font-color mb-2">Guaranteed Placement</h3>
              <p className="text-gray-300">We don't just promise; we deliver top IT jobs with tailored training.</p>
            </div>

            <div className="bg-[#1a1a1a]/80 p-6 rounded-lg shadow border-l-4 border-blue-400">
              <h3 className="text-2xl font-semibold text-blue-300 mb-2">Comprehensive Training</h3>
              <p className="text-gray-300">Get job-ready with real-time simulation and expert-led coaching.</p>
            </div>

            <div className="bg-[#1a1a1a]/80 p-6 rounded-lg shadow border-l-4 border-green-400">
              <h3 className="text-2xl font-semibold text-green-300 mb-2">Hands-On Experience</h3>
              <p className="text-gray-300">Build confidence and practical skills through real IT projects.</p>
            </div>

            <div className="bg-[#1a1a1a]/80 p-6 rounded-lg shadow border-l-4 border-pink-400">
              <h3 className="text-2xl font-semibold text-pink-300 mb-2">Flexible Payment Options</h3>
              <p className="text-gray-300">EMI & loan assistance make learning affordable for everyone.</p>
            </div>
          </div>

          {/* RIGHT: Image */}
          <div className="md:w-1/2">
            <img
              src={whyChooseImg}
              alt="Axess Technology"
              className="w-full h-auto rounded-lg shadow-lg object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Homepage;
