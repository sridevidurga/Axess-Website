import React from 'react'

function Blogpage() {
  return (
    <div className=" py-12 px-6 md:px-20 text-white font-serif">
      {/* Blog Post 1 */}
      <div className="bg-[#1a1a1a] shadow-lg rounded-xl p-8 mb-10 border-l-4 border-blue-600">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">
          Why Software Testing Is a Future-Proof Career Choice
        </h2>
        <p className="mb-4">
          In today's tech-driven world, every company that builds software needs testers. Whether it's a startup or a tech giant, ensuring the quality of software is non-negotiable.
        </p>
        <p className="mb-4">
          <strong>What is Software Testing?</strong> It's the process of evaluating software to ensure it works correctly, meets requirements, and is bug-free. Includes manual, automation, API testing, and more.
        </p>
        <ul className="list-disc list-inside mb-4 leading-loose">
          <li>High demand for skilled testers</li>
          <li>Less coding required</li>
          <li>QA Analyst, Automation Architect roles</li>
          <li>Strong entry for non-CS backgrounds</li>
        </ul>
        <p className="mb-2">
          <strong>We cover:</strong> Java, Selenium, Cucumber, Postman, JIRA — plus real-time projects and interview prep.
        </p>
      </div>

      {/* Blog Post 2 */}
      <div className="bg-[#1a1a1a] shadow-lg rounded-xl p-8 mb-10 border-l-4 border-green-600">
        <h2 className="text-3xl font-bold text-green-700 mb-4">
          Front-End Development: The Art of Building User Experiences
        </h2>
        <p className="mb-4">
          Ever admired a sleek website and wondered how it's built? The answer lies in Front-End Development — a dynamic, high-demand field focused on design and interaction.
        </p>
        <p className="mb-4">
          Front-end developers use <strong>HTML, CSS, JS, and ReactJS</strong> to build everything users see on a screen.
        </p>
        <ul className="list-disc list-inside mb-4 leading-loose">
          <li>Creative + technical work</li>
          <li>Freelance & remote-friendly</li>
          <li>High salaries from the start</li>
          <li>Critical for all web/app-based businesses</li>
        </ul>
        <p>
          <strong>Our training:</strong> Live projects, expert mentorship, and a job guarantee.
        </p>
      </div>

      {/* Blog Post 3 */}
      <div className="bg-[#1a1a1a] shadow-lg rounded-xl p-8 border-l-4 border-purple-600">
        <h2 className="text-3xl font-bold text-purple-700 mb-4">
          Placement-Assured IT Training – A Game Changer for Your Career
        </h2>
        <p className="mb-4">
          Finished courses but still jobless? Our Placement Guaranteed Program bridges the gap between learning and landing a job.
        </p>
        <ul className="list-disc list-inside mb-4 leading-loose">
          <li>Real-time project training</li>
          <li>1-on-1 mentorship & interview support</li>
          <li>Software Testing & Front-End tracks</li>
          <li>Resume building & job referrals</li>
        </ul>
        <p className="mb-2">
          <strong>Success Stories:</strong> Students placed in TCS, Infosys, Cognizant, and startups.
        </p>
        <p>Don't just learn — <strong>get placed</strong>.</p>
      </div>
    </div>
  );
}



export default Blogpage
