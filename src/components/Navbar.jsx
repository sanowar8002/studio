import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-green-100 shadow">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-[80px]">

        {/* Logo */}
        <Link to="/" className="flex items-center text-gray-900">
          <img src={`${import.meta.env.BASE_URL}images/cameraLogo.png`} className="h-10 object-contain" alt="" />
          <span className="ml-3 text-3xl text-orange-400">Smart</span>
          <span className="ml-2 text-3xl text-gray-500">Studio</span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-12 text-gray-700">
          {["Home", "Blog", "Gallery", "Packages", "About", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative transition-all duration-300 hover:border-b-2 hover:text-blue-400 hover:-translate-y-1"
              >
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 hover:w-full"></span>
              </a>
            )
          )}
        </nav>

        {/* Login Button (Desktop) */}
        <Link
          to="/login"
          className="hidden md:inline-flex items-center bg-orange-500 text-white py-2 px-4 rounded-xl gap-2 font-semibold hover:bg-orange-800"
        >
          Login
        </Link>

        {/* Hamburger Button (Mobile) */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-gray-800"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-green-100 shadow-lg">
          <nav className="flex flex-col items-center gap-6 py-6 text-gray-700">
            {["Home", "Blog", "Gallery", "Packages", "About", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-lg hover:text-blue-400"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              )
            )}

            <Link
              to="/login"
              className="bg-orange-500 text-white py-2 px-6 rounded-xl font-semibold hover:bg-orange-800"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
