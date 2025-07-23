// App.jsx
import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'

import Homepage from './Pages/Homepage'
import Aboutpage from './Pages/Aboutpage'
import Placementpage from './Pages/Placementpage'
import Supportpage from './Pages/Supportpage'
import Blogpage from './Pages/Blogpage'
import Contactpage from './Contactpage'
import Registerpage from './Registerpage'

import Layout from './Layouts/Layout' // ⬅ new layout

import AOS from 'aos'
import 'aos/dist/aos.css'
import './App.css'

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false, mirror: true })
  }, [])

  return (
    <>
      <Routes>
        {/* All pages that need Navbar/Footer go here */}
        <Route element={<Layout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<Aboutpage />} />
          <Route path="/placement" element={<Placementpage />} />
          <Route path="/support" element={<Supportpage />} />
          <Route path="/blog" element={<Blogpage />} />
          <Route path="/contact" element={<Contactpage />} />
        </Route>

        {/* Page without Navbar/Footer */}
        <Route path="/register" element={<Registerpage />} />
      </Routes>
    </>
  )
}

export default App
