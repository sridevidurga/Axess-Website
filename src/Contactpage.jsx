import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Contactpage() {
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)

    // 50% chance to auto navigate after 2 seconds
    if (Math.random() > 0.5) {
      setTimeout(() => {
        navigate('/')
      }, 2000)
    }
  }

  return (
    <div className=" text-white min-h-screen pt-20 px-6 md:px-16 font-semibold">
      {/* Contact Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8  p-8 rounded-lg shadow-lg">
        {/* Left: Address */}
        <div className="space-y-4 text-lg leading-relaxed">
          <h1 className="text-3xl mb-4 uppercase tracking-wide font-color font-bold text-center md:text-left">
            Contact Details
          </h1>
          <address className="not-italic space-y-2">
            <p>AxessTechnology</p>
            <p>Email: Axesstechnology@gmail.com</p>
            <p>Phone No: +91 98987 56234</p>
            <p>Location: Thiruvanmiyur, Chennai</p>
            <p>State: Tamil Nadu</p>
            <p>Pincode: 600004</p>
          </address>
        </div>

        {/* Right: Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <h2 className="text-2xl font-color font-bold text-center md:text-left">Send Us a Message</h2>

          {/* Floating Input - Name */}
          <div className="relative">
            <input
              type="text"
              id="name"
              required
              placeholder=" "
              className="peer w-full p-3 rounded bg-gray-800 text-white focus:outline-none"
            /><br></br>
            <label
              htmlFor="name"
              className="absolute left-1 top-1 text-gray-700 text-sm transition-all duration-200 
                         peer-placeholder-shown:top-1 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:font-color"
            >
              Name
            </label>
          </div>

          {/* Floating Input - Email */}
          <div className="relative">
            <input
              type="email"
              id="email"
              required
              placeholder=" "
              className="peer w-full p-3 rounded bg-gray-800 text-white focus:outline-none"
            /><br></br>
            <label
              htmlFor="email"
              className="absolute left-1 top-1 text-gray-700 text-sm transition-all duration-200 
                         peer-placeholder-shown:top-1 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:font-color"
            >
               Email
            </label>
          </div>

          {/* Floating Input - Message */}
          <div className="relative">
            <textarea
              id="message"
              rows="4"
              required
              placeholder=" "
              className="peer w-full p-3 rounded bg-gray-800 text-white focus:outline-none resize-none"
            ></textarea><br></br>
            <label
              htmlFor="message"
              className="absolute left-3 top-3 text-gray-400 text-sm transition-all duration-200 
                         peer-placeholder-shown:top-1 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:font-color"
            >
               Message
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-yellow-400 text-black px-6 py-2 rounded hover:bg-yellow-300 transition-all w-full"
          >
            Submit
          </button>


                {/* Back to Home Button */}
      
        <button
          onClick={() => navigate('/')}
          className="bg-yellow-400 text-black px-6 py-2 rounded hover:bg-yellow-300 transition-all w-full">
           Back to Home
        </button>

          {/* Submitted Message */}
          {submitted && (
            <p className="text-green-400 text-center mt-2">Your request has been submitted!</p>
          )}
        </form>
      </div>


    </div>
  )
}

export default Contactpage
