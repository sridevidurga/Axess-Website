import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Placement', path: '/placement' },
    { label: 'Support', path: '/support' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <div>
      <nav className="bg-black fixed top-0 left-0 w-full z-50 shadow-md px-6 py-4">
        <div className="container mx-auto flex justify-between items-center">
          {/* Logo */}
          <img src="/logobg1.png" alt="Axess Logo" className="h-10 w-auto" />

          
          <ul className="hidden md:flex space-x-6 text-white font-bold" style={{ fontFamily: 'Times New Roman, serif' }}>
            {navItems.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive
                      ? 'text-blue-500 '
                      : 'hover:text-blue-600 transition duration-300'
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-3xl text-white focus:outline-none">
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Menu Links */}
        {menuOpen && (
          <div className="md:hidden mt-2 px-4 text-white font-medium">
            <div className="border-t border-gray-600 pt-4 space-y-2">
              {navItems.map((item) => (
                <div key={item.label}>
                  <NavLink
                    to={item.path}
                    onClick={() => setMenuOpen(false)} 
                    className={({ isActive }) =>
                      isActive
                        ? 'block text-blue-500 '
                        : 'block hover:text-blue-600 transition duration-300'
                    }
                  >
                    {item.label}
                  </NavLink>
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}

export default Navbar;
