// LayoutWithNavbar.jsx
import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../Pages/Navbar';
import Footerpage from '../Footerpage';

const Layout = () => {
  const location = useLocation();

  // ✅ If you want the video to show on *all* pages (including /register), leave this empty
  const hideVideoRoutes = []; // add '/register' here if you want to hide it there
  const shouldHideVideo = hideVideoRoutes.includes(location.pathname);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 🔹 Background Video */}
      { (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="fixed top-0 left-0 w-full h-full object-cover -z-10"
        >
          <source src="/bgvideos2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}

      {/* 🔹 Page Content */}
      <Navbar />
      <main className="relative z-10">

        <Outlet />
      </main>
      <Footerpage />
    </div>
  );
};

export default Layout;
