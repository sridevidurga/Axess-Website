import React from 'react'
import Image from '../assets/Supportbg.jpg'

function Supportpage() {
  return (
    <div className=" py-12 px-6 md:px-16 font-[Georgia] pt-24">
  <h2 className="text-3xl md:text-4xl font-bold text-center text-[#f8cb04] mb-10">
     Our Professional Support Services
  </h2>

  <div className="grid md:grid-cols-3 gap-8">
    {/* Interview Support */}
    <div className="bg-[#1a1a1a] p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 border-l-4 border-blue-500"
    data-aos="fade-right">
      <h3 className="text-xl font-semibold text-blue-600 mb-3"> Interview Support</h3>
      <p className="text-white leading-relaxed">
        We prepare you to face interviews with confidence through mock interviews,
        real-time scenario questions, and personalized feedback.
        Our experts guide you on communication, technical questioning, and
        problem-solving strategies to help you stand out from the competition.<br></br>
        <span className="text-blue-600">➤ We also provide domain-specific mock tests to simulate actual interview patterns.</span>


      </p>
    </div>

    {/* Job Support */}
    <div className="bg-[#1a1a1a] p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 border-l-4 border-green-500">
      <h3 className="text-xl font-semibold text-green-600 mb-3"> Job Support</h3>
      <p className="text-white leading-relaxed">
        Whether you're starting a new role or facing challenges in your current one,
        our job support helps you succeed. Get real-time assistance on tasks,
        project guidance, and technical problem-solving from experienced mentors —
        ensuring you're never stuck alone.<br></br>
         <span className="text-green-600">➤ We offer daily follow-ups to ensure progress and consistent support on deliverables.</span>

      </p>
    </div>

    {/* Career Consultation */}
    <div className="bg-[#1a1a1a] p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 border-l-4 border-yellow-500"
    data-aos="fade-left">
      <h3 className="text-xl font-semibold text-yellow-600 mb-3"> Career Consultation</h3>
      <p className="text-white leading-relaxed">
        Confused about your career path or planning a transition into IT?
        Our one-on-one career consultation sessions help you define your goals,
        choose the right technologies, and build a roadmap tailored to your background
        and aspirations.<br></br>
         <span className="text-yellow-600">➤ Personalized skill-gap analysis helps you focus on what matters for your career jump.</span>

      </p>
    </div>
  </div>
  <br></br>

<div
  className="relative text-white py-12 px-6 md:px-16 pt-0 rounded-lg shadow-xl font-[Georgia] overflow-hidden"
  style={{
    backgroundImage: `url(${Image})`,
    backgroundSize: 'cover',
      backgroundPosition: 'center top',
  }}
>
  
  <div className="absolute inset-0 bg-black opacity-60 rounded-lg z-0"></div>

 
  <div className="relative z-10">
    <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-8 text-center font-serif">
      What We Offer You
    </h2>

    <ul className="space-y-6 text-base md:text-lg leading-relaxed tracking-wide">
      <li>
        <strong className="font-color">Real-Time Project Training:</strong><br></br>
       <span className="pl-20 block">
   <br></br> Our training modules include hands-on experience using real-world projects, ensuring you're job-ready from day one.
  </span>
      </li>
      <li>
        <strong className="font-color">Guaranteed Job Placement:</strong><br></br>
        <span className="pl-20 block">
        <br></br>We are committed to placing you in a relevant IT role after your training through our strong recruiter network.
        </span>
      </li>
      <li>
        <strong className="font-color">1-on-1 Career Mentorship:</strong><br></br>
         <span className="pl-20 block">
       <br></br> Personal mentorship to guide your growth, solve doubts, and help you make confident career decisions.
        </span>
      </li>
      <li>
        <strong className="font-color">Flexible Learning Options:</strong><br></br>
                 <span className="pl-20 block">
        <br></br>Choose between online or offline sessions to suit your schedule, with recorded videos for revision.
        </span>
      </li>
      <li>
        <strong className="font-color">Interview Support & Resume Building:</strong><br></br>
         <span className="pl-20 block">
       <br></br> Get help creating a professional resume and attend mock interviews that prepare you for actual HR & technical rounds.
        </span>
      </li>
      <li>
        <strong className="font-color">Post-Placement Job Support:</strong><br></br>
         <span className="pl-20 block">
       <br></br> Even after you get placed, we continue to guide you in your new role with technical and communication support.
        </span>
      </li>
      <li>
        <strong className="font-color">EMI & Loan Assistance:</strong><br></br>
         <span className="pl-20 block">
      <br></br>  We partner with financial institutions to provide you easy EMI plans so you can focus on learning without financial stress.
      </span>
      </li>
    </ul>
  </div>
</div>

</div>




  )
}

export default Supportpage
