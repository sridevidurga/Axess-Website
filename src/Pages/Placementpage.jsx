import React from 'react'
import Placementimage from '../assets/placementimage.jpg'
import RightImage from '../assets/placeimage1.jpg'
import LeftImage from '../assets/placeimage2.jpg'
import careerImage from'../assets/Careerimage.jpg'

function Placementpage() {
  return (
    <div className='placemet bg-black text-white px-6 md:px-20 py-16 space-y-16 animate-fade-in' >
      <h1 className="text-3xl md:text-4xl font-bold text-[#FFD700] mb-10 text-center font-serif">Placement Guaranteed Program </h1>

      <h2 className="text-4xl md:text-5xl font-bold mb-10 text-left font-serif">
  <span className="text-white">What is the </span>
  <span className="text-[#FFD700]">Placement Guaranteed Program?</span>
</h2>
      <p className='text-2xl md:text-3xl font-normal mb-10 text-center font-[Times_New_Roman]  text-white leading-loose'> Our Placement Guaranteed Program offers an exceptional opportunity for you to gain 6 months of hands-on, real-time project-based training.

We provide a pathway to work in a professional environment while enhancing your skills through workplace training.

Choose between Software Testing or Front-End Development and kickstart your career with confidence.</p>
    <h2 className="text-3xl md:text-4xl font-bold mb-10 text-left font-serif text-white italic">Why we choose this program ?</h2>
      {/* image and text  */}


     
 <div className=" space-y-6 flex justify-center items-center  ">
    <div>
      <h2 className="text-2xl font-bold text-[#FFD700] mb-2">Real World IT Experience</h2>
      <p className="text-lg font-[Times_New_Roman] leading-loose"
      data-aos="fade-right">
        Gain real-world IT experience through hands-on projects, <br />
        simulating real company challenges to prepare you for job-ready success from day one.
      </p>
    

    <div>
      <h2 className="text-2xl font-bold text-[#FFD700] mb-2">Career Driven</h2>
      <p className="text-lg font-[Times_New_Roman] leading-loose"
      data-aos="fade-right">
        Our training is designed with your career in mind - from learning the right 
        skills to<br></br> landing your ideal IT job, 
        we support your journey every step of the way.
      </p>
    </div>

    <div>
      <h2 className="text-2xl font-bold text-[#FFD700] mb-2">Expert Mentorship</h2>
      <p className="text-lg font-[Times_New_Roman] leading-loose"
      data-aos="fade-right">
        Learn directly from industry experts who guide, mentor, <br />
        and shape your journey with real-world insights and personalized support.
      </p>
    </div>
    </div>
  

   <div className="flex justify-center " >
    <img
      src={Placementimage}
      alt="IT Experience"
      className="rounded-lg shadow-lg h-[450px] w-auto object-cover"/>
  </div> 
  </div>

<div className="grid md:grid-cols-2 gap-10 px-6 py-12 md:px-20 md:py-16 bg-black text-White-900">
  {/*  Left Box */}
  <div className="flex flex-col items-center text-center md:text-left space-y-6 bg-[#131313] p-6 rounded-xl shadow-md">
    <img
      src={RightImage}
      alt="Placement Support"
      className="w-full h-full object-cover rounded-lg shadow"
    />
    <div>
      <h2 className="text-2xl font-bold text-[#FFD700] mb-2">100% Job Placement</h2>
      <p className="text-lg font-[Georgia] leading-relaxed text-white">
        Upon successful completion of training, we guarantee job placement in your field.
        Step confidently into your IT career with full assurance.
      </p>
    </div>
  </div>

  {/*  Right Box */}
  <div className="flex flex-col items-center text-center md:text-left space-y-6 bg-[#232222] p-6 rounded-xl shadow-md">
    <img
      src={LeftImage}
      alt="Financial Assistance"
      className="w-full h-full object-cover rounded-lg shadow"
    />
    <div>
      <h2 className="text-2xl font-bold text-[#FFD700] mb-2">Flexible Financial Support</h2>
      <p className="text-lg font-[Georgia] leading-relaxed text-white">
        Get EMI & loan options so that financial issues don’t hold you back.
        Start learning now and pay in flexible terms.
      </p>
    </div>
  </div>
</div>

<div className="bg-black text-white px-6 md:px-20 py-16 space-y-12">
  <h1 className="text-3xl md:text-4xl font-bold text-[#FFD700] text-center mb-10 font-serif">
    Our Specialized Training Programs
  </h1>

  <div className="grid md:grid-cols-2 gap-10">
    {/*  Front-End Development Box */}
    <div className="bg-[#1a1a1a] p-6 rounded-2xl shadow-lg border border-[#FFD700] hover:scale-[1.02] transition-transform duration-300"
    data-aos="fade-left">
      <h2 className="text-2xl font-bold text-[#FFD700] mb-4 font-serif">Front-End Development</h2>
      <p className="mb-4 font-[Georgia] text-lg leading-relaxed">
        Front-End Development focuses on the visual and interactive aspects of a website or web application.
      </p>
      <h3 className="font-semibold text-white underline underline-offset-4 mb-2">Tech Stack:</h3>
      <ul className="list-disc list-inside space-y-1 text-gray-200">
        <li>HTML</li>
        <li>CSS</li>
        <li>Bootstrap</li>
        <li>JavaScript</li>
        <li>ReactJS</li>
      </ul>
      <p className="mt-4 italic text-sm text-gray-400">Training & Placement: 6 Months</p>
      <p className="text-sm text-gray-400">Session: Online / Offline</p>
    </div>

    {/*  Software Testing Box */}
    <div className="bg-[#1a1a1a] p-6 rounded-2xl shadow-lg border border-[#FFD700] hover:scale-[1.02] transition-transform duration-300"
     data-aos="fade-right">
      <h2 className="text-2xl font-bold text-[#FFD700] mb-4 font-serif"
      >Software Testing</h2>
      <p className="mb-4 font-[Georgia] text-lg leading-relaxed">
        Automation testing streamlines repetitive tasks and ensures efficient software validation. You'll master test script creation, execution, and reporting, while following best practices.
      </p>
      <h3 className="font-semibold text-white underline underline-offset-4 mb-2">Tech Stack:</h3>
      <ul className="list-disc list-inside space-y-1 text-gray-200">
        <li>Java</li>
        <li>Selenium</li>
        <li>BDD - Cucumber</li>
        <li>GIT</li>
        <li>API - Postman</li>
        <li>JIRA</li>
      </ul>
      <p className="mt-4 italic text-sm text-gray-400">Training & Placement: 5 Months</p>
      <p className="text-sm text-gray-400">Session: Online / Offline</p>
    </div>
  </div>
</div>
<div className="bg-[#0f0f0f] text-white px-6 md:px-20 py-16 space-y-12"
data-aos="fade-up">
  <h1 className="text-3xl md:text-4xl font-bold text-center text-[#FFD700] mb-10 font-serif"
  >
    What You'll Gain
  </h1>

  <div className="grid md:grid-cols-3 gap-8">
    {/*  Real-Time Project Training */}
    <div className="bg-[#1a1a1a] p-6 rounded-xl shadow-lg border border-none hover:shadow-yellow-400 transition-shadow duration-300">
      <div className="text-4xl text-[#FFD700] mb-4">📘</div>
      <h2 className="text-xl font-bold mb-2 font-serif text-[#FFD700]">6 Months Real-Time Project Training</h2>
      <p className="text-gray-200 font-[Georgia] leading-relaxed">
        Get hands-on experience working on projects that simulate real-world challenges.
      </p>
    </div>

    {/*  Workplace Training */}
    <div className="bg-[#1a1a1a] p-6 rounded-xl shadow-lg border border-none hover:shadow-yellow-400 transition-shadow duration-300">
      <div className="text-4xl text-[#FFD700] mb-4">🏢</div>
      <h2 className="text-xl font-bold mb-2 font-serif text-[#FFD700]">Workplace Training</h2>
      <p className="text-gray-200 font-[Georgia] leading-relaxed">
        Learn to operate in a professional IT setting, adapt to team dynamics, workflows, and deadlines. We provide interview support, job support & real-world IT insights.
      </p>
    </div>

    {/*  Career Opportunities */}
    <div className="bg-[#1a1a1a] p-6 rounded-xl shadow-lg border border-none hover:shadow-yellow-400 transition-shadow duration-300">
      <div className="text-4xl text-[#FFD700] mb-4">🚀</div>
      <h2 className="text-xl font-bold mb-2 font-serif text-[#FFD700]">Career Opportunities</h2>
      <p className="text-gray-200 font-[Georgia] leading-relaxed">
        Open doors to high-paying IT jobs in Software Testing or Front-End Development with our guaranteed placement program in Chennai and beyond.
      </p>
    </div>
  </div>
</div>
<div className="bg-black text-white py-16 px-6 md:px-20">
  <div className="grid md:grid-cols-2 gap-12 items-center">
    
    {/*  Left: Image */}
    <div className="w-full h-full">
      <img
        src={careerImage}
        alt="Career Growth"
        className="rounded-xl w-full h-auto shadow-lg object-cover"
      />
    </div>

    {/*  Right: Text */}
    <div className="space-y-6 text-center md:text-left">
      <h1 className="text-4xl md:text-5xl font-bold text-[#FFD700] font-serif">
        Start Your Career Today 
      </h1>
      <p className="text-lg md:text-xl text-gray-300 font-[Georgia] leading-relaxed">
        Ready to take the <span className="text-yellow-400 font-semibold">first step</span> toward a successful tech career?
        <br /><br />
        Enroll in our <span className="font-color font-semibold">Placement Guaranteed Program</span> and benefit from 
        expert-led training, hands-on experience, and <span className="font-color font-semibold">assured job placement</span>.
        <br /><br />
        <span className="italic text-white">Your dream career is within reach — start now.</span>
      </p>
    </div>

  </div>
</div>



</div>









  
    
    
    
    
    
    

  )
}

export default Placementpage
