import React, { useState } from 'react';
import onlineCom from '../assets/online-communication.jpg'
import Mdphoto from '../assets/md-photo1.jpg'

function Aboutpage() {
 const [activeIndex, setActiveIndex] = useState(null);

  const offers = [
    {
      title: 'Placement Guaranteed Program',
      content: 'Our comprehensive IT Job Training and Placement Guaranteed Program ensure job readiness and Job Placement in Software Testing or Front-End Development.'
    },
    {
      title: 'Real-Time Projects',
      content: "Work on projects that mirror real-world scenarios, preparing you for Software IT Jobs in Chennai and ensuring you're fully equipped for your future role in the tech industry."
    },
    {
      title: 'Hands-On Experience',
      content: "Gain practical skills that you can apply in the workplace from day one. Our program focuses on Software Testing & Front-End Development with Placement, helping you land high-paid IT Jobs in Chennai and beyond."
    },
    {
      title: 'Financial Support',
      content: "With loan options and easy EMIs, you can focus on learning and landing your dream job, without worrying about the costs."
    },
    {
      title: 'Career-Driven Focus',
      content: "From training to Job Placement, we provide ongoing Interview support and Job Support. Our IT Job Placement Services are designed to ensure a seamless transition into your new career, opening doors to IT Jobs that lead to success."
    }
  ];

  const toggleBox = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };




  return (
    <div className=" text-white px-6 md:px-20 py-16 space-y-16 animate-fade-in">
      
      {/* Top Section with Image & Intro Text */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 "
      >
        {/* Left Image */}
        <div className="md:w-1/2 w-full flex justify-center">
          <img 
            src={onlineCom}
            alt="About Axess" 
            className="rounded-lg shadow-lg max-w-full h-auto"
          />
        </div>

        {/* Right Text Content */}
        <div className="md:w-1/2 w-full text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 text-[#B8860B]"
           data-aos="fade-up">
            Axess Technology
          </h1>

          <p className="text-lg leading-relaxed text-white font-[Georgia]">
            We empower individuals to launch successful careers in Software Testing and Front-End Development through our comprehensive Placement Guaranteed Program.
            <br /><br />
            Our IT Training with Job Placement offers hands-on learning, real-time projects, and dedicated career support to ensure candidates are fully prepared to thrive in the job market.
            <br /><br />
            We believe education transforms lives, which is why our Software Training with Placement emphasizes practical, industry-relevant experience.
            <br /><br />
            To further support your journey, we provide IT courses with Job Placement, flexible financial solutions, and loan options with easy EMIs, so financial barriers never hinder your path to success.<br></br>
            <br></br>
            Additionally, we offer personalized mentorship and career guidance to help every student choose the right path and grow with confidence in the tech industry.
          </p>
        </div>
      </div>

      {/* 🔹 Founder Image & Title */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-6"
       data-aos="fade-up">
        <img
          src={Mdphoto}
          alt="Founder"
          className="w-40 h-40 rounded-full object-cover border-4 border-[#FFD700] shadow-md"
        />
        <h1 className="text-2xl md:text-3xl font-bold text-[#FFD700] text-center md:text-left font-serif">
          Axess Technology Founder & Mission
        </h1>
      </div>

      {/* Vision & Mission Two Columns */}
      <div className="flex flex-col md:flex-row gap-10">
        {/* Left Column: Vision */}
        <div className="md:w-1/2 bg-[#1a1a1a] p-6 rounded-lg shadow-lg"
       data-aos="fade-left" >
          <h2 className="text-xl font-bold text-[#FFD700] mb-4">Founder’s Vision</h2>
          <p className="leading-loose text-white font-[Georgia] tracking-wide ">
            At Axess Technology, our foundation is built on the vision of<strong className="text-yellow-400"> Mr. VENKATESAN JAYASANKER</strong>, whose mission is to bridge the gap between talent and opportunity in the ever-evolving IT industry. 
            With years of industry experience, he recognized the challenges faced by aspiring professionals, especially those transitioning from non-IT backgrounds or returning from a career break. 
            His vision is to create a platform where individuals receive the right skills, guidance, and hands-on experience to build successful careers in technology.
          </p>
        </div>

        {/* Right Column: Mission */}
        <div className="md:w-1/2 bg-[#1a1a1a] p-6 rounded-lg shadow-lg"
        data-aos="fade-right">
          <h2 className="text-xl font-bold text-[#FFD700] mb-4">Founder’s Mission</h2>
          <p className="leading-relaxed text-white font-[Georgia]">
            To achieve his vision of empowering individuals with industry-relevant skills and transforming careers, we are on a mission to:
            <br /><br />
            <strong className="text-yellow-400">Bridging the Skill Gap</strong> – Offering industry-relevant training that aligns with the latest trends and corporate demands.<br />
            <strong className="text-yellow-400">Career Transformation</strong> – Empowering individuals from diverse backgrounds to transition into IT roles with confidence.<br />
             <strong className="text-yellow-400">Guaranteed Placement Assistance</strong> – Connecting trained professionals with top recruiters to ensure career success.<br />
             <strong className="text-yellow-400">Hands-On Learning</strong> – Providing real-world projects and practical experience to make candidates job-ready from day one.
            <br /><br />
            Through a structured and results-driven approach, Axess Technology strives to be a trusted training and placement partner, shaping the future of aspiring professionals and helping them achieve their career goals.
          </p>
        </div>
      </div>
          <div className="bg-black text-white py-20 px-4 md:px-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[#FFD700] mb-10 text-center font-serif"
      data-aos="fade-up">
        What We Offer
      </h1>
      <h2 className="text-center text-[20px] text-[#E0E0E0] italic mb-2 font-serif pt-5px">
    Empowering you beyond skills – your future in tech begins here.
  </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {offers.map((offer, index) => (
          <div
            key={index}
            onClick={() => toggleBox(index)}
           className={`cursor-pointer bg-[#363636] border border-yellow-600 rounded-lg shadow-lg p-3 transition-all duration-500 overflow-hidden hover:border-[#FFD700] hover:bg-[#292929] ${
    activeIndex === index ? 'h-auto' : 'h-[80px]' }`}>


  

  <h2 className="text-sm md:text-base font-bold text-yellow-400 mb-1 text-center font-serif"
  >
    {offer.title}
  </h2>
 


            {/* Content shows only if active */}
            <div
             className={`text-gray-300 text-[15px] font-[500] leading-relaxed mt-2 transition-all duration-500 ease-in-out ${
    activeIndex === index ? 'opacity-100 max-h-[500px]' : 'opacity-0 max-h-0'}`}>
              {offer.content}
            </div>
           
          </div>
        ))}

      </div>
    </div>

     
    </div>
    )}

export default Aboutpage;
