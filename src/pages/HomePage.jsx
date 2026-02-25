/* eslint-disable no-unused-vars */
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const HomePage = () => {
  return (
    <div className="h-screen flex flex-col justify-between bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white font-poppins overflow-hidden">
      {/* ===== Navbar ===== */}
      <nav className="flex justify-between items-center px-10 py-4 backdrop-blur-md bg-white/10 border-b border-white/20 shadow-lg fixed top-0 left-0 right-0 z-50 w-full">
        {/* Logo / Title */}
        <h1 className="text-2xl font-extrabold tracking-wide drop-shadow-md whitespace-nowrap">
          🗳️ Elections-Voting
        </h1>

        {/* Nav Links - only 1 space between each */}
        <div className="flex items-center gap-2 text-base font-semibold whitespace-nowrap">
          <NavLink
            to="/signup"
            className={({ isActive }) =>
              `transition duration-300 ${
                isActive
                  ? "text-green-400 border-b-2 border-green-400"
                  : "text-blue-300 border-b-2 border-blue-300 hover:text-green-400 hover:border-green-400"
              } pb-1`
            }
          >
            Sign Up
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) =>
              `transition duration-300 ${
                isActive
                  ? "text-green-400 border-b-2 border-green-400"
                  : "text-blue-300 border-b-2 border-blue-300 hover:text-green-400 hover:border-green-400"
              } pb-1`
            }
          >
            Sign In
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `transition duration-300 ${
                isActive
                  ? "text-green-400 border-b-2 border-green-400"
                  : "text-blue-300 border-b-2 border-blue-300 hover:text-green-400 hover:border-green-400"
              } pb-1`
            }
          >
            About Us
          </NavLink>
        </div>
      </nav>

      {/* ===== Hero Section ===== */}
      <div className="flex flex-col justify-center items-center flex-grow text-center px-6 mt-20">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold mb-6 drop-shadow-lg"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Welcome to{" "}
          <span className="text-yellow-300">Elections-Voting Portal</span>
        </motion.h2>

        <motion.p
          className="max-w-2xl text-lg text-gray-100 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          A secure, transparent, and smart digital platform for voter
          registration, Aadhaar verification, and eligibility confirmation.
          Empowering democracy with technology.
        </motion.p>
      </div>

      {/* ===== Floating Background Blobs ===== */}
      <motion.div
        className="absolute -top-32 -left-32 w-96 h-96 bg-pink-400 rounded-full opacity-20 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-yellow-300 rounded-full opacity-20 blur-3xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
    </div>
  );
};

export default HomePage;
