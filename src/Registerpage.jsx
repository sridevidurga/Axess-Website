import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Registerpage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    location: '',
    interest: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'contact' && !/^\d{0,10}$/.test(value)) return; 
   if (name === 'name' && /[0-9]/.test(value)) return;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Name validation
    if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    // Email validation
    if (!formData.email.includes('@')) {
      newErrors.email = 'Enter a valid email';
    }

    // Contact validation
    if (formData.contact.length !== 10) {
      newErrors.contact = 'Phone number must be exactly 10 digits';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert('Form submitted successfully!');
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-[#111] shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">Register Page</h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-white">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="mt-1 w-full p-2 bg-black border border-gray-300 rounded-md text-white placeholder-white focus:outline-none focus:ring focus:ring-blue-300"
              required
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-white">Email ID</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="mt-1 w-full p-2 bg-black border border-gray-300 rounded-md text-white placeholder-white focus:outline-none focus:ring focus:ring-blue-300"
              required
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Contact */}
          <div>
            <label className="block text-sm font-medium text-white">Contact</label>
            <input
              type="text"
              name="contact"
              placeholder="Enter your phone number"
              value={formData.contact}
              onChange={handleChange}
              className="mt-1 w-full p-2 bg-black border border-gray-300 rounded-md text-white placeholder-white focus:outline-none focus:ring focus:ring-blue-300"
              maxLength={10}
              required
            />
            {errors.contact && <p className="text-red-500 text-sm mt-1">{errors.contact}</p>}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-white">Location</label>
            <input
              type="text"
              name="location"
              placeholder="Enter your location"
              value={formData.location}
              onChange={handleChange}
              className="mt-1 w-full p-2 bg-black border border-gray-300 rounded-md text-white placeholder-white focus:outline-none focus:ring focus:ring-blue-300"
              required
            />
          </div>

          {/* Area of Interest */}
          <div>
            <label className="block text-sm font-medium text-white">Area of Interest</label>
            <select
              name="interest"
              value={formData.interest}
              onChange={handleChange}
              className="mt-1 w-full p-2 bg-black border border-gray-300 rounded-md text-white focus:outline-none focus:ring focus:ring-blue-300"
              required
            >
              <option value="">Select an option</option>
              <option value="interview">Interview Support</option>
              <option value="job">Job Support</option>
              <option value="career">Career Consultant</option>
            </select>
          </div>

          <div className="flex gap-4">
  <button
    type="submit"
    className="w-1/2 bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition cursor-pointer"
  >
    Register
  </button>
  <button
    onClick={() => navigate('/')}
    type="button"
    className="w-1/2 bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition cursor-pointer"
  >
   Cancel
  </button>
</div>
        </form>
      </div>
    </div>
  );
}

export default Registerpage;
